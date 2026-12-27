# vincecookcreative.com redesign: direction and plan

Status: direction agreed with Vince on 2026-12-20 ("The Can't List"). Page building can start.
Items still open are listed at the bottom.

## Decisions so far (2026-12-20)

- Direction: "The Can't List" (below).
- Case studies: all of them stay for now (19 on the current home grid). Vince will cut after he
  has been through them. Adding or removing one is one content file.
- Split: kept, renamed. Vince's real distinction is a full campaign case study versus a single
  execution, so the two groups are "Campaigns" and "Single pieces" instead of "integrated" /
  "content + film". ("Films" was the first idea, but the Sundial, Fresh Salads and Army pieces are
  billboards.) Both run on the home page, campaigns first, under small headings. No dropdown menus.
  (Claude's recommendation; Vince was unsure, so change it if it reads wrong once built.)
- Contact: email link only. No form, no public phone number.
- Audience: all of it. Clients for creative direction, event bookers, press, board recruiters,
  and a record of the career.
- New pages: Speaking, and an Ad Legends page that tells that story in Vince's own words.
- Content is about ten years old. Bio, timeline and talks need new copy from Vince covering
  recent years.
- Source media: clean stills and films (no text or logos) exist on Vince's laptop but are
  scattered after the spring 2026 desktop clean-up incident. Films are on a Vimeo account Vince
  controls, so Vimeo frames are the fallback stills for any piece that has a film. Out-of-home
  pieces (Sundial, Fresh Salads, Times Square, Army) need real photos from the laptop.

## What the current site gets right

- The "You can't …" lines. It is a real idea, it is Vince's own (he wrote "Do What You Can't" for
  Samsung), and every case study already has one. Nobody else's portfolio has this.
- The work. The ostrich (7 Lions), the Sundial (Clio Hall of Fame), UnitedHealthcare (Gold Lion),
  the Windex film. Famous pieces that need no dressing up.
- The voice. First person and a bit wry: "Maybe I'm a poor listener", "I did the math", the
  Melinda Gates babysitter line. That is the part a reader remembers.
- Results are already written down in places (UHC: 97% of category earned engagement on 25% of
  the spend; Ziploc x BEAMS sold out in 10 minutes; Sundial led to a national OOH campaign).

## What it gets wrong

1. The best idea is trapped in pixels. Every "You can't" headline on the home grid is baked into
   the thumbnail JPG with brand logos and award logos. It is small, placed differently on every
   tile, unreadable on a phone, and invisible to search and screen readers. Alt text is file
   names ("Screen Shot 2023-02-09 at 9.22.38 AM.png").
2. The lines don't match. Grid says "You can't heal a hated company with comedy"; the page says
   "You can't heal health insurance with comedy". Windex is "over glass cleaner" on one, "for a
   glass cleaner" on the other. Each line needs one source.
3. The stories can't be read. Case study body text is 8px at 42% black.
4. The home banner reads as a trophy case: gold glow, laurels, a row of award logos, and "Do what
   you can't" signed as a quote by Vince. The manifesto paragraph under it is far stronger.
5. The bio page is a wall: a long bio, a product pitch for Ad Legends ("starting at $99 a month"),
   and every award since 1995 in one run. Typos throughout ("prefect blend", "BRTISH ARROW",
   "Equador", "CICLOPE FREST", "pitri dish"); DAVY'S and EPICA are listed twice.
6. Case studies have no year, agency or role. The first thing a reader wants to know is "when,
   where, and what did he do".
7. Messy URLs: Ziploc and Baygon live at `/https/vimeocom/347349891` and `/https/vimeocom/637609916`
   (Squarespace turned a pasted Vimeo link into a page address), `/united-healtcare-our-song` has
   a typo, `/the-woodhouse` is the Art Institute, `/the-country-annex` is Sprint Times Square.
8. Heavy pages: the Samsung page loads 7 Vimeo players at once.
9. The Rebel + Abbott page thanked "a large global tech company" as the client. Fixed: it names
   Abbott.

> Update 2026-12-20: after seven rounds of mockups Vince chose a new home page: a gold foil panel
> (stacked "DO WHAT YOU CAN'T.", the lead-in paragraph, the seated portrait), award show logos, and a
> wall of tiles with client names in big caps. It replaces the list below on the home page; the
> "You can't …" lines live on as each tile's line and each case page's headline. See AGENTS.md.

## Direction: "The Can't List"

The home page is the list. Each case study is one line set large in type:

    You can't make an ostrich fly.
    You can't make a sundial out of a billboard.
    You can't make a grown man cry over a glass cleaner.
    You can't grow a salad on an ad.
    …

Each line links to its case study. On hover or focus the line shows that piece's still (or a short
silent loop) behind or beside it; on a phone each line gets a small still under it. The page opens
with the "I've been told you can't…" paragraph and closes with "Do what you can't." as the sign-off,
not the headline. Campaigns run first, single pieces second, each under a small heading.

Why this one:
- It turns the site's best idea into the navigation itself, instead of captions on thumbnails.
- It is fast to scan; a grid of logos is not.
- It looks like nobody else. Most agency portfolios are the same logo grid; this is a page of
  writing, which is what a creative director sells.
- It is cheap to keep up: adding a case study is one content file; the list updates itself.

Risk (a hunch, to test with the first build): a page of type may feel thin at first glance
compared with big images. The hover stills and one large still for the top piece are the hedge.
With all 19 lines in, the list is long; that is a reason to cut later, not to change the idea.

Look: typography-led, a lot of white space, black type on an off-white ground, one typeface family
in two or three sizes. The work's own pictures and films bring the color. No italics.

Awards stay front and center (Vince, 2026-12-20: they are his credibility, and people should see
that these are award-winning projects at a glance, even if they never read the list). They are set
as type, not as logos or gold:
- A band of four headline figures right under the opening line (350+ awards from 20 shows; 20
  Cannes Lions, 7 Gold; Clio Hall of Fame; D&AD Yellow Pencil), linking to the full record.
- Every line on the list carries its top award, marked with a small one-color laurel.
- Every case study lists its awards right under the headline.
- About ends with the full record by show, cleaned up from the old awards page.
The first award in a case study's `awards` list is the one shown on the home list.

## Pages

| Path | Page |
| --- | --- |
| `/` | The Can't List: opening line, campaigns, single pieces, sign-off, footer with email |
| `/work/[slug]` | One case study, one shared template, from one content file each |
| `/speaking` | Talks and keynotes, topics, teaching, and how to book (email) |
| `/ad-legends` | The Ad Legends story in Vince's words: what he built, his role, Ad Legends Academy |
| `/about` | Short bio, career timeline, boards and advisory, award headlines, full award record |
| `/404` | "You can't find this page." with a link back to the list |

Nav: Work (home), Speaking, Ad Legends, About. Email in the footer of every page.

Every old Squarespace URL (including `/awards` and the mangled Vimeo slugs) redirects to its new
page, so links in old press, LinkedIn and decks keep working when the domain moves. GitHub Pages
can't do server redirects, so these are Astro `redirects` (static meta-refresh pages).

### Speaking

For event bookers. Leads with two or three talks as titled topics (what the audience walks away
with), then the record:
- Talks and keynotes, newest first: event, place, year, talk title, and a film or photo where one
  exists. Known so far: Imagine AI Live (co-founder and speaker), a keynote in the Maldives,
  Cannes Lions keynote listed as Ecuador on the current site, SCJ Young Marketers, 15 Second
  Conference Istanbul, Creighton University, the Las Vegas print convention, the Pentagon briefing
  on Army marketing.
- Teaching: Indiana University, University of Texas portfolio reviews, University of Alabama,
  Loyola, Chicago Portfolio School, with the lessons he teaches written up as short entries.
- Booking: email link.

### Boards

Recommendation: board positioning lives on `/about` as its own "Boards and advisory" section, not
on `/speaking`. Board recruiters read the career and leadership record, which is on About; the
speaking page is written for event bookers. A one-page board bio (PDF) can follow later.

### Ad Legends

Vince controls this story here, apart from the company site. One page: why he co-founded it, what
he built (creative direction of the product, the Legends), Ad Legends Academy, and a link out.
Written by Vince; no product pricing or sales copy.

## Case study content model

One Markdown file per case study in an Astro content collection (`src/content/work/<slug>.md`),
media in `src/assets/work/<slug>/`.

| Field | Type | Use |
| --- | --- | --- |
| `cant` | string, required | The "You can't …" line. The one source for the list, the page headline and the page title. |
| `format` | `campaign` or `piece`, required | Which run on the home list, and which page layout |
| `client` | string | Brand name, plain text (no logo image) |
| `project` | string | Project name, e.g. "Sundial" |
| `year` | number | Year it ran |
| `agency` | string | Leo Burnett, Energy BBDO, … |
| `role` | string | e.g. "Creative director, writer" |
| `order` | number | Position in its run on the list |
| `summary` | string | One sentence for search and link previews |
| `hero` | film or image | The first thing on the page: `{ vimeo: id, poster }` or `{ image, alt }` |
| `still` | image + alt | The picture behind the line on the home list |
| `results` | list of `{ figure, label }` | e.g. `{ figure: "97%", label: "of category earned engagement on 25% of the spend" }` |
| `awards` | list of strings | e.g. "Clio Hall of Fame", "Cannes Lions: 3 Gold" |
| `credits` | list of `{ name, role }`, optional | Collaborators he wants named (e.g. Chris Huff on the Sundial) |
| `legacyPath` | string | Old Squarespace path, used to build the redirect |
| `draft` | boolean | Hidden from the list while it is being rewritten or reviewed |
| body | Markdown | The story in his voice, with films and images placed inline |

Films are listed in the frontmatter (`films: [{ vimeo, title, caption }]`), the first one leading
the page, rather than placed inside the body: plain Markdown stays easy to edit. Galleries of stills
come later. Every image has real alt text.

Stills: `src/assets/work/<slug>/still.jpg`. `npm run stills` fills any gap with a frame from the
piece's first Vimeo film; a real photo dropped in by hand always wins.

Layouts:
- `campaign`: line as headline, hero film, client / year / agency / role, the story, results as
  large figures, more films and stills, awards, then "Next: You can't …".
- `piece`: line as headline, the film or photo large, client / year / agency / role, a short note,
  awards, "Next: You can't …". No results block required.

Films:
- Stay on Vimeo (Vince's account). Each film shows as a poster with a play button; the Vimeo
  player loads only when someone presses play (`player.vimeo.com/video/<id>?dnt=1`). Pages stay
  light and no Vimeo tracking runs until a film is played.
- Poster: the case study's still for the lead film; otherwise the Vimeo thumbnail, read at build
  time from Vimeo's oEmbed API.
- Most of the films are set in Vimeo to embed only on vincecookcreative.com. They will not play on
  localhost or on a GitHub Pages test address until that address is added to each film's allowed
  domains in Vimeo (or the domain moves). Posters and stills still work.
- No autoplaying films with sound. Short silent loops for the home list only if he has them.

## Other content collections

- `talks`: event, place, year, title, kind (keynote, panel, teaching, guest lecture), optional
  film (Vimeo id) or photo, optional summary of the lesson. Feeds `/speaking`.
- `timeline`: company, title, years, a short paragraph. Feeds `/about`.
- Awards: one data file (`src/data/awards.ts` or YAML), show / level / count / year, so the
  headline numbers on About are counted, not typed.

## Built so far (2026-12-20)

- Site shell: Instrument Sans (upright only), off-white ground, header nav, footer with email.
- Content collection with all 18 live case studies imported from Squarespace (text and film ids),
  each under a new `/work/<slug>/` address, with redirects from every old address plus `/awards`.
- Home: the Can't List, with hover stills on desktop and small stills on phones.
- A first-pass case study page (headline, lead film, story, more films, next line).
- About, Speaking and Ad Legends with first-draft copy for Vince to review (written from the old
  site, his Gmail and his Claude sessions); the "You can't find this page." 404.
- Awards: headline band, laurel-marked award on each line, awards under each case study headline,
  and the full record on About (`src/data/awards.ts`).
- Awards: six case studies (Samsung, Sundial, UHC, Academy Awards, Baygon, Windex) name the
  awards their old text gave. Nine more list the shows whose logos were on their old home-page
  thumbnails (show only: the logos never said Gold or Bronze). Abbott, AT&T, Ziploc and Windex
  Graffiti had none. Vince decided (2026-12-20) that this is enough; going deeper isn't worth it.
- Portrait on About: the seated photo from the old site, cropped to the figure.
- Test site: https://vincecookadlegends.github.io/vincecookcreative/, published by
  `.github/workflows/test-site.yml` on every push to main and hidden from search engines.
  Internal links go through `link()` in `src/lib/link.ts` so they work under that sub-folder.
  Films won't play there until vincecookadlegends.github.io is allowed in each film's Vimeo
  embed settings.

Line wording: where the old grid, the old page and the home manifesto disagreed, the manifesto
wording won, then the page's. Changed from the old page: Windex is "over a glass cleaner", Fresh
Salads is "grow a salad on an ad". The Abbott story now names Abbott as the client.

Not imported: the Sprint helicopter tile ("You can't broadcast a live call under a helicopter")
linked to an empty page on the old site; Vince cut it on 2026-12-20, and `/sprint-120db` redirects
home. A hidden `/allstate-fatherhood` page is also empty.

Stills to replace with real photos: Ziploc and Army (none), Baygon and Windex Graffiti (title cards).

## Build order

1. Site shell: type, colors, layout, nav, footer, the `Film` component.
2. Content collections and schemas; move the 19 case studies' text over from Squarespace as
   drafts, using Vimeo frames as stills until real photos turn up.
3. Home list and the two case study layouts.
4. About, Speaking, Ad Legends with placeholder copy marked for Vince.
5. Redirects, 404, social preview images, then a GitHub Pages deploy to a test address.
6. Domain move from Squarespace: Vince signed off on 2026-12-27.

## Still open

1. Final cut and order of case studies (Vince, after review).
2. Confirm "Campaigns" / "Films" on one page reads right once built.
3. Vince's review of the draft copy on About, Speaking and Ad Legends; a portrait for About.
   Awards for the other 12 case studies.
4. Talks: the Maldives keynote (MATI Insight, 2026) is separate from the "Cannes Lions Ecuador"
   keynote; year and title still needed for that one. Open fact checks are listed in
   `docs/copy-draft.md`.
5. Any recent work (2019 onward) that should become new case studies.
6. Finding the clean stills and source photos on the laptop.
7. ~~The Sprint helicopter piece~~: cut by Vince, 2026-12-20.
8. Confirm the public email address in `src/site.ts`.
