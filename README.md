# Ugo-Eze's Kitchen
Node 22 + Express + Supabase (chosen over Next.js to keep one small server).

1. Create a project at supabase.com.
2. In its SQL Editor run `supabase/schema.sql` (tables, security, photo bucket), then `supabase/seed.sql`.
3. In `.env` fill SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (secret) and SESSION_SECRET (32+ random characters). The anon key isn't used.
4. `npm install`, then `npm run bootstrap` once. Then delete ADMIN_INITIAL_PASSWORD from `.env`.
5. `npm start`, open http://localhost:3000 and /admin. Change the password at first sign-in, straight away.

## Deploy
Use any Node host (Render, Railway, a VPS). Build: `npm install`. Start: `node server.js`. Add the variables in the host's settings, with NODE_ENV=production. Use HTTPS and one instance (login throttling is in memory).

## Storage access
Photos are publicly readable. No upload/delete policies exist, so only the server can write.
