# Updating village content

Put approved content in `src/content/records/` as Markdown. Create one file per language and use the same `page` and `slug` in each translation. The `section` keys are listed in `src/data/site.ts`. The example file is a draft.

```yaml
slug: short-descriptive-slug
language: en
page: about
section: history
title: Title for readers
summary: One sentence for listings and search.
status: draft
# Set status to published after an editor verifies sources and permissions.
# verifiedOn: YYYY-MM-DD
# source: Public-facing attribution
```

Write the body beneath the frontmatter. Keep private notes, submissions, personal identifiers and original media waiting for consent outside this repository. A draft is excluded from the site build and is still readable by anyone with repository access.

Published records require a verification date and a public-facing source. Set `sourceUrl` when there is a public HTTPS link. For a gallery image, include `photo.image` as a relative path, `photo.alt`, `photo.credit` and `photo.approved: true` after obtaining permission. Use `photo.takenOn` for the capture date when known. The gallery sorts dated photographs newest first. Record contacts in the bilingual `publicContact` object only after approval and set `contactApproved: true`. Use exact, checked `coordinates.latitude` and `coordinates.longitude` with an HTTPS `mapUrl` for pins. Places also require a readable `location`.

Set `publishedAt` and `expiresOn` on current announcements. Expiry is inclusive in Indian Standard Time. The next build moves expired notices into the archive. Use `status: archived` for a manual archive entry. Use `announcements/official` only after confirming the issuing source. Calendar records require `eventDate`. Keep known former leaders in the leadership `former` section and include confirmed tenure dates where available. When a published elected representative’s `termEnd` passes, the next build lists that entry under Former village leaders.

For a community YouTube video, add `video.youtubeId` and a relative `video.thumbnail` path. Credit the uploader in `source` and link to the original channel or video in `sourceUrl`. The page loads the player when a visitor selects Play video.

Open a pull request for editorial review and run `npm run check` and `npm run build`. Check both language routes in the preview. Keep hosted submissions private and have a village editor review factual claims and permissions before publishing them.
