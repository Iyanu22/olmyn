# Olmyn Technologies website

The company website: Digital Products, Digital Solutions and Olmyn Academy. Built with Next.js and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Before going live

**Enquiry forms.** Forms send email through [Brevo](https://www.brevo.com). Add these in Vercel under Project Settings, Environment Variables, then redeploy:

| Variable | Required | Value |
| --- | --- | --- |
| `BREVO_API_KEY` | Yes | An API key from your Brevo account |
| `ENQUIRY_FROM_EMAIL` | Yes | A sender address you have verified in Brevo |
| `ENQUIRY_TO_EMAIL` | No | Where enquiries go. Defaults to `contactEmail` in `src/data/site.ts` |

Choose which Vercel environments (Production, Preview) each one applies to. For local testing, put them in `.env.local`, which Git ignores. Never commit real values.

Until they are set, the forms tell visitors their message hasn't been sent and offer an email link with their answers filled in.

**WhatsApp.** Set `whatsappNumber` in `src/data/site.ts`. WhatsApp buttons stay hidden until it has a value.

**Business email.** Once an address on your own domain can receive mail, set it as `contactEmail` in `src/data/site.ts`. Verify the sending address in Brevo too, then update `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL` in Vercel.

**Olpaid video.** Upload the 60 to 90 second video to YouTube with captions, then set its video ID as `demoVideoId` in `src/data/products.ts`. The Olpaid page shows a placeholder until then. Mention YouTube in the Privacy Policy.

**Domain.** Change `url` in `src/data/site.ts`. The sitemap, canonical links and sharing images use it.

## Deployment

Vercel builds the site with `npm run build` and needs no other configuration. `main` is the live site. Every other branch gets its own preview.

The black circle on previews is the Vercel Toolbar, a comment tool for your team. Visitors to the live site don't see it. To turn it off, look for Vercel Toolbar in the project settings.

## Changing content

| To change | Edit |
| --- | --- |
| Company details, founder | `src/data/site.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Services | `src/data/solutions.ts` |
| Website packages and prices | `src/data/packages.ts` |
| Projects | `src/data/projects.ts` |
| Form questions | `src/lib/enquiries.ts` |

**Adding a product:** add it to `src/data/products.ts`, create its page at `src/app/products/<slug>/page.tsx`, and give it its own form in `src/lib/enquiries.ts`.

## Analytics

No tracking service is installed. Links and buttons carry a `data-event` name, and clicks and form results are pushed to `window.dataLayer`, which Google Tag Manager can read if you add it. Update the Privacy Policy if you do.
