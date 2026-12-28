# Ishika Patel portfolio

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run build` followed by `npm start` to test production.

## Content

Edit app/data.js for projects, jobs and contact details. The page uses the original PDF and three project screenshots in public.

## Email

Verify your sending domain in Resend and create a sending API key. Copy .env.example to .env.local and fill in RESEND_API_KEY and CONTACT_FROM (a sender address on that domain). Restart Next.js. Keep both variables server-side. The POST handler in app/api/contact/route.js sends to the email in app/data.js and sets Reply-To to the visitor. Without configuration the page offers direct email and preserves the message. Test delivery to your inbox after setup. Consider a Vercel Firewall rate limit for POST /api/contact before sharing publicly.

## Vercel

Push the project folder contents to your Git repository, excluding .env.local. Import the repository in Vercel, select the folder containing package.json as the root and use the Next.js defaults. Add both email variables in Project Settings for the environments where you want delivery. Deploy and retest the form and PDF. Redeploy after changing environment variables.
