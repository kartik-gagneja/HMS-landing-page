# Marketing enquiries

Development and preview use the same handler as the standalone service. For production, run `node backend/server.mjs` from the repository root using Node.js 24. Keep the shared validator in `frontend/src/enquiryValidation.mjs` alongside the service. The listener binds to 127.0.0.1 on PORT (default 4300). Forward HTTPS POST requests for /api/enquiries to that listener through your web server. Apply public request limits at the proxy.

The endpoint accepts JSON strings named hotelName, email, phone, type and message. A successful insert returns HTTP 201 with an id. Validation errors return HTTP 422 with field errors. No public endpoint lists submissions.

## Reviewing enquiries

The first valid submission creates `backend/data/enquiries.sqlite`. Set ENQUIRY_DB_PATH to an absolute file path on a persistent volume to override it. Limit file access to authorized staff, keep the database outside the web root, and include it in your backup and retention procedures. Open it with a SQLite client and query the enquiries table. Timestamps are UTC.

```sql
SELECT id, created_at, hotel_name, email, phone, enquiry_type, message
FROM enquiries ORDER BY created_at DESC;
```

This service stores enquiries locally. It does not send email or forward messages to a CRM. If VITE_ENQUIRY_URL is configured, the specified endpoint must accept the same POST format and return a successful JSON response containing an id. Cross-origin endpoints must allow requests from your site.
