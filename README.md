# The Quiet Thinker

Anonymous bilingual (Arabic/English) philosophical journal. Astro static site, Pagefind search, Sveltia CMS at `/admin/`, Giscus comments, GitHub Pages hosting. Cost: $0.

## Publish
Open `/admin/login.html`, paste a fine-grained GitHub token (this repo only, Contents read/write) and it opens the CMS signed in. Then choose Articles > New. Fill the English and Arabic tabs (same slug), set Draft off, Save. The site rebuilds in about a minute.
- Edit: open the article in the CMS and save.
- Featured: tick "Featured on home page".
- Fragment: Fragments > New.
- Comments: moderate in the repo's Discussions tab (delete or lock).

## Config
`src/config.ts`: Giscus ids and Web3Forms key (both public identifiers).

## Local
`npm ci && npm run build && npm run preview`; `npm run check` verifies links.
