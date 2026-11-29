# Kurcy Tua | Genetic Engineering & Biotechnology

A scientific portfolio for Kurcy Tua, an M.Sc. student at Shahjalal University of Science and Technology. It includes a homepage, eight topic pages, and two statically generated research detail pages.

## Run locally

Install Node.js 22.12 or newer and use npm from the repository root.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000). For a production preview, run `npm run build` followed by `npm start`.

Copy [the environment template](.env.example) to `.env.local` when you need to change the defaults. The development and production build scripts prepare the local dotLottie runtime automatically.

## Environment variables

| Variable                                                   | Purpose                                                                                                                                  |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                                                 | Production origin, such as `https://portfolio.example`. Enables canonical URLs and sitemap entries. Leave blank during private previews. |
| `SHOW_PHONE`, `PUBLIC_PHONE_NUMBER`                        | Set the toggle to `true` and provide a phone number in international E.164 format to display it.                                         |
| `SHOW_NATIONALITY`, `PUBLIC_NATIONALITY`                   | Set the toggle to `true` and provide the nationality to display it.                                                                      |
| `SHOW_AVAILABILITY`                                        | Set to `false` to hide career availability messages. Defaults to `true`.                                                                 |
| `SHOW_CV_DOWNLOAD`, `PUBLIC_CV_PATH`                       | Set the toggle to `true` and use an existing path like `/documents/resume/kurcy-tua-cv.pdf`.                                             |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Server-only Resend credentials, a verified sender address, and the receiving inbox.                                                      |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`       | Optional Upstash Redis credentials for a rate limit shared by deployment instances. Use both values together.                            |

## Structure and editing

| Path                  | Purpose                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------- |
| `src/app/(portfolio)` | App Router pages, navigation shell, loading state, and nested research routes                 |
| `src/app/api/contact` | Contact submission endpoint                                                                   |
| `src/data`            | Typed profile, qualifications, skills, interests, navigation, research, and poster references |
| `src/features`        | Research browser, contact workflow, and portfolio sections                                    |
| `src/components`      | Navigation, shared UI, artwork, and motion settings                                           |
| `src/config`          | Site settings and shared animation values                                                     |
| `public`              | Reviewed public assets and decorative illustrations                                           |
| `tests`               | Vitest and Playwright suites                                                                  |

- **Profile and photo.** Edit `src/data/profile.ts`. Use an approved image in `public/images` and set the optional `photograph` field. The default artwork is a DNA illustration.
- **Research and posters.** Add a unique slug, title, academic context, and source-supported overview in `src/data/research.ts`. Optional poster files, abstracts, and methodology appear when supplied. Link posters to the related project slug.
- **Credentials.** Update `src/data/academics.ts` and attach any approved certificate image through the optional `image` field. The conference entry uses its event name while the résumé’s “Precipitation” wording awaits confirmation.
- **Downloadable CV.** Review a separate public PDF, place it in `public/documents/resume`, and set the CV environment variables. The source DOCX belongs outside `public`.
- **Theme.** Edit the CSS variables under `:root` and `:root.light` in `src/app/globals.css`. Manrope, Inter, and IBM Plex Mono load locally via `next/font`. Their OFL notices are alongside the fonts.

## UI and animation

| Dependency                 | Responsibility                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| Tailwind CSS and shadcn/ui | Design tokens, layout utilities, buttons, fields, dialogs, and the mobile navigation sheet |
| HeroUI and Mantine         | Research cards and theme chips, plus the project-type filter                               |
| DaisyUI                    | Prefixed timeline and badges                                                               |
| Magic UI and Aceternity UI | Hero border beam and emerald spotlight                                                     |
| Lucide                     | Scientific and navigation icons                                                            |
| next-themes                | Persistent light and dark modes                                                            |
| React Hook Form and Zod    | Client and server form validation                                                          |

The motion system combines Motion, GSAP and ScrollTrigger, Lenis, AOS, AutoAnimate, React Bits, Motion Primitives, and dotLottie. See [the animation guide](docs/animation-system.md) for ownership, settings, and adding Lottie assets.

## Checks

```sh
npm run lint
npm run typecheck
npm run test
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run format` applies Prettier. `npm run format:check` checks formatting. Playwright starts a local production server on port 3100. To use an existing Chromium installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path. The browser tests assume the default email-draft and hidden-CV settings. Unit tests stub the email provider to exercise direct-delivery responses.

ESLint 9 matches the peer dependency declared by `eslint-config-next` 16.4.6.

## Deploy to Vercel

1. Push the application source to the production branch connected to Vercel. Import the GitHub repository if it is new to Vercel. In **Settings → Build and Deployment**, use the repository root and Node.js 22 or newer. The checked-in `vercel.json` selects Next.js, installs the lockfile with `npm ci --include=dev`, and uses `npm run build` to prepare the animation runtime. Clear any stale Output Directory override. Deploy the commit that contains the application sources and `vercel.json`. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build)
2. Set the environment variables in Vercel project settings. Add a production URL to `SITE_URL` when the domain is ready. For a custom domain, add it under **Settings → Domains**, apply the DNS records Vercel gives you, and redeploy with the final origin. [Vercel domain documentation](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
3. For direct contact delivery, verify a sending domain in Resend. Set the API key, a sender on that domain, and the destination inbox. The API validates origin, content type, payload size, fields, and the honeypot. It reports a successful send after Resend returns a message ID. [Resend domain documentation](https://resend.com/docs/dashboard/domains/introduction)
4. Configure Upstash if the rate limit must be shared across Vercel instances. The in-memory fallback applies per running process. With no email provider configured, the form prepares a draft for the visitor’s email app.

The project is prepared for local and Vercel builds. Publishing requires an explicit decision about the public URL, displayed personal details, and downloadable documents.
