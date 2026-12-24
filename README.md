# Anthony Dombrowski’s portfolio

[akdombrowski.com](https://akdombrowski.com) introduces Anthony’s approach to product management and
developer experience. The [video library](https://akdombrowski.com/videos) lets visitors search by
topic, filter by category, and watch tutorials, explainers, and live streams about identity and
APIs.

The site uses the Next.js 16 App Router, React 19, TypeScript 6, Material UI 9, and CSS Modules.

## Run locally

Use Node.js 26 LTS and pnpm 10.34.10. If you use nvm, run `nvm install` in the project root to
install and activate the version in [.nvmrc](.nvmrc).

```bash
pnpm install --frozen-lockfile
```

Auth.js checks for a session even on public pages. If `AUTH_SECRET` is unset, run this command once
to generate a local secret with OpenSSL. Git ignores `.env.local`.

```bash
echo "AUTH_SECRET=$(openssl rand -base64 32)" >> .env.local
```

Run `pnpm dev`, then open the [homepage](http://127.0.0.1:3000) or the
[video library](http://127.0.0.1:3000/videos). Both work without Google or Calendly credentials.

If you use the [blog crawler](src/actions/crawl/crawlBlog.ts), run
`pnpm exec puppeteer browsers install chrome` to install the Chrome version Puppeteer expects.

## Update the portfolio

- **Homepage** — Edit the introduction, product principles, featured video, and selected videos in
  [LandingPage.tsx](src/components/home/LandingPage.tsx). The homepage selection is independent of
  the full library.
- **Video library** — Add an entry to `VIDEOS_TITLE_URL` or `KAPTCHA_ME_VIDEOS` in
  [VideoURLs.ts](src/components/videos/VideoURLs.ts). Give it a `title`, a YouTube embed `url`
  (`https://www.youtube.com/embed/VIDEO_ID`), and a `tag` array.
  [VideoLibrary.tsx](src/components/videos/VideoLibrary.tsx) uses the tags to assign categories and
  match searches. For example, `live` puts a video under **Live streams**.
- **Navigation and styling** — Edit [AppAppBar.tsx](src/components/appbar/AppAppBar.tsx) for the
  desktop and mobile menus. The shared Material UI theme lives in [theme.ts](src/styles/theme.ts).
  The homepage and library each have a `.module.css` file beside the component.

## Optional sign-in providers

To work on the integrations in [src/auth.ts](src/auth.ts), add the relevant OAuth credentials to
`.env.local` and restart the development server.

- Google for YouTube statistics uses `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`.
- Calendly for scheduling uses `AUTH_CALENDLY_ID` and `AUTH_CALENDLY_SECRET`.

Check [`/api/auth/providers`](http://127.0.0.1:3000/api/auth/providers) for the callback URL to
register with each provider.

## Check and build

- `pnpm lint` runs the Next.js and TypeScript ESLint rules.
- `pnpm tsc` checks TypeScript without emitting files.
- `pnpm build` creates a production build.
- `pnpm start` serves the last successful build locally.

## kaptcha-me project

The [case study](http://127.0.0.1:3000/projects/kaptcha-me) embeds the standalone racing
demo from the [kaptcha-me project](https://github.com/akdombrowski/kaptcha-me). Deploy its
`/demo` route first. Vercel production uses `https://kaptcha-me.vercel.app/demo`.
Local and preview builds use the bundled copy, which also takes over if the hosted
demo fails to signal readiness within four seconds. Keep `public/kaptcha-demo` in sync
by copying that directory from the app when the demo changes.

To test both dev servers, run kaptcha-me on port 3001 and set
`KAPTCHA_ME_ORIGIN=http://127.0.0.1:3001` in the portfolio's `.env.local`.
To use the proposed subdomain, add `kaptcha-me.akdombrowski.com` to the kaptcha-me
Vercel project, apply its DNS instructions, then set `KAPTCHA_ME_ORIGIN` to
`https://kaptcha-me.akdombrowski.com` and rebuild the portfolio. This switches both
the iframe and the full app link.
