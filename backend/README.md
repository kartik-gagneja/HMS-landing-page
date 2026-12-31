# StayMatrix Landing Backend

Initial backend foundation for the StayMatrix marketing website. Built for Node.js 24+, Express 5, MongoDB Atlas/Mongoose and Nodemailer/Gmail SMTP.

## Included now

- Express server, JSON parsing, Helmet, CORS and rate limiting.
- MongoDB Atlas connection.
- `GET /api/health` health endpoint.
- `POST /api/enquiries` validates and stores the existing frontend enquiry fields (`hotelName`, `type`, `email`, `phone`, `message`, optional honeypot `website`).
- Generates a cryptographically random email-verification token and stores only its SHA-256 hash.
- Sends a verification email through Gmail SMTP.
- `GET /api/enquiries/verify-email?token=...` verifies a one-time, expiring token and moves the enquiry to `pending_approval`.

## Not implemented yet

Admin authentication/dashboard and approval/rejection APIs, durable email retry worker, audit logging, HMS provisioning client/API integration, activation emails, and frontend form wiring. These are intentionally separate next phases. Email send failures are logged and currently require the retry queue phase; the generated verification record remains stored.

## Setup

1. Install Node.js 24 LTS.
2. Copy `.env.example` to `.env`.
3. Create a MongoDB Atlas cluster/database user and add the connection URI to `MONGODB_URI`.
4. For Gmail, enable 2-Step Verification and create a Google App Password. Put the App Password in `SMTP_PASS` (not your normal Gmail password).
5. From this directory run:

   ```bash
   npm install
   npm run dev
   ```

6. Check `http://localhost:5000/api/health`.

## API

`POST /api/enquiries` JSON body:

```json
{
  "hotelName": "Example Hotel",
  "type": "Request a demo",
  "email": "owner@example.com",
  "phone": "+91 98765 43210",
  "message": "I would like to request a product demo.",
  "website": ""
}
```

`GET /api/enquiries/verify-email?token=<token>`

The frontend currently disables online enquiry submission. Its `EnquiryForm.jsx` must be wired to this API in a later step; this package does not silently alter the frontend.

## Security notes

- Never commit `.env` or share MongoDB/SMTP credentials.
- Configure a production HTTPS frontend URL before deployment.
- This is an initial foundation, not production-complete. Add persistent email retry, admin authentication, audit logging and integration tests before public launch.
