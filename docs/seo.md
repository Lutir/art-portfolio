# Search discoverability

## Manual setup after deployment

1. Add and verify `https://art.rituljain.com` in [Google Search Console](https://search.google.com/search-console).
2. Submit `https://art.rituljain.com/sitemap.xml` under **Sitemaps**.
3. Use **URL Inspection** for the homepage, `/gallery`, and important artwork pages (for example `/gallery/mount-rainier` and `/gallery/gasworks-park`). Check the live page and Google's selected canonical.
4. Monitor impressions, clicks, queries, and indexed pages. In **Performance**, switch the search type to **Image** to monitor image-search traffic.
5. After meaningful artwork or content changes, inspect the affected URL and request indexing when appropriate. Indexing and rankings are not guaranteed.

Optionally verify the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/) and submit the same sitemap.

## Maintaining artwork SEO

`data/artworks.ts` supports optional `seoTitle`, `seoDescription`, `subject`, `location`, and `keywords`. The SEO title excludes the artist suffix: the metadata helper adds ` — Ritul Jain` once. The default title pairs the painting name with its medium. Give each new work a concise, specific `seoDescription`. Otherwise the page uses the full artist note. Describe what is visible in `alt` and use only verified subjects and locations.

Visible titles and descriptions remain independent of SEO overrides. Every artwork retains its own Open Graph/Twitter image, descriptive alt text, dimensions, crawlable detail route, and navigation links. Keep public image filenames stable.

`data/schema.ts` provides global Person schema, homepage WebSite markup and each artwork’s VisualArtwork and Home → Work → artwork BreadcrumbList. Only existing public profile links are used. Schema includes no price, ownership, physical dimensions, or other unsupported claims. Creation months do not establish an exact creation day, so `dateCreated` is omitted.

The sitemap lists the homepage, gallery, About page and each painting. Each artwork page points to its original image using the [image sitemap extension](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps). The About page lists the portrait. Keep these URLs crawlable. Add `lastModified` only if reliable page edit dates become available.

Validate structured data with the [Schema.org validator](https://validator.schema.org/) and supported search features with [Google's Rich Results Test](https://search.google.com/test/rich-results). VisualArtwork describes the work using [Schema.org](https://schema.org/VisualArtwork); it does not promise a Google rich-result feature.

## Verification

Run `npm run typecheck`, `npm run lint`, and `npm run build`. Inspect rendered HTML for `/`, `/gallery`, `/about`, and artwork pages: production canonical, distinct title/description, correct social image, parseable JSON-LD, article/h1, and ordinary navigation anchors. Check `/robots.txt`, `/sitemap.xml`, and the original image URLs.

Check that the gallery links to each artwork with JavaScript disabled. Confirm each sitemap image resolves and matches the page’s social preview. Check the homepage for a single featured painting request and a matching caption after hydration.
