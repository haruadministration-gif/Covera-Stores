# Covera Stores (Cloudflare Worker + D1)

- public/        the website (index.html, style.css, logo.png, fonts/)
- src/           the server (worker.js and src/api/*)
- wrangler.jsonc Cloudflare settings. Replace PASTE-DATABASE-ID-HERE with your D1 Database ID.
- schema.sql     paste into the D1 console once

Secrets (Worker > Settings > Variables and Secrets, type Secret):
SESSION_SECRET, ADMIN_CODE, STRIPE_WEBHOOK_SECRET, ROBUX_SECRET

Stripe webhook address: https://YOUR-SITE.workers.dev/api/stripe-webhook  (event checkout.session.completed)
Robux: POST https://YOUR-SITE.workers.dev/api/robux with header x-secret and JSON {"userId":123,"productId":456}

Font: Fira Sans Black (SIL Open Font License 1.1).
