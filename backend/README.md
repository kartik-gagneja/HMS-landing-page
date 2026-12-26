# StayMatrix enquiries

Run `npm ci` and `npm ci --prefix frontend` from the repository root using Node.js 24.
Use `npm test` for the API suite. Run `npm start` for the standalone service at
`127.0.0.1:4300/api/enquiries`. It reads the root `.env.local`. Vite development
and preview also mount the handler and read server settings from the process environment.
To use root settings with Vite, run
`node --env-file-if-exists=.env.local frontend/node_modules/vite/bin/vite.js frontend`.

## Production configuration

Store values from the root `.env.example` in the project's server environment and redeploy.
Never add credentials to the frontend or prefix them with VITE_. Keep VITE_ENQUIRY_URL
unset when using the same-origin API.

- In Atlas project 6adbb193eff64c0f953f5973, use the cluster's Connect > Drivers URI
  for a database user with readWrite on HMS_landing_page. Authorize the application's
  outbound address in the Atlas network settings. Store the URI in MONGODB_URI on
  Vercel. The server selects HMS_landing_page explicitly and initializes the enquiries
  and enquiry_limits collections on first use. To initialize without a test submission,
  set MONGODB_URI in the root .env.local and run npm run db:init.
  The API returns 503 if no hosted database is configured. Outside Vercel the default is
  backend/data/enquiries.sqlite. Set ENQUIRY_DB_PATH to use a persistent volume.
- Set SMTP_HOST, SMTP_PORT (587 with STARTTLS or 465 with implicit TLS), SMTP_USER
  and SMTP_PASSWORD. Use the provider's application credential. Set ENQUIRY_FROM
  to an authorized sender and ENQUIRY_TO to one receiving address.
- Set ENQUIRY_RATE_SECRET and CRON_SECRET to separate random secrets. The latter
  authorizes the scheduled GET /api/retry-enquiries. Vercel runs it daily at 04:00 UTC.
  A more frequent authenticated schedule can be used if the hosting plan allows.
  The standalone process retries every minute. Vite only sends at submission.
- Back up the database before upgrading. On first use, missing columns and indexes
  are added. Pre-upgrade records are marked legacy and will not be emailed.

## Delivery and operations

POST /api/enquiries accepts hotelName, email, phone, type and message. Demo requests
also include contactName and rooms. The browser reuses requestId for unchanged retries.
The API commits the row with a UUID, UTC timestamp, status new and notification pending
before attempting email. A 201 confirms storage. A repeated request returns the original
receipt with 200. Validation failures return 422. A hidden bot field, a 20 KB body limit
and a rolling ten-minute quota of five submissions per email or ten per source limit abuse.
Apply additional request limits at the edge. Behind a standalone reverse proxy, configure
the proxy to enforce per-client limits since the server sees its socket address.

Only the SMTP relay can confirm acceptance. Acceptance does not guarantee inbox delivery.
Mail failures leave the row pending for retry. The worker leases each job for two minutes,
backs off up to one hour and processes at most twenty per run. A crash after SMTP accepts
a message but before the database update can cause a repeat notification. Use the
enquiry ID for reconciliation. Check the pending count and SMTP provider bounce logs.
If mail settings are absent, pending rows wait until credentials are configured.

In Atlas, open HMS_landing_page > enquiries to inspect records. The separate enquiry_limits collection expires automatically.

For local SQLite, use a restricted database console to inspect delivery without exposing customer details
through a public endpoint.

```sql
SELECT id, created_at, status, notification, attempts, notified_at
FROM enquiries ORDER BY created_at DESC;
```
