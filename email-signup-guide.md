# Getting the email signup working on Cloudflare — Watts On Your Balcony

You said no to Kit and that you've used Cloudflare for email things before, so this version keeps everything inside Cloudflare: the form now posts to a small serverless function that lives on your own site (a **Cloudflare Pages Function**), which writes each signup straight into a **D1** database — Cloudflare's own SQL database product. No third-party service, no API keys sitting in your site's code, nothing to sign up for outside Cloudflare.

## What's in this delivery

- `watts-on-your-balcony.html` — the site, updated to post to `/subscribe` (same-origin, no keys needed)
- `functions/subscribe.js` — the Pages Function that receives the signup and writes it to D1
- `schema.sql` — the one-time SQL that creates the table

## Setup steps

**1. Add the function file to your repo.**
In your `BalconyWatts` repo, create a folder named `functions` in the repo root (same level as your HTML file), and put `subscribe.js` inside it, so the path is `functions/subscribe.js`. Cloudflare Pages automatically turns any file under `functions/` into a live endpoint — this one becomes `/subscribe` because it's named `subscribe.js`.

**2. Create the D1 database.**
In the Cloudflare dashboard: go to **D1 SQL Database** (in the left sidebar) → **Create Database**. Name it something like `balcony-watts-db` → **Create**.

**3. Create the table.**
Open the new database → **Console** tab → paste in the contents of `schema.sql` → **Execute**. This creates a `subscribers` table with `email` and `created_at` columns.

**4. Bind the database to your Pages project.**
Go to **Workers & Pages** → select your `BalconyWatts` Pages project → **Settings** → **Bindings** → **Add** → **D1 database binding**. For **Variable name**, type exactly `DB` (capital letters — the function code expects this exact name). Under **D1 database**, pick the database you just created. Save.

**5. Redeploy.**
Bindings only take effect on the next deployment, so commit and push (`git add . && git commit -m "add subscribe function" && git push`) to trigger a fresh Cloudflare Pages build. If you don't have any other changes to push, you can also just hit "Retry deployment" on the latest deployment in the Pages dashboard.

**6. Test it.**
Visit your live site, enter your own email, submit. Then check it landed: back in the D1 database's **Console** tab, run:
```sql
SELECT * FROM subscribers;
```
You should see your email with a timestamp.

## What this does and doesn't give you

This gives you full ownership of the list — every email lives in your own Cloudflare account, nothing shared with a third party. What it **doesn't** give you is a way to actually send a bulk email to everyone on that list — D1 is just storage, not a mail sender. Cloudflare doesn't have its own bulk/marketing email product.

When you're ready to send the "it's legal now!" announcement (or anything else) to the whole list, you've got two straightforward options:

- **Export and use any sending tool for that one send.** Run `SELECT email FROM subscribers;` in the D1 console, copy the list, and paste it into whatever you want to send from at that point — even a plain email client's BCC field works fine for a modest list size.
- **Send from Cloudflare itself**, using a Worker with [Resend](https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/) (Cloudflare's own documented approach for sending email from Workers, free tier available) — a bit more setup, but keeps sending inside your Cloudflare account too. Happy to build this out when you're actually ready to send, rather than now.

Either way, Australia's Spam Act 2003 requires any commercial email you send to include a working unsubscribe link and clear sender identification — worth keeping in mind whichever way you end up sending.

---
Sources:
- [Cloudflare D1 — Get started](https://developers.cloudflare.com/d1/get-started/)
- [Cloudflare Pages Functions — Bindings](https://developers.cloudflare.com/pages/functions/bindings/)
- [Cloudflare Workers — Send emails with Resend](https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/)
