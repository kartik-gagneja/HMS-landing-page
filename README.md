# StayMatrix marketing site

Use Node.js 24 and npm. In `frontend`, run `npm ci` and `npm run dev`. To preview a production build, run `npm run build` followed by `npm run preview`.

Platform is available at / and /platform. The other pages are /features, /solutions, /faq and /contact.

## Configuration

Copy `frontend/.env.example` to `frontend/.env.local` and fill in public values only. Restart Vite or rebuild after changes. Unconfigured details are hidden. Adding an office address enables an embedded Google Maps view. Include a time zone with business hours.

## Hosting

Serve the frontend build with a fallback to index.html for page routes. Online enquiry submission is disabled.

Demo links preselect the demo enquiry type on the Contact page.

## Vercel

Import the repository root. The root vercel.json builds frontend/dist and routes the five standalone pages to the React entry point.
