# UltraVein Website – Client

Angular 22 front end of the UltraVein website. All public pages are prerendered at build time, so search engines and visitors get complete HTML before any JavaScript runs.

All paths and commands below are relative to this directory (`apps/website/client/`).

## Prerequisites

- Node.js 24 LTS (Angular 22 requires Node.js `^22.22.3`, `^24.15.0`, or `>=26`)
- npm

## Commands

```bash
npm install      # install dependencies
npm start        # development server at http://localhost:4200
npm run build    # production build with prerendering -> dist/ultravein-website
npm test         # unit tests, links between pages and content checks (Vitest)
npm run format:check   # formatting (Prettier)
```

The prerendered static site is written to `dist/ultravein-website/browser/` and can be served by any static file server.

`npm run serve:ssr:ultravein-website` starts the Node.js server for server-side rendering (needed only for the dynamic 404 page). It accepts requests for `localhost` by default; set `ALLOWED_HOSTS` to a comma-separated list of hostnames in production, e.g. `ALLOWED_HOSTS=ultravein.pl,www.ultravein.pl`.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: hero, nearest course editions, course formats, teaching approach, instructors, facts and partner, trainings for institutions, strip of institutions trained so far |
| `/kursy` | Course catalog with a format filter (`?forma=stacjonarne`, `online`, `w-placowce`) |
| `/kursy/:slug` | Course page: description, audience, program, instructors, price, upcoming editions and registration |
| `/terminarz` | Calendar of all scheduled editions plus courses awaiting a date |
| `/dla-placowek` | In-house trainings for hospitals, with an inquiry form |
| `/o-nas`, `/zespol`, `/publikacje` | Company story, instructors, list of publications |
| `/kontakt` | Contact details and a contact form |
| `/regulamin`, `/polityka-prywatnosci` | Participation terms and privacy policy |

## Structure

- `src/styles/_tokens.scss` – design tokens (colors, fonts, radii, spacing). Change the look of the whole site here.
- `src/styles/_base.scss` – element defaults and shared utility classes (`uv-container`, `uv-button`, `uv-chip`, `uv-cards`, `uv-photo`).
- `src/styles/_forms.scss` – form fields (`uv-field`) and the form panel (`uv-form`).
- `src/styles/_text.scss` – shared title, eyebrow and link arrow mixins; components load them with `@use 'text'`.
- `src/app/layout/` – site header, footer, navigation, and the logo, whose pictures are drawn from `tools/logo-white.svg`.
- `src/app/features/` – one folder per page, with everything only that page uses; `legal/` holds two pages.
- `src/app/features/courses/` – everything about courses: types, `CoursesService`, price and date pipes, e-mail links, the card, the format filter, the catalog and the course page.
- `src/app/features/institutions/training-places/` – cities of past trainings, also shown on the home page.
- `src/app/shared/` – UI pieces that know no subject: page header, icon, link to a new tab, form pieces.
- `src/app/core/` – code without templates used across the site: company details, today's date, page description, e-mail links, `team/` with `TeamService`, and `typography/`, which binds one-letter words and units to their neighbors, so write ordinary spaces in templates and data.
- `*-data.ts` – temporary static content copied from the current website, to be replaced by the backend API.
- `src/testing/` – `render()`, which renders a component in tests with a router, Polish dates and a fixed day, and a check that every picture used in the code exists.
- `public/images/` – optimized WebP photos and logos. Give a replaced photo a new name, because browsers remember the old file. Banner photos in `hero/` need a second file 1200px wide with `-1200` in the name. A photo of a training city needs two files with the same name: 720 x 480 px in `training/` and a square of 96 x 96 px in `training/small/`; then add it as `photo` in `training-places-data.ts`.

A part used by one component lives in the folder of that component. Imports go one way: `core` imports nothing from the other folders, `shared` imports only `core`, and `features/courses` imports no other feature, while other features may use it.

## Search engines

- `SITE_ORIGIN` in `angular.json` is the public address of the site. It turns on the canonical address, the sharing tags and the company data of a page; the preview is built without it and stays hidden.
- `npm run build` ends with `tools/sitemap.mjs`, which writes `sitemap.xml` from the built pages and fails when a page has neither a canonical address nor `noindex`.
- The title in search results comes from `app.routes.ts` and, for a course, from its `searchTitle`; the heading on the page is a separate text.
- `public/.htaccess` holds the redirects from the addresses of the old website, used on Apache hosting only.

## Deployment

The workflow `.github/workflows/website-pages.yml` builds the site with `--base-href /<repository>/` and publishes `dist/ultravein-website/browser/` to GitHub Pages on every push to `main` that touches `apps/website/client/`. The prerendered `nie-znaleziono` page is copied to `404.html`, and the empty `SITE_ORIGIN` puts a `noindex` tag on every page, which keeps this preview out of search engines.

GitHub Pages is available free of charge only for public repositories; a private repository needs a paid GitHub plan or another static host (for example Cloudflare Pages). For a custom domain, replace the build step of the workflow with `npm run build`, which uses the real address and writes `sitemap.xml`, and add a `CNAME` file to `public/`. The empty `SITE_ORIGIN` of the preview would hide the real site from search engines.

## Notes

- Fonts (Inter, Outfit) are self-hosted through `@fontsource-variable` packages, so the site makes no requests to Google Fonts.
- There is no backend yet: course registration links point to the current Google Forms, and the contact and inquiry forms open the visitor's e-mail client with a prefilled message.
