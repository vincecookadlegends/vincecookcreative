# VinceCookCreative.com

Vince Cook's personal portfolio site, vincecookcreative.com: a rebuild of his old Squarespace site. This is a personal project, separate from Ad Legends. None of the Ad Legends
repo's rules, design system (Brass Hour), PR gates or merge lanes apply here.

## Setup

- Repo: `vincecookadlegends/vincecookcreative` on GitHub. Working copy: `~/Projects/vincecookcreative`,
  outside iCloud. Never move it into Desktop or Documents: iCloud evicts `.git` files.
- Stack: Astro, static output. Each case study will be one content file laid out by one shared
  template.
- Hosting: GitHub Pages, like Lake Huyck (`~/Projects/lake-huyck-resort`). Every push to main publishes the **live, public site**,
  https://www.vincecookcreative.com (Vince's go-ahead, 2026-12-27), so check a change on the dev server before pushing it.
  Build internal links with `link()` from `src/lib/link.ts`, never a bare `/path`.
  The domain is registered at Squarespace and must keep renewing there. Its DNS there points at GitHub; leave the
  mail records (GoDaddy) alone. The old Squarespace site is paid until about 2027-09-27 as a fallback.
- `public/share.jpg` is the picture a shared link shows: the home opener without its menu. Remake it when the opener's words change.
- His title at Ad Legends and the Academy is Chief Creative Officer, never creative director (his correction, 2026-12-31). Titles from
  earlier jobs stay as they were.
- The Ad Legends logo is the foil crest, `src/assets/ad-legends/logo.png`: the crest on its black shape with the textured gold foil edge all the
  way around. It is the only one to use, here or anywhere else (his rule, 2026-12-31), and the Academy's crest carries the same foil. The version
  without the foil is banned: "Never ever use that other one anymore." Never take the foil off, and never use the crown on its own.
- Films stay on Vimeo and are embedded. The one exception is Ad Legends' own campaign films, which live on its YouTube channel: a `film` or `reel` picture
  takes `youtube` instead of `vimeo`, and still loads only on play.
- Styles and scripts are built into each page (`astro.config.mjs`), never separate files: a browser holding an older
  copy of a page would ask for a file the next publish had deleted, and show the page bare (it did, 2026-12-26).

## What the current site has (read Dec 2026)

- Home: a manifesto of "you can't" lines (an ostrich, a sundial, a glass cleaner, a salad) over a
  featured-work grid. Bio line links to AdLegends.ai.
- awards + bio (`/awards`): bio, career timeline, talks, awards by year, portrait.
- 18 case study pages in two groups, "integrated" and "content + film", each headed
  "You can't …" (19 tiles on the home grid). Ziploc and Baygon are ordinary pages at mangled
  slugs (`/https/vimeocom/347349891`, `/https/vimeocom/637609916`), not links out to Vimeo.
- No contact form, blog or store. Contact is the email and phone in the footer.

## The redesign (agreed 2026-12-20)

The plan is in `docs/redesign-plan.md`: read it before building anything. In short:

- Home (opener agreed 2026-12-23, after three rounds on a design canvas): "Do what you can't." on flat yellow
  (`--yellow`, #FFD400), Vince sitting on the words with his chair's shadow, his lead-in and what he does
  (`src/components/Opener.astro`; one composition for desktop, a stacked one for phones). The
  award show logos sign it off on the same yellow. Then, on white, a wall of tiles, each with the client's name big and white over its still, the
  "You can't …" line and its top award. Order is `wallOrder` in `src/lib/work.ts`.
  Ad Legends comes first, as the one full-width tile, above Samsung (his ask, 2026-12-30: "the very first thing that we see"). That tile
  is the Legends' portraits, not the founders' photo (his call, 2026-12-31): `src/components/LegendsTile.astro`, faces matched in size by
  `scripts/legend-tiles.mjs`, names in yellow, agencies under them on a computer, and the crest
  in the middle in place of the big white name (his ask, 2026-12-31). Client names stay in type, not logos (his call). The page ends on that wall: nothing about Off the clock under it (his call, 2026-12-30).
- Type is Poppins everywhere, in sentence case; `.display` (ExtraBold, tight) is the big type. The opener's
  headline alone is Samsung Sharp Sans Bold, thickened, kept as drawn shapes in `src/data/opener.json`. It stays:
  Vince's decision, 2026-12-23, after more than ten years of using this lettering. Keep it as drawn shapes and never
  add the font's files to this repo.
- Line breaks matter to him: no one-word last lines, no lines left hanging on "a", "of" or "the". Headlines and
  short lines go through `head()` in `src/lib/typeset.ts` and are balanced in CSS; story text goes through `inline()`.
  Chapter numbers share a baseline with the first line of their headline.
- A headline and the line that goes with it stay together (his note, 2026-12-26): the line sits right under the headline, on the same left
  edge, a size up from running text (`.pair-up` in `global.css`, `.after` on case pages). Never put it across the page.
  On Off the clock, the "Eleven years" pair is no bigger than a section head (his note, 2026-12-27).
- The five Off the clock pages stand alone and share one menu on top of the yellow band (`src/components/OffMenu.astro`, added by `Base.astro`; his ask,
  2026-12-27). Nothing sits under the lying-down pictures any more. Each opens on a "You can't" headline.
- No drop-downs and no rows of links under a headline (his call, 2026-12-27: too much navigation). The two long pages, Design and Photography, show
  their chapters as picture tiles under the opener instead (`src/components/Tiles.astro`). A new chapter needs a tile; keep the count even.
- Nothing floats (his note, 2026-12-23). Case pages sit on twelve columns: story text starts on column 3, anything
  beside something big starts on column 9, and small type beside big type shares its last baseline. A chapter that
  follows white on white opens with a bold rule.
- The pictures are the biggest thing in a chapter (his note, 2026-12-23): in a `flow`, a sharp wide picture runs the full
  width with the words under it; a tall, square or low-resolution one takes half the page beside the chapter's head.
- Ads always show whole and legible (his note, 2026-12-23): never crop, cover or freeze one mid-pan. Pairs sit side by side; a `hero` that
  is the ad itself carries `whole: true`.
- The next case at the foot of a page shows its picture whole beside the words (2026-12-23), never cropped or under type.
- Words someone really said go in quotation marks (his note, 2026-12-23), as in "McDonald's is back!"; headlines and campaign lines don't.
- A `reel` block is films two by two on a colored band, each picture carrying its `vimeo` id (Abbott's Melonheads).
- Every film on the site must be Public on Vimeo with embedding set to "Anywhere" (all were, 2026-12-23). A new film returns 401 to curl but still plays: check it in a browser.
- A `wall` block is a mosaic of square portraits around one line (AT&T). It only packs if the cells add up to 72; see `src/content.config.ts`.
- Off the clock, Photography and Art are black pages (`night` on `Base.astro`; his call, 2026-12-27, after seeing both): black is for looking
  at pictures. Design and Lake Huyck stay white, for the ink sketches and the rooms. The top bar is black on all five, and so
  is the ground of Lake Huyck's photo wall (his notes, 2026-12-27). Color them with the variables in `global.css`, never a fixed black or white.
- Yellow is rationed: the home opener, and on a case page the one band that answers the can't, the band that opens every other page (`.opening` in `global.css`; his call, 2026-12-26), plus play buttons,
  the progress line and chapter numbers on black. Everything else is black and white so the work brings the color.
  Ad Legends is a case like any other (`src/content/work/ad-legends.md`; his ask, 2026-12-30). Its yellow band answers the can't and runs on under the
  Legends in bronze (his call: it ties to the Ad Legends site), with no gold frames. The Legends and the Academy faculty are `roster` blocks
  (`src/components/Roster.astro`, people in `src/data/legends.ts`), four across on a phone, a short last row centered, with agency and title (or class) under each name, small
  (his note, 2026-12-26). Lee Clow is Academy faculty only, not a Legend (his call, 2026-12-31). `visit` in a case file adds the button that opens the live thing, under the can't and again at the end.
- Headlines on those opening bands run as big as the home page's (his note, 2026-12-26). Each line is a `<span>`; `--em` on the `h1` is the
  width of its longest line in ems (`--em-wide` from 48rem), and the type grows until that line fills the column. Change the words, measure again.
- The seated photo in the opener (`src/assets/vince-cutout.png`) is the current one, supplied by Vince on
  2026-12-23. Cut to the same canvas and feet as before, so
  `src/data/opener.json` and the chair's shadow still fit.
- Pages: `/`, `/work/[slug]`, `/speaking`, `/off-the-clock` (his own work: the lying-down film and mosaic),
  `/off-the-clock/photography`, `/off-the-clock/art`, `/off-the-clock/design`, `/off-the-clock/lake-huyck` (his resort, as a story, called Camp Huyck in the menu, his ask, 2026-12-28; the business stays Lake Huyck Resort; it opens on a mosaic, never one lead photo, his note, 2026-12-27), `/about`, `/404`, plus redirects from every old Squarespace URL and from `/ad-legends` (now `/work/ad-legends/`, still in the menu). The plan for the rest
  of Off the clock is in `docs/off-the-clock-plan.md`.
- Both books on the Photography page turn their pages with `src/components/Book.astro`. The Army one (`Album.astro`) is the album he made for the generals: two pages
  at a time even on a phone, since its pictures cross the fold.
- The three MATI pictures on Speaking (`src/assets/speaking/mati-*.jpg`) are his retouched versions with the audience filled in (his pick, 2026-12-28:
  the empty seats and bottles didn't show how full the room was). Vince and the podium in them come from the original photos, for sharpness. Don't swap the originals back.
- His Namibia diary (`src/components/Diary.astro`) shows two pages at a time on a wide screen, one on a phone. A new page is a
  1400 × 2040 picture in `src/assets/photography/namibia/diary/` plus an entry in its `pages` list, in his own words.
- On the Photography page a story's text runs as wide as its headline, lines balanced (his note, 2026-12-27).
- Case studies are an Astro content collection with a `format` of `campaign` or `piece`; films are
  Vimeo embeds that load only on play.
- Case pages (agreed 2026-12-20) scroll as a
  story: the client's name filling the width with a photo cutting across it, the can't, then chapters,
  then the next case in wall order. A case file can carry `hero`, `turn` (the can't answered on a yellow band),
  `lede`, `results` and a `story` of blocks laid out as film, flow, shout, strip, reel, stagger, wall, bleed, pair or roster
  (see `src/content.config.ts`). Without a story, the page shows its Markdown text and films in the same
  frame. Ziploc is the model; give other cases a story as their pictures turn up.
- Contact is an email link only: no form, no public phone number.
- Keep every case study for now; Vince cuts later. Most copy is about ten years old and needs his
  update before launch.

## Working with Vince

- Recommend one option at a fork, with the reason. Say when an idea is weak.
- Ask before deleting, moving or overwriting files outside this repo.
- Use his real photos and films; never generate a picture of a real campaign, place or person.
- No italic type unless he asks.

## Commands

- `npm run dev`: dev server. `npm run build`: static build into `dist/`.
- After a publish, check only the pages that changed, a few files at a time. Thousands of requests at once got Vince's own connection
  blocked by GitHub for a while (2026-12-26).
- `npm run stills`: fill missing case study stills with a frame from each piece's first Vimeo film.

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
