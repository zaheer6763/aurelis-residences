import {Elysia,t} from 'elysia';import {cors} from '@elysiajs/cors';import nodemailer from 'nodemailer';
const env=Bun.env;const transport=nodemailer.createTransport({host:env.SMTP_HOST||'smtp.gmail.com',port:Number(env.SMTP_PORT||465),secure:(env.SMTP_PORT||'465')==='465',auth:{user:env.SMTP_USER,pass:env.SMTP_PASS}});const limits=new Map<string,{count:number;until:number}>();
new Elysia().use(cors({
    origin: (request: Request) => {
        const allowedOrigins = [
            "http://localhost:3000",
            "https://aurelis-residences-sigma.vercel.app"
        ];
        return allowedOrigins.includes(request.headers.get("origin") || "");
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: false,
    maxAge: 600
})).get('/health',()=>({ok:true})).post('/api/bookings',async({body,set,server,request})=>{const ip=server?.requestIP(request)?.address||'unknown';const now=Date.now();for(const [k,v] of limits)if(v.until<now)limits.delete(k);const entry=limits.get(ip)||{count:0,until:now+60000};if(++entry.count>5){set.status=429;return {error:'Too many requests'}}limits.set(ip,entry);if(!env.SMTP_USER||!env.SMTP_PASS||!env.BOOKING_RECEIVER){set.status=503;return {error:'Email not configured'}}try{await transport.sendMail({from:env.SMTP_USER,to:env.BOOKING_RECEIVER,replyTo:body.email,subject:'Aurelis viewing request',text:`Name: ${body.name}\nEmail: ${body.email}\nPhone: ${body.phone}\nPreferred date: ${body.date}\nMessage: ${body.message||''}`});return {ok:true}}catch (error) {
    console.error("SMTP delivery error:", error);
    set.status = 502;
    return {
        error: "Email delivery failed"
    };
}},{body:t.Object({name:t.String({minLength:2,maxLength:100}),email:t.String({format:'email',maxLength:254}),phone:t.String({minLength:5,maxLength:30}),date:t.String({pattern:'^\\d{4}-\\d{2}-\\d{2}$'}),message:t.Optional(t.String({maxLength:2000}))})}).listen({port:Number(env.PORT||4000),hostname:'0.0.0.0'});

