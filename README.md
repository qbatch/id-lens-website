# Passport Photo Fit landing site

Marketing site for **Passport Photo Fit: ID & Visa** — home, privacy policy, terms, and support.

## Develop

```bash
yarn install
yarn dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
yarn build
yarn preview
```

Static output is written to `dist/`.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Product landing page |
| `/privacy` | Privacy policy (aligned with in-app text) |
| `/terms` | Terms of use (aligned with in-app user agreement) |
| `/support` | FAQ and resources |
| `/photo/` | Every document's photo size, by category (English) |
| `/photo/<document>/` | One document: size, pixels, background, head height, file limits, source |
| `/<lang>/` | Landing page in ja, ko, de, fr, it, es, zh |
| `/<lang>/photo/…` | The directory and document pages in that language |

Update copy in `src/data/site.ts` and page components as the app ships.

## SEO

- Canonical URLs, Open Graph, and Twitter cards via `src/layouts/BaseLayout.astro`
- JSON-LD on all pages (`src/data/seo.ts`): `WebSite` + `SoftwareApplication` on home, `WebPage` + breadcrumbs on legal pages, `FAQPage` on support
- Auto-generated sitemap (`src/pages/sitemap.xml.ts`) and dynamic `robots.txt`
- Social preview image at `public/og.svg` — replace with a 1200×630 PNG/JPG for best results on all networks
- Set production URL in `astro.config.mjs` (`site`) and `src/data/seo.ts` (`siteUrl`) together

## Photo size pages

The document pages are generated from the app's catalog, so the site never states a rule the app
does not:

- `src/data/spec_catalog.json` is a copy of `IDLens/IDLens/Resources/spec_catalog.json` in
  `qbatch/id-lens-ios`. Copy it again when the app's catalog changes.
- `src/data/app_strings.json` holds a few labels exported from the app's `Localizable.xcstrings`.
- `src/data/i18n.ts` has the page text for each language; `src/data/specs.ts` builds the pages,
  URLs, App Store links and `hreflang` alternates.
- Documents whose authority only takes photos from approved providers (`restricted` in `specs.ts`)
  get a notice instead of the "make it on your iPhone" steps.

To add a language: add it to `langs` and `strings` in `i18n.ts`, export its labels into
`app_strings.json`, and check the catalog has names and tips for it.

## Search engines and AI assistants

- `robots.txt` allows everything and names the assistants' crawlers explicitly.
- `sitemap.xml` lists every page in every language with `hreflang` alternates.
- `llms.txt` is a plain-text summary of the app and the document pages.
- IndexNow: the key is in `src/data/indexnow.ts` and served from `public/<key>.txt`. After a deploy,
  submit the sitemap's URLs to `https://api.indexnow.org/indexnow` (Bing, Yandex, Naver and others).
  Google does not use IndexNow: submit the sitemap in Search Console.
