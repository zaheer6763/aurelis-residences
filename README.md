# Aurelis Residences
Fictional luxury property explorer. Next.js / React Three Fiber frontend and Bun / Elysia SMTP backend.

## Setup
Install Node.js and Bun. In frontend run `npm install` and `npm run dev`. Copy `.env.example` to `.env.local`. In backend run `bun install`, copy `.env.example` to `.env`, fill SMTP credentials and run `bun run dev`. Open http://localhost:3000. Enable Google two-step verification and generate an app password; never commit it.

## Deployment
Deploy frontend root on Vercel, set NEXT_PUBLIC_API_URL to HTTPS backend URL. Deploy backend on a Bun-compatible host with outbound SMTP port 465 or 587 enabled; start with `bun run start`. Set FRONTEND_URL to the actual frontend origin and configure SMTP secrets. Verify /health and submit a real booking; confirm receipt in inbox before submission.

## Assets and limitations
All geometry and SVG are original procedural placeholder assets; no external models or images. Room tours use simplified 3D rooms, not photographs. Apartment inventory and plans are illustrative; improve plan accuracy and floor interaction before final submission. No database; rate limiting is in-memory. No deployment or SMTP verification has been performed. Test dependency installation, production builds, touch interaction and email delivery locally and in production.
