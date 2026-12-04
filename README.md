# Minhaj Model School

Static Astro redesign inspired by AstroWind. Urdu is the default; the homepage, alumni directory and all five existing alumni profiles have paired Urdu and English routes. Profile pages and the directory are usable without JavaScript.

## Review locally

Use Node 24 (see `.nvmrc`):

```sh
npm ci
npm run build
npm test
npm run preview
```

Source lives under `src/`. School copy and alumni records are maintained in `src/data/`, with page styling and local assets under `public/assets/redesign/`. Run `npm run build:pages` to update the checked-in, generated GitHub Pages output at the branch root; there is no need to change the Pages source or set up a backend. Do not edit the generated English and Urdu HTML directly. Production deployment is separate from preview and this branch does not change repository Pages settings.

Existing canonical URLs, alternates, robots.txt, sitemap and custom domain are retained. The root and legacy alumni HTML aliases continue routing to the localized pages, including supported `?alumni=` links.

Hero photograph: [Katerina Holmes / Pexels](https://www.pexels.com/photo/focused-classmates-doing-exercise-in-school-5905558/), [Pexels license](https://www.pexels.com/license/). It is illustrative, not a photograph of the school. [Gulzar](https://gulzarfont.org/) and [Noto Naskh Arabic](https://github.com/google/fonts/tree/main/ofl/notonaskharabic) are distributed under their included SIL Open Font Licenses.
