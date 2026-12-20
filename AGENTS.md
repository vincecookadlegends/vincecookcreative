# VinceCookCreative.com

Vince Cook's personal portfolio site: a rebuild of vincecookcreative.com, which is on
Squarespace today. This is a personal project, separate from Ad Legends. None of the Ad Legends
repo's rules, design system (Brass Hour), PR gates or merge lanes apply here.

## Setup

- Repo: `vincecookadlegends/vincecookcreative` on GitHub. Working copy: `~/Projects/vincecookcreative`,
  outside iCloud. Never move it into Desktop or Documents: iCloud evicts `.git` files.
- Stack: Astro, static output. Each case study will be one content file laid out by one shared
  template.
- Hosting: GitHub Pages, like Lake Huyck (`~/Projects/lake-huyck-resort`). Not deployed yet.
  The Squarespace site stays live until the new site is ready; then the domain moves over.
- Films stay on Vimeo and are embedded.

## What the current site has (read Dec 2026)

- Home: a manifesto of "you can't" lines (an ostrich, a sundial, a glass cleaner, a salad) over a
  featured-work grid. Bio line links to AdLegends.ai.
- awards + bio (`/awards`): bio, career timeline, talks, awards by year, portrait.
- About 20 case studies in two groups, "integrated" and "content + film", each headed
  "You can't …". Two nav entries go straight to Vimeo.
- No contact form, blog or store. Contact is the email and phone in the footer.

## Working with Vince

- Recommend one option at a fork, with the reason. Say when an idea is weak.
- Ask before deleting, moving or overwriting files outside this repo.
- Use his real photos and films; never generate a picture of a real campaign, place or person.
- No italic type unless he asks.

## Commands

- `npm run dev`: dev server. `npm run build`: static build into `dist/`.

## Astro notes

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
