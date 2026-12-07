# ADR-0014: Search foundations (canonical, sitemap dates, share image)

## Context

First step of the search and local-visibility plan. Copy flagged as an OAB risk ("gratuita", "Garantimos",
"Especialista") stays as it is by Felipi's decision. The page title stays as it is; only the meta description
gained the office cities.

The live site also answered on `www.julianarangel.adv.br` with a 200 instead of a redirect, so Google could
see two copies of every page.

## Decision

- `metadataBase` set to `https://julianarangel.adv.br` in the root layout; each page declares its own
  `alternates.canonical`, so `www.` and Vercel preview URLs point back to the main domain. The `www` redirect
  itself is a Vercel domain setting, done outside the code.
- Sitemap `lastModified` uses fixed dates per page, updated by hand when content changes. A build-time date
  marked every page as new on each deploy.
- Meta description ends with "Escritórios em Brasília (DF) e Viçosa do Ceará (CE)", built from `offices`.
- `src/app/opengraph-image.tsx` generates the share image at build time: the official horizontal logo
  (light on burgundy, vector) plus "Direito Previdenciário" and the office cities.
- The image embeds Lato (OFL-1.1, license in `src/assets/Lato-LICENSE.txt`), subset to Latin with GSUB
  dropped: the generator's default font mis-measures accented letters, and Satori cannot parse Lato's GSUB.
  The brand body font (Montserrat) is not available locally; swap it in later if a TTF is added.
