# Covera Stores (Cloudflare Pages + D1)

## Files
- index.html, style.css, logo.png, fonts/  : the website
- functions/                               : the server (Cloudflare Pages Functions)
- schema.sql                               : the database table

## Setup (about 20 minutes)
1. Upload this whole folder to a GitHub repository.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git. Pick the repo. Leave Build command empty, Output directory `/`. Deploy.
3. Workers & Pages > D1 SQL database > Create. Open the new database > Console, paste the contents of schema.sql and run it.
4. Your Pages project > Settings > Bindings > Add > D1 database. Variable name: `DB`. Pick your database.
5. Settings > Variables and Secrets, add (as secrets):
   - SESSION_SECRET  a long random string
   - ADMIN_CODE      the admin code you want (for example CoveraStores2026)
   - STRIPE_WEBHOOK_SECRET  (from step 7)
   - ROBUX_SECRET    another long random string (for step 9)
6. Redeploy (Deployments > Retry deployment) so the binding and secrets apply.
7. Stripe: create a Payment Link per rank (Test mode first). Developers > Webhooks > Add endpoint:
   `https://YOUR-SITE.pages.dev/api/stripe-webhook`, event `checkout.session.completed`. Copy the signing secret into STRIPE_WEBHOOK_SECRET.
8. On the site: log in, open Admin hub > Items, paste each Payment Link into its item.
9. Robux: in Roblox Studio enable Allow HTTP Requests. In your game's ProcessReceipt, send a POST to `https://YOUR-SITE.pages.dev/api/robux` with header `x-secret: ROBUX_SECRET` and JSON `{"userId": 123, "productId": 456}`. Only return PurchaseGranted if the site answers `ok`.
10. Test with Stripe test card 4242 4242 4242 4242, then switch Stripe to Live and replace the link, webhook and secret.

## Notes
- The first person with a top-3 Roblox group rank (group 1011450657) becomes admin on login, or use ADMIN_CODE.
- A Stripe payment only turns Paid automatically if the amount equals the item's USD price. Otherwise it goes On hold for staff to check.
- Font: Fira Sans Black (SIL Open Font License 1.1).
