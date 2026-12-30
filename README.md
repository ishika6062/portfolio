# Ishika Patel portfolio

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run build` followed by `npm start` to test production.

## Content

Edit app/data.js for projects, jobs and contact details. The page uses the original PDF and three project screenshots in public.

## Email

Verify your sending domain in Resend and create a sending API key. Copy .env.example to .env.local and fill in RESEND_API_KEY and CONTACT_FROM (a sender address on that domain). Restart Next.js. Keep both variables server-side. The POST handler in app/api/contact/route.js requests delivery to the email in app/data.js and sets Reply-To to the visitor. Without configuration the page offers direct email and preserves the message. Test delivery to your inbox after setup. Consider a Vercel Firewall rate limit for POST /api/contact before sharing publicly.

## Vercel

Push the project folder contents to your Git repository, excluding .env.local. Import the repository in Vercel, select the folder containing package.json as the root and use the Next.js defaults. Add both email variables in Project Settings for the environments where you want delivery. Deploy and retest the form and PDF. Redeploy after changing environment variables.

## Updating your existing project

Back up any local edits. Replace the app folder with the included JavaScript app folder. Copy public and the root files including package.json and package-lock.json. Keep .git and .env.local. If you installed the previous TypeScript version, move tsconfig.json and next-env.d.ts outside the project. Run npm ci and npm run build before pushing.

Edit app/data.js for project content and profile links. The LinkedIn link stays hidden until you set a URL. Resend acceptance indicates a queued message. Check your Resend dashboard for delivery.

## Project images and links

In app/data.js each project has its own name, date, image, alt text, action label, URL, introduction, case study and features. Put replacement screenshots in public as optimised 8:5 WebP files (for example 1440 × 900). Reference public/example.webp as /example.webp and update alt to describe the screen. Keep the original résumé at public/Ishika-Patel.pdf. The planet is pre-rendered, so no image generation step is needed.

Before publishing, check both themes, navigate the menu using Tab and Escape, open each case study and download the résumé. After configuring Resend, test with your own address and check the inbox for delivery.

## Interactive edition

The source is JavaScript. Use Node 24, run npm ci, then npm run dev. For production, run npm run build and npm start. Keep the supplied package-lock.json along with package.json when upgrading. The app no longer depends on the old planet asset.

Name.js renders the mixed-case heading with locally bundled Instrument Serif. A pointer distorts the lettering and reveals the theme colours. The idle wave runs after nine seconds while the heading is visible. Motion.js handles the inverted desktop cursor and scroll interactions. Touch devices use native controls. Reduced motion keeps the heading static and restores the native pointer.

When updating from the sculpture edition replace the app directory and both package files before running npm ci. Keep your .git and .env.local files.

The optimized heading uses precomputed Instrument Serif outlines in app/lettering.json. Regenerate the outlines if you change the name or typeface. Keep the accompanying font license. The optimized version requires no dependency changes from the Liquid edition.
