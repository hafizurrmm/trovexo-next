# Trovexo

Marketing website for Trovexo, a software and digital agency. Built with Next.js (App Router) and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Push this repo to GitHub.
2. On vercel.com choose **Add New → Project** and import the repo.
3. Keep the default Next.js settings and click **Deploy**.

## Edit content

- Services, pricing, FAQ and other text: `lib/data.ts`
- Colors and fonts: `:root` block in `app/globals.css`
- Contact form: `components/ContactForm.tsx`. It is not connected to an inbox yet. Post the form to Formspree, EmailJS or your own API route in `onSubmit`.
- Company email, phone and address: `components/Footer.tsx`
