# StayMatrix marketing site

Use Node.js 24 and npm. In `frontend`, run `npm ci` and `npm run dev`. To preview a production build, run `npm run build` followed by `npm run preview`.

Platform is available at / and /platform. The other pages are /features, /solutions, /faq and /contact. Both Vite commands load the marketing enquiry handler. The separate hotel management application and its authentication backend are unchanged.

## Configuration

Copy `frontend/.env.example` to `frontend/.env.local` and fill in public values only. Restart Vite or rebuild after changes. Unconfigured details are hidden. Adding an office address enables an embedded Google Maps view. Include a time zone with business hours.

## Hosting

Serve the frontend build with a fallback to index.html for page routes. Route /api/enquiries to the [enquiry service](backend/README.md) before applying that fallback. A static build alone cannot accept messages. The service needs persistent storage.

The Contact page demo button preselects the demo enquiry type. The original site-wide two-step demo modal remains a frontend-only preview.

## Vercel

Import the repository root. The root vercel.json builds frontend/dist and routes the five standalone pages to the React entry point. Set VITE_ENQUIRY_URL to the HTTPS endpoint of the persistent enquiry service before building to enable submissions. The local SQLite service requires a separate persistent host.
