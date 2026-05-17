# opener-email-starter

A minimal Next.js + Resend + React Email starter. Add email types as self-contained modules, trigger sends via a single API route.

## Setup

```bash
cp .env.example .env.local
# fill in RESEND_API_KEY and EMAIL_FROM
npm install
npm run dev
```

## Send an email

```bash
curl -X POST http://localhost:3000/api/send \
  -H "Content-Type: application/json" \
  -d '{ "type": "welcome", "to": "you@example.com", "props": { "name": "Viktor" } }'
```

## Add a new email type

1. Create `emails/<type>/template.tsx` — your React Email component
2. Create `emails/<type>/index.ts` — export `subject` and `render`
3. Register it in `emails/index.ts`

That's it.

## Deploy

Deploy to Vercel. Add `RESEND_API_KEY` and `EMAIL_FROM` as environment variables.
