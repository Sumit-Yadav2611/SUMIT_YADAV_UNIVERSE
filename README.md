# Sumit Yadav Universe

My portfolio as a Computer Science and Engineering student at NIT Patna. Built with React, Vite, Canvas and SVG.

## Explore

- Open **How it works** to see the engineering behind JobBuddy AI, CineMatch AI and SumoChat AI. **Show more projects** reveals Tomato Live and Weather Hub.
- Switch between skill categories for examples and repository links. The education timeline, coding milestones, certificates and résumé follow my application materials.
- The portrait responds to pointer movement. The control beside the tech stack pauses motion. The page respects reduced motion preferences and remembers the theme.

The Education and Projects timelines follow scroll progress. The navigation highlights the current section and includes a shortcut back to the top. Project artwork lives in `public/work` and the two public certificate previews live in `public/credentials`. The other two course covers link to their original files.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Run `npm run preview` to test the production build.

## Deploy on Vercel

Import this repository as a separate Vite project. Use the repository root, the main branch and the build settings from `vercel.json`. Vite writes the static site to `dist`. The build uses the Vercel project domain for social previews.

## Contact form

Visitors can open a prefilled Gmail or Outlook draft and press Send in their own account. The draft includes the recipient, subject, message and signature. The composer keeps the text on the page so visitors can copy it if a sign-in screen interrupts them. No mail API or environment variables are required.

Run `node --test` to check both links, including special characters and line breaks, without sending email.

## Update content

- Change contact and profile links in `src/profile.js` and keep the no-script email link in `index.html` in sync.
- Edit education, milestones and coding links in `src/sections/Background.jsx`. Update projects and certificates in `src/sections/Projects.jsx` and `src/sections/Certificates.jsx`. Check each credential link in a signed-out browser.
- Replace `public/Sumit_Yadav_Resume.pdf` to update the download. If you replace the photo, adjust the clipping path in `src/Components/Portrait.jsx`.
