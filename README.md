# Local Lead Leak Audit

Static HTML/CSS/JS lead magnet for AI Systems by Jon.

This is a lightweight audit calculator for local service businesses. It helps owners estimate how much revenue may be leaking from slow response, missed follow-up, and no-shows, then points them toward an AI Lead-to-Booked Operator.

## Files

- `index.html` - public landing page and audit calculator.
- `demo.html` - demo/presentation version of the calculator.
- `assets/jon-action.css` - visual styles.
- `assets/jon-lead-leak.js` - calculator and demo form behavior.

## How to use

Open `index.html` in a browser or upload the full folder to any static host.

Good hosting options:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages
- Any website host that can serve static HTML files

## Important before sending real traffic

The form currently works as a front-end demo. On submit, it saves the audit snapshot in the visitor browser using `localStorage`.

Before using this with real leads, connect the form to one of these:

- Tally
- Typeform
- Formspree
- HubSpot
- Airtable
- Zapier/Make webhook
- Custom backend or CRM

The key fields to capture are:

- Name
- Email
- Website
- Phone
- Lead Leak Score
- Estimated Monthly Revenue Leak
- Recoverable Monthly Revenue
- Recommended First Operator

## Offer behind the audit

The recommended paid service is:

**AI Lead-to-Booked Operator**

In 14-30 days, install a system that captures, responds to, follows up with, qualifies, books, and reports inbound leads so local businesses lose fewer opportunities to slow manual follow-up.

## Suggested pricing model

- Lead Leak Audit: free or $297
- Operator setup: $4,997-$9,997
- Monthly optimization/monitoring: $997-$2,497/month

## Editing

You can edit the copy directly in `index.html`.

You can adjust the leak calculation in:

```text
assets/jon-lead-leak.js
```

No build step is required.

## License

MIT. Jon can use, edit, and deploy this as his own lead magnet.
