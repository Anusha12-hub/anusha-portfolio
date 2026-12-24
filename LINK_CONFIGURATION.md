# Portfolio link configuration

Edit **src/data/portfolio.ts** in the project root.

## Credentials

Find `certificationLinks`. Paste the official verification page or credential badge URL between the quotes in the relevant field.

| Credential | Verification page | Image or PDF |
|---|---|---|
| ServiceNow Certified System Administrator | CSA.verify | CSA.file |
| ServiceNow Certified Application Developer | CAD.verify | CAD.file |
| Certified Implementation Specialist - Data Foundations (CMDB and CSDM) | CIS-DF.verify | CIS-DF.file |

For each file, use a public HTTPS URL or copy the file directly into public/certificates and enter a path like `/certificates/csa.pdf` or `/certificates/cad.png`. Use simple filenames with letters, numbers, spaces, underscores or hyphens. Supported local extensions include PDF, JPG, JPEG, PNG, WEBP and AVIF. Local images also preview in the details dialog. PDF and remote files open in a separate tab.

## Projects

In `projectLinks`, choose `queueless` or `campusLostAndFound`.

- liveDemo holds the public frontend or publicly accessible ServiceNow application. Keep it empty for a login-only app. Never use the QueueLess API address.
- github holds the repository. QueueLess already has its existing URL.
- documentation holds the public project guide or document URL.
- demoVideo holds a public video URL.
- externalPage holds an independent public project page.
- slug controls the internal case study at /projects/{slug}. Keep existing values to preserve shared URLs. Only use unique lowercase words joined by hyphens.

Leave optional values as empty strings to hide them. Use full HTTPS addresses. Every value and public asset is visible to visitors. Never paste login details, tokens, private records or links containing secret query parameters. Publish a sanitized video or guide for restricted projects.

## Check your changes

1. Save and run `npm run dev`. Check the homepage cards, certification dialogs and both case studies in light and dark modes.
2. Click each configured button, also on mobile. Check that external links open in separate tabs and internal case studies stay in the same tab.
3. Open the destinations in a signed-out private window. Verify the correct badge, file, page or video loads without special permissions. Syntax checks cannot verify access or remote content.
4. Run `npm run check`, `npm run lint`, `npm run build` and `npm test` before publishing. See README.md for browser setup. Rebuild after any change.
