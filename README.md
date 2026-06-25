# BHFT Legal and Support Site

This folder contains a standalone static website for BHFT legal, support and account deletion pages. It is separate from the Expo mobile app and can be deployed to free static hosting.

## Files

- `index.html` — public landing page for legal and support links.
- `privacy.html` — Privacy Policy in English and Arabic.
- `terms.html` — Terms and Conditions in English and Arabic.
- `support.html` — support information and common help topics.
- `delete-account.html` — account deletion instructions.
- `styles.css` — shared responsive styling with Arabic RTL support.
- `site.js` — English/Arabic language switcher. It stores only the selected display language in `localStorage`; it does not use cookies, analytics or tracking.

## Placeholders to replace before publishing

- `REPLACE_WITH_EFFECTIVE_DATE` — replace with the first public effective date for the Privacy Policy and Terms.
- Review all legal text with qualified counsel before public launch.

## Configured contact

- Support email: `support.bhft@gmail.com`

## Deploy with GitHub Pages

1. Commit the `legal-site` folder.
2. In GitHub, open the repository settings.
3. Go to **Pages**.
4. Choose the branch to publish.
5. If publishing from the repository root, set the source folder to `/legal-site` if your setup supports it. Otherwise, copy these files to the configured Pages folder or use GitHub Actions.
6. Save and wait for GitHub Pages to publish the site URL.

## Deploy with Netlify

1. Create a new Netlify site from the repository.
2. Set the publish directory to `legal-site`.
3. Leave the build command empty.
4. Deploy.

## Deploy with Vercel

1. Import the repository into Vercel.
2. Set the output or root directory to `legal-site`.
3. Leave the build command empty.
4. Deploy.

## Notes

- The site includes no external fonts, cookies, analytics, API keys or private app secrets.
- The language switch is client-side and works on static hosting.
- Arabic layout uses `dir="rtl"` dynamically and mirrors navigation and page layout.
