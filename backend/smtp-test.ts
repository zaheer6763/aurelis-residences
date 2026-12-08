import nodemailer from "nodemailer";

const port = Number(Bun.env.SMTP_PORT || 465);

const transporter = nodemailer.createTransport({
  host: Bun.env.SMTP_HOST || "smtp.gmail.com",
  port,
  secure: port === 465,
  requireTLS: port === 587,

  auth: {
    user: Bun.env.SMTP_USER,
    pass: Bun.env.SMTP_PASS,
  },

  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

async function testSMTP() {
  try {
    console.log("Checking SMTP configuration...");

    if (
      !Bun.env.SMTP_USER ||
      !Bun.env.SMTP_PASS ||
      !Bun.env.BOOKING_RECEIVER
    ) {
      throw new Error("Missing SMTP environment variables");
    }

    console.log("Connecting to Gmail SMTP...");

    await transporter.verify();

    console.log("SMTP authentication successful!");

    const result = await transporter.sendMail({
      from: Bun.env.SMTP_USER,
      to: Bun.env.BOOKING_RECEIVER,
      subject: "AURELIS - SMTP Test",
      text: "Congratulations! Aurelis SMTP is working successfully.",
    });

    console.log("Email sent successfully!");
    console.log("Message ID:", result.messageId);
  } catch (error) {
    console.error("SMTP TEST FAILED:", error);
    process.exitCode = 1;
  } finally {
    transporter.close();
  }
}

testSMTP();