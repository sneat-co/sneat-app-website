# sneat.app website

The marketing site for [sneat.app](https://sneat.app), in English and Russian: the homepage, pricing, module pages, install guides, privacy and terms. Astro, static output, plain CSS.

The app itself is a separate deployment on the same domain. Cloudflare sends app addresses such as `/login` and `/spaces` to it, and everything else here.

## Commands

```sh
pnpm install
pnpm dev      # local preview
pnpm build    # type check and build into dist/
pnpm test     # routing, installers and copy
pnpm seo      # descriptions, canonicals and sitemap of the built pages
pnpm og       # redraw the share cards in public/og/, then commit them
```

CI builds and tests every pull request. A push to `main` also deploys, then checks the live site. Changes that only touch Markdown notes, like this file, skip both; Markdown under `src/` is a page and does not.

## Where things are

- `src/i18n/copy/`: every word a visitor reads, one file per language.
- `src/data/`: modules and their status, prices.
- `src/styles/tokens.css`: colour and type.
- `src/assets/`: pictures. Read `PHOTO_CREDITS.md` before adding a photo.
- `public/_redirects`: short and old addresses.

## Rules that are easy to break

- **Status is a fact.** `live` means someone can sign in to sneat.app today and use it.
- **Never invent proof.** No made-up numbers, reviews or customers.
- **Sell the moment, not the feature.** If a line would fit on any competitor's feature list, rewrite it.
- **Change both languages together.**
- **Pages live under `/en/` and `/ru/`.** An unprefixed address may belong to the app. One that starts like an app address, as `/chatgpt` does with `/chat`, needs its own route in `wrangler.jsonc`.
- **Check redirects on Cloudflare, not only locally.** `wrangler dev` tries wildcard rules in file order; Cloudflare does not. After changing `public/_redirects`, run `pnpm build`, then `pnpm exec wrangler versions upload`, and point `node scripts/post-deploy-smoke.mjs <preview address> --website-only` at the preview it prints. Visitors never see a preview.
