# Getting affiliate links live — Watts On Your Balcony

A short checklist to turn the four placeholder links in the landing page into real, money-earning affiliate links.

## 1. Sign up for each program

**Jackery**
Apply at jackery.com/pages/affiliate-program. Commission is a minimum of 5%, and Jackery quotes an average order value around $1,300 USD. They run their program across several networks (Awin, Impact, CJ, AvantLink, Affiliatly) rather than one dedicated Australian program — apply through their own page first; it will route you to whichever network they use for AU applicants.

**EcoFlow**
Apply at au.ecoflow.com/pages/affiliate-program (there's also a separate EcoFlow Ambassador program at ecoflow.com/au/ecoflow-ambassador-program, which is more about content/social reach than pure link commissions — the affiliate program is the one you want). EcoFlow also lists on Awin and Commission Factory in some regions.

**BLUETTI**
Apply at bluettipower.com.au/pages/affiliate-program — this one is the clearest of the three: standard commission 5% (up to 10%), 30-day cookie window, $100 AUD minimum payout, processed within 30 days. You apply through Commission Factory, Awin, or GoAffPro (BLUETTI's page will point you to the right one).

All three are free, self-serve, no need to talk to a supplier rep. Typical approval time is a few days; some networks want to see a live site with real content before approving, which is one more reason to get the page published soon.

## 2. What you'll need for each application

- The live URL for wattsonyourbalcony.com (or whatever domain you land on)
- A brief description of your site/audience (the "renters can't get rooftop solar" angle is a strong, specific pitch)
- Your payment details (bank account or PayPal, depending on the network)
- An ABN if you're treating this as a business for tax purposes — worth a quick chat with an accountant or the ATO about whether you need to register as a sole trader once this starts earning; that's a tax question, not something I can advise on directly.

## 3. Where to paste the real links

Once each program approves you, their dashboard gives you a unique tracking link (or a link-builder tool to generate one for any product page). Open the HTML file and search for `REPLACE_WITH_YOUR` — there are four spots:

1. Tier 1 "Shop small setups" button → Jackery link
2. Tier 2 "Shop mid setups" button → EcoFlow link
3. Tier 3 "Shop large setups" button → BLUETTI link
4. The "Or browse by brand" row repeats the same three links — update those too

Swap the whole placeholder `href` value for the real tracking URL the network gives you. Keep `target="_blank" rel="sponsored noopener"` on each — that's already in place and is what Google recommends for paid/affiliate links, so it won't cause any SEO issues.

## 4. Disclosure — already handled, don't remove it

Australian Consumer Law requires clear, conspicuous disclosure of any commercial relationship — the ACCC actively monitors this. The page already has two disclosures built in:

- A short note directly under the "Shop the gear" section
- A fuller disclosure line in the footer

Keep both in place once the real links are in. If you ever add affiliate links elsewhere on the site (a blog post, a comparison page), each of those needs its own nearby disclosure too — it has to sit close to the link, not just once somewhere on the site.

## 5. After the links are live

- Each network's own dashboard is your click/conversion tracking — no extra analytics needed to start.
- Once you've got a few weeks of data, you'll see which tier/brand gets the most clicks — that's a good signal for which tier to feature more prominently or expand.
- Consider revisiting the three tier prices (still flagged in your notes as placeholders) once you're linking to real product pages, so the price shown roughly matches what people land on.

---
Sources consulted for program details:
- [EcoFlow Affiliate Program (AU)](https://au.ecoflow.com/pages/affiliate-program)
- [EcoFlow Ambassador Program (AU)](https://www.ecoflow.com/au/ecoflow-ambassador-program)
- [Jackery Affiliate Program](https://www.jackery.com/pages/affiliate-program)
- [BLUETTI AU Affiliate Program](https://www.bluettipower.com.au/pages/affiliate-program)
- [LegalVision — Legal Obligations of Affiliate Marketing](https://legalvision.com.au/obligations-affiliate-marketing/)
