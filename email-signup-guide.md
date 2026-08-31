# Getting the email signup working on Cloudflare — Watts On Your Balcony

Switched this from D1 to **Workers KV** — you asked about it directly, and given the D1/schema step was causing confusion, KV is genuinely the simpler fit here: no SQL, no schema step at all, and you can browse signups straight in the dashboard without writing anything.

## What changed from the last version

- No more `schema.sql` — KV doesn't need a table created ahead of time, so that whole step is gone.
- `subscribe.js` now writes to a KV namespace instead of a D1 database. Each signup is stored as one key (the email address) with the signup time as its value — signing up twice with the same email just overwrites the same entry, so there's no duplicate-handling to think about.

## What's in this delivery

- `watts-on-your-balcony.html` — the site (also has the "what am I signing up for" line made more prominent, sitting above the form now instead of buried in small text below it)
- `functions/subscribe.js` — the Pages Function that receives the signup and writes it to KV

## Setup steps

**1. Add the function file to your repo.**
In your `BalconyWatts` repo, create a folder named `functions` in the repo root (same level as your HTML file), and put `subscribe.js` inside it, so the path is `functions/subscribe.js`. Cloudflare Pages turns any file under `functions/` into a live endpoint automatically — this one becomes `/subscribe`.

**2. Create the KV namespace.**
In the Cloudflare dashboard: go to **Workers KV** (left sidebar) → **Create instance** → name it something like `balcony-watts-subscribers` → **Create**. That's the entire setup for the storage side — no table, no schema.

**3. Bind it to your Pages project.**
Go to **Workers & Pages** → select your `BalconyWatts` Pages project → **Settings** → **Bindings** → **Add** → **KV namespace binding**. For **Variable name**, type exactly `SUBSCRIBERS` (capitals — the function code expects this exact name). Under **KV namespace**, pick the one you just created. Save.

**4. Redeploy.**
Bindings only take effect on the next deployment. Commit and push to trigger a fresh build, or hit "Retry deployment" on the latest deployment in the Pages dashboard if you've got nothing else to push.

**5. Test it.**
Visit your live site, enter your own email, submit. Then check it landed: **Workers KV** → your namespace → **KV Pairs** tab. You'll see your email listed as a key, with the signup timestamp as its value — viewable directly, no code or queries needed.

## Sending to the list later

Same situation as before: KV stores the list, but doesn't send email itself. When you're ready to email everyone — e.g. the moment the law changes — the **KV Pairs** tab lets you see and copy every email address directly, which you can paste into whatever you send from at that point (even a plain BCC works for a modest list). Or I can help wire up sending straight from Cloudflare via a Worker + [Resend](https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/) when you're actually ready to send — no need to build that now.

Australia's Spam Act 2003 still applies whichever way you send: include a working unsubscribe link and clear sender identification in anything you send to this list.

---
Sources:
- [Cloudflare Workers KV — Get started](https://developers.cloudflare.com/kv/get-started/)
- [Cloudflare Pages Functions — Bindings](https://developers.cloudflare.com/pages/functions/bindings/)
- [Cloudflare Workers — Send emails with Resend](https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/)
