# AURELIS RESIDENCES

### An Immersive 3D Luxury Real Estate Experience

AURELIS RESIDENCES is an interactive, full-stack luxury real estate web application that combines immersive 3D architectural visualization, apartment exploration, virtual interior tours, and real-time viewing request submissions through SMTP email integration.

## Live Demo

- **Website:** https://aurelis-residences-sigma.vercel.app
- **Repository:** https://github.com/zaheer6763/aurelis-residences

## Key Features

- Interactive 3D residential architecture
- Floor selection and apartment exploration
- Detailed architectural floor plans
- Interactive living room, kitchen and bedroom tours
- Cinematic camera transitions
- Interactive camera rotation and zoom
- Responsive luxury-inspired user interface
- Adaptive 3D rendering optimization
- Real viewing request submissions
- Gmail SMTP email delivery
- Server-side input validation
- API rate limiting
- Restricted CORS configuration
- Environment-based credential management

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| 3D Rendering | Three.js, React Three Fiber, Drei |
| Backend | Bun, ElysiaJS |
| Email Service | Nodemailer, Gmail SMTP |
| Frontend Deployment | Vercel |
| Backend Connectivity | Cloudflare Tunnel |
| Version Control | Git and GitHub |

## System Architecture

```text
User Browser
     |
     v
Next.js + React Three Fiber
     |
     v
Vercel Frontend
     |
     v
Cloudflare HTTPS Tunnel
     |
     v
Bun + Elysia REST API
     |
     v
Validation and Rate Limiting
     |
     v
Nodemailer + Gmail SMTP
     |
     v
Booking Email Delivered
```

## Project Structure

```text
aurelis/
├── frontend/
│   ├── app/
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── src/
│   │   └── index.ts
│   ├── smtp-test.ts
│   ├── package.json
│   └── .env.example
└── README.md
```

## Local Development

### Prerequisites

- Node.js
- npm
- Bun
- Git
- Gmail account with an application password

### Clone the Repository

```bash
git clone https://github.com/zaheer6763/aurelis-residences.git
cd aurelis-residences
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: http://localhost:3000

### Backend Setup

Open a separate terminal:

```bash
cd backend
bun install
```

Create a `.env` file:

```env
PORT=4000
FRONTEND_URL=http://localhost:3000

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_google_app_password
BOOKING_RECEIVER=receiver@gmail.com
```

Start the backend:

```bash
bun run src/index.ts
```

Backend URL: http://localhost:4000

## API Documentation

### Health Check

**GET /health**

Response:

```json
{
  "ok": true
}
```

### Submit Viewing Request

**POST /api/bookings**

Request body:

```json
{
  "name": "Test User",
  "email": "user@example.com",
  "phone": "9876543210",
  "date": "2026-12-15",
  "message": "Interested in viewing an apartment."
}
```

Successful response:

```json
{
  "ok": true
}
```

The backend validates the request and delivers the viewing details to the configured booking recipient using Gmail SMTP.

## Security

- SMTP credentials are stored in environment variables.
- Sensitive environment files are excluded from version control.
- CORS restricts browser requests to approved frontend origins.
- Server-side validation is applied to booking submissions.
- Rate limiting helps reduce repeated API requests.
- Public frontend-to-backend communication uses HTTPS.

## Testing and Verification

The following functionality was tested during development:

- Interactive 3D building visualization
- Apartment and floor selection
- Virtual interior exploration
- Frontend production build
- Local backend health check
- Public backend health check
- Local and public CORS preflight requests
- Real Gmail SMTP authentication
- Booking email delivery

## Deployment

The frontend is deployed on Vercel.

The Bun and Elysia backend is currently exposed through a Cloudflare Quick Tunnel for assessment demonstration purposes.

The temporary backend connection requires the host machine and tunnel process to remain active. A permanent hosted backend or named tunnel is recommended for long-term production deployment.

## Future Enhancements

- Persistent booking database
- Administrative booking dashboard
- User authentication
- Photorealistic architectural assets
- Apartment availability management
- Automated appointment confirmation
- Permanent cloud backend deployment

## Developer

**Zaheer**

Computer Science and Data Science Graduate

GitHub: https://github.com/zaheer6763

---

AURELIS RESIDENCES is a fictional luxury residential development created as a full-stack interactive 3D web development assessment project.