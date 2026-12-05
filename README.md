# Pedda Govinda Palli

An English and Telugu village website built with Astro, TypeScript and Tailwind CSS. The [product brief](reference%20docs/Pedda_Govinda_Palli_Website_Specification.docx) and [architecture guide](reference%20docs/Pedda_Govinda_Palli_Technical_Architecture_and_Development_Guide.docx) are in `reference docs/`.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open [http://localhost:4321/](http://localhost:4321/). English is the default. The language switch links to the equivalent page, or to its section when a translation is pending.

```sh
npm run check
npm run build
npm run preview
```

## Deployment

The static output is in `dist/`. The [Pages workflow](.github/workflows/pages.yml) checks pull requests and builds and deploys `main`. It also rebuilds daily shortly after midnight in India to refresh scheduled publication and notice expiry. The schedule depends on GitHub Actions delivery.

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** when ready to publish. The site is served at `https://peddagovindapalli.com/`, set under **Settings → Pages → Custom domain**. The old `kmaps-intelligence.github.io/peddagovindapalli/` address redirects there. `astro.config.mjs` defaults to this domain. Only set the repository variables `SITE_URL` and `BASE_PATH` to build for a different address. See [Astro’s deployment guide](https://docs.astro.build/en/guides/deploy/github/).

## Before public launch

- When approved village photography is available, update the section covers and add it to the gallery. The gallery labels the illustrations and displays them separately from village photos.
- Add source-checked village records, exact map coordinates, consented photographs and approved public contacts. Have village editors review the Telugu copy.
- Configure `PUBLIC_CONTRIBUTION_URL` as a repository variable for an approved hosted submission form. The static site leaves submissions closed until that URL is set.
- Review the live Pages URL and check internal navigation, form routing and published content.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the publishing workflow.

### Illustration provenance

The homepage uses a [user-supplied photo](src/assets/homepage-temple-photo.webp), with a [homepage social preview](public/homepage-social.jpg) made from the same photo. The hero links to the supplied source. The built-in OpenAI image generation tool produced the fictional scenes listed below, which carry visible illustration captions.

- [Countryside illustration](src/assets/countryside-illustration.webp), also used for the [default social preview](public/social-preview.jpg). Prompt: “Use case: illustration-story. Wide landscape cover art for a community website about a village in Andhra Pradesh. A fictional South Indian countryside in a sophisticated hand-painted gouache editorial illustration with fine paper grain. A winding earthen lane beside rice paddies, small terracotta-roof homes and tall palms under a gentle warm sky. Lush deep greens and warm gold. Landscape fills a wide frame, with the most distinct visual detail toward the right and calmer darker vegetation on the left for white web typography added later. Contemporary illustrated travel-journal cover, layered, naturalistic forms, never photorealistic. No identifiable real location, no landmarks, no words, no letters, no watermark.”
- [Village lane illustration](src/assets/village-lane-illustration.webp). Prompt: “Use case: illustration-story. Editorial landscape illustration for a village heritage website, in sophisticated softly textured hand-painted gouache / illustrated travel journal. Seen from the shade of palms, a gently curving rural Andhra-inspired path winds past low cream plaster homes with terracotta roof tiles, green paddies glisten beyond them in hazy late-afternoon light. An intimate eye-level view, compose for a horizontal 4:3 crop. Olive and forest green, wheat, burnt clay and ivory. Fictional setting, visibly painted rather than photographic. No people, no recognizable landmark, no words or watermark.”

For the MVP, the built-in tool also produced these section illustrations.

- [Heritage illustration](src/assets/heritage-illustration.webp). Prompt used: “Use case: illustration-story. Wide 4:3 editorial website illustration in textured gouache for a village heritage page. An imaginary South Indian architectural detail, gracefully carved stone pillars and terracotta steps at the edge of a shaded courtyard, with sunlight across the flagstones and a mature tree. Avoid recognizable places of worship, deities, symbols, readable writing and people. Warm limestone, forest green, clay and old gold, layered travel-journal style, clearly hand painted. No text, watermark or border.”
- [Culture illustration](src/assets/culture-illustration.webp). Prompt used: “Use case: illustration-story. Wide 4:3 editorial gouache illustration for a village culture page. A welcoming South Indian courtyard with a brightly patterned rangoli chalk design, a few terracotta oil lamps and strings of marigolds at the doorway, viewed from an oblique low angle. Fictional setting without people. Warm ochre, muted terracotta and leafy deep green, finely textured travel-journal illustration. No text, watermark, border or depiction of a specific named event.”
- [People illustration](src/assets/people-illustration.webp). Prompt used: “Use case: illustration-story. Wide 4:3 hand-painted editorial gouache illustration for a community stories and village memories website. Two or three generic figures seen from behind and at a distance gather at a shaded rural courtyard under a large tree. Show an open village lane beyond and the gestures of a conversation, with no visible identifiable faces. Fictional South Indian setting, warm amber light with deep leafy greens and terracotta tones, textured contemporary travel-journal illustration. No text or watermark.”
- [Leadership illustration](src/assets/leadership-illustration.webp). Prompt used: “Use case: illustration-story. Wide 4:3 hand-painted editorial gouache illustration for a village civic information page. A still life of an open blank village meeting notebook, a pencil and a glass of water on a simple wooden table near an open verandah overlooking trees. Fictional setting, natural afternoon shadows, warm ivory paper, muted clay and deep greens, finely textured travel-journal aesthetic. No people, official seals, political imagery, lettering or watermarks.”
