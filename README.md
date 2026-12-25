# anusha-portfolio
Personal portfolio of Posa Sai Anusha | Aspiring Software Engineer

A Next.js App Router portfolio for software engineering, Java and full-stack roles. The main profile and case studies are prerendered. Client components manage workflow diagrams, search, filters, themes, the ACL and queue simulations, and the local question guide. Only the optional email route needs a server at request time. No database, analytics, paid AI, or queue backend is required.

## Run locally

Use a current supported Node.js LTS and npm. This workspace was tested with Node 26.15.1. In PowerShell use npm.cmd if script execution is restricted.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Stop with Ctrl+C. Webpack avoids Turbopack worker socket restrictions on the development machine.

```sh
npm run check
npm run lint
npm run build
npm start
```

Run the production start command after building. The build includes the HTML résumé, recruiter summary, two project pages, favicon, generated Open Graph image, sitemap and robots file.

## Layout and tools

- src/app contains route components, metadata, globals.css, icon.svg and api/contact/route.ts.
- src/components contains Nav, Home, Workflow, Demos, Resume, Contact, shared UI and the dynamically loaded Tools dialog.
- src/data/portfolio.ts holds the profile and typed project and credential data. src/lib contains the Zod contact schema and local assistant intents.
- public holds optional assets and the QueueLess landing screenshot from docs/screenshots/landing.webp in the supplied QueueLess repository.
- tests/site.spec.ts and playwright.config.ts exercise the production build.

Strict TypeScript, React, Tailwind CSS, Lucide, Geist, Motion and CSS/SVG implement the UI. Use Ctrl/Cmd + K to open the console, type help, Tab to complete and arrows for history. Answers link to relevant sections. No commands are evaluated. Ask Anusha matches local keywords, with follow-up support for the last project. Closing clears the dialog, minimizing retains it in memory. Only the theme preference persists in local storage.

## Customize

Edit src/data/portfolio.ts and rebuild. Use public paths beginning with / and omit the public prefix. Leave unavailable values null.

- Update profile, education, experience, leadership, skills, projects and certs. Review the four highlights in Home.tsx when totals change. Keep project order for the assistant or update src/lib/knowledge.ts. Review the AP mark in src/app/icon.svg when rebranding.
- Add public/images/profile.jpg and set profile.photo to /images/profile.jpg for the About panel.
- Place public/resume.pdf before building. The résumé page keeps its accessible HTML version and adds PDF viewing and download actions. Without a PDF use Print / Save as PDF.
- Configure certificate files, verification URLs, demos and repositories using [LINK_CONFIGURATION.md](LINK_CONFIGURATION.md). Set project image paths in src/data/portfolio.ts. Set profile.github and profile.linkedin inside the external("") calls.
- Adjust the palette in src/app/globals.css. Test both themes and reduced motion after changes.

## Environment and email

Copy .env.example to .env.local. Restart after changing values and rebuild for production.

|Variable|Purpose|
|---|---|
|SITE_URL|Absolute production origin without trailing slash, used for canonical URLs, social metadata and sitemap. Defaults to localhost for development.|
|NEXT_PUBLIC_PHONE|Optional public phone number. Keep empty for privacy. Any value will be included in client code.|
|RESEND_API_KEY|Server-only Resend credential.|
|CONTACT_FROM|Sender address on your verified Resend domain.|

Leave both mail settings blank to offer a mailto draft after validation. The visitor must send it in their email app. With both set, the same-origin endpoint sends plain text to profile.email with the visitor as reply-to. Acceptance by the provider does not guarantee inbox delivery. Requests are size-limited, validated and capped at five submissions per minute per running instance. This counter resets on cold starts and is not shared. Add platform rate limits for public traffic. Keep origin and host consistent behind proxies. Never commit .env.local.

## Browser checks

```sh
npm run build
npx playwright install chromium
npm test
npm audit
```

To use installed Edge in PowerShell instead of downloading Chromium, run `$env:PW_CHANNEL="msedge"` before npm test. Tests start a separate production server on port 3210 with delivery disabled. They cover seven widths, navigation, image decoding, console errors, tools, contact validation, printing styles and simulations. Screenshots are in test-results. Check keyboard focus, print preview, external links, real credentials, social metadata and optional provider delivery before publishing. Run Lighthouse against a production server for scores.

## Publish when authorized

Create an empty GitHub repository, inspect staged files for secrets and confirm consent for all public assets. From this folder run the following, replacing OWNER and REPOSITORY.

```sh
git init
git add .
git status
git commit -m "Build developer portfolio"
git branch -M main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

Import the repository into Vercel as a Next.js project using the repository root, npm lockfile and default output. Set SITE_URL to the final HTTPS origin and configure optional environment variables. Build a preview, inspect mobile pages and résumé, then publish when ready. Redeploy after changing the production URL. No static export is required. Monitor hosting and provider usage limits.

## Troubleshooting

- Port busy — stop the previous process or run npm run dev -- -p 3001. Reserve 3210 for tests.
- Missing PDF or image — check case-sensitive public paths and rebuild. If the HTML résumé appears alone, confirm the PDF exists at build time.
- Draft does not open — configure a mail client or use Copy email. Check sender verification and provider logs if delivery is enabled.
- Build or test failures — run npm ci, verify Node and browser availability, allow localhost connections and rerun the build. Avoid running production builds against a live production server in the same folder.
