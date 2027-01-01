# Plan: "Off the clock" (Vince's own photography, art and design)

Asked for by Vince on 2026-12-23. Status, same day: the opening page (flip film and mosaic) and Photography (Namibia,
Army) are built, linked from the menu and the home page. 180° opens Photography. Art and Design are public. The words are Claude's drafts, for Vince to edit.

## Built

- **The film** (`src/components/Flip.astro`), his idea, third version (2026-12-25): one man, many places. He asked for only "the ones that
  look like this in a line", pointing at the movie theater, the Oculus and a Paris street: wide, him small and flat on the middle line.
  120 frames (48 before 2026-12-31; "a bigger, longer loop") in `public/flip/` (three digits, by year, theater last because it holds), two sizes; places and years in
  `src/data/lying-down.json`. Each is cropped to 3:2 so he is about 21% of the width, centered, 76% of the way down. A photo joins only if it can do that
  while filling the frame: never tight, medium or upright, never stretched, never one he is hard to find in. The Oculus sits lower (no
  more floor in the photo) and stays because it is one of his three. The Wheaton pool jump is in at his ask (2026-12-31): a little larger and
  higher than the rest, because the photo has no more sky above him. 240 ms a picture, so people can follow it; never under 170, which can set off a
  seizure. The first version also held him still, but its pictures were different sizes and their edges showed in a pile, which he found odd.
  The second was a speed run of all 146, whole: "increasing size, widening, shortening". Sheets of what is in and out are in `upload/flip/` (not in git).
- **Mosaic**: 496 pictures (148 until 2026-12-31, when he asked for all his Instagram lineups: "grab as many as you can, if not
  all of them, after they're on there. I might pull some") in `src/assets/lying-down/`, same data file: he asked for all of them on 2026-12-24 ("Add them
  all and I'll cut later"). `wall` is the opening 43, picked and ordered by hand; `more` is the rest by year, behind the
  "See all" button, which counts them itself. The three from the Maldives open the page at his ask. Places come from his own Instagram tags
  or what a sign in the picture says. His hospital pictures from Cannes were left out: private, unless he asks. The files at full size are in `upload/photography/lying-down/` (not in git). In each list the big and tall tiles fill six columns and two columns with no holes: any cut means
  checking the last rows at both widths. `at-the-movies` is a real photo (his word, 2026-12-24), taken in Park City, Utah. He named the
  "Ruby Theatre", maybe a dictation slip: no theater of that name turned up there, so the caption gives only the town until he confirms.
  `montevideo-crew` is confirmed. `somewhere-white` (October 2017) is captioned "Uruguay": on 2026-12-25 he said he thinks it is.
- **Flat or it's out** (his rule, 2026-12-24): only pictures where he is completely flat on his back, in the film and the
  mosaic. Nothing where he sits up, props up his head, bends his knees or turns over: it breaks the sequence. Nine came out
  that day, two of them because the person lying down looks like someone else. Hands up is fine, and so is lying on a slope.
  Ten more came out on 2027-01-01, after he spotted one on the live page; four of those were in the film. Check a new picture
  zoomed in on him: a lifted head does not show at thumbnail size.
- He has said yes to all the people in his own photos, from 2026-12-23 on. "Twenty countries" counts the pictures on the page:
  adding or cutting one can change it.
- **The opening** (2026-12-26, his idea): the can't on a yellow band, with Vince reflected in a glass of beer
  (`src/assets/photography/glass.png`), cut out, in black and white like him on the home page's chair (his note), running off the
  band's top and foot. It replaced his young
  self-portrait in a mirror, which is in git history (`src/assets/photography/self.jpg`). "You can't stop time. Hold
  still." is Claude's draft.
- **180°** (`src/components/Sky.astro`), his side-by-side idea: 88 skies from 47 places joined into one, run by the time
  of day each was taken (7:03 am to 8:56 pm, 2019 to 2026), with "Turn it over" to stand the upside-down half on its
  feet and a slider to cross the day. The words are his own (2026-12-26). He sent 527 pictures by AirDrop on 2026-12-23 (they are in his Downloads). His
  rule: all one size, the wider ones over the thinner ones, and leave out what slipped in by accident. So every picture
  in `src/assets/photography/sky/` is 978 × 2200, trimmed so both horizons sit near 17% and 80% of the height; a new one
  must be prepared the same way. The thin early ones (Ronda, Barcelona, Mallorca, the Azores, Door County) are too narrow
  for that size and are out. Places and times in `src/data/sky.json`. The people are family or people he knows; he
  cleared all of them.
- **Mexico, Italy, First days, Provence, Spain** (2008, 2005, 2005, 2004, 2003, by the cameras' own dates; Google's
  2007 is the upload date) are mosaics of everything in his albums of those names plus "some of my favorites", at his
  ask: put them all in and see. Italy's and Spain's stories are his own text, word for word (2026-12-26). First days' and Provence's are his dictated words, lightly tidied (2026-12-27).
  Spain opens with the terrace: it is the Mallorca restaurant in his story. Only doubles of the same shot are out. Each trip's `story` and its pictures, in the
  order taken, are in `src/data/trips.ts`: one line a picture. Delete a line and the mosaic closes up by itself
  (`src/lib/mosaic.ts`); `big: true` makes one large, two or three big ones in a row share a line, `caption` takes his words for it. The dev server numbers the
  pictures, so he can drop repeats by number, and shows a spot where a story is missing; the public site shows neither.
  One picture of a baby undressed was left out on purpose: keep it off the public site. The mother and newborn portrait that opens First days
  is there at his ask (2026-12-26), in his own crop, which ends at her upper arm, and not large; nothing private shows in it.
- **Namibia** is a mosaic (his note: less scrolling), every picture whole; the layout is a tree in
  `photography.astro`, one for desktop and one for phones, and sizes itself. Pictures open in `Viewer.astro`, shared
  with the lying-down page. His story of the Procter & Gamble project sits above it, and below it his diary
  (`Diary.astro`): the red book opens and its fifteen pages turn, with his words typed out underneath (2026-12-26). The words are his own (2026-12-26), and he confirmed the San; the
  story ends on the children, right above their pictures. Where it was: the route in the story is from the map he drew in the diary, added at his ask (2026-12-27). The child's name on the diary's drawing page was taken off; keep it off.
- **Namibia**: 30 pictures (ten added at his ask, 2026-12-26, from the full-size album in `upload/photography/namibia`), laid out
  in the order of his story; children's faces cleared by Vince 2026-12-23. The diary mentions "Gorah lions", so the lions and elephant are probably from Gorah, in South
  Africa (not confirmed); he wants them here anyway, as a talking point. **Army**: three, as a placeholder until he
  finds the rest; the story is his own text, word for word (2026-12-26).

- **Art** (`src/pages/off-the-clock/art.astro`): public since 2026-12-23, at his word; titles to come. Ten pieces,
  hung in rows, each whole with a label. Since 2026-12-27 it opens on "You can't draw on the walls. So I filled one." (his ask for a
  can't; he approved the line the same day) over his photo of the whole wall (his idea). Order, titles and years are in `src/data/art.ts`: only what he wrote on the
  piece or tells us, never invented. The dev server shows numbers and the missing titles; the public site doesn't. The
  pictures are his phone snapshots, squared up, trimmed to the paper, and for three of them the lamp's yellow taken
  out. Better photos can replace them file for file. The table and pillows wait for Design; the giant feet are Unthink.

- **Design** (`src/pages/off-the-clock/design.astro`): public since 2026-12-23. Two houses, two cabins and a sketchbook.
  **Forest Avenue**: `Compare.astro` drags the architect's front elevation into the finished house. The drawing was stretched to
  the photo's perspective piece by piece, so the two line up. Then the plans with his handwriting (he confirmed it),
  the back, the rooms, and a mosaic of his own details (`src/data/forest.ts`). Keep the house number and the town out of the
  words; numbers showing in photos are fine while the site isn't promoted (his say, 2026-12-23). Architect credited at his word: Drew Nelson,
  WDN Architecture. He sent the before photos on 2026-12-23: the
  front as he found it (a slider into the finished front), the new gable going up, and the ground floor at the studs. The room photos are from the 2019
  sale listing, photographer unknown.
  **Church Road** (the black house; his name for it, 2026-12-26): his intro (150 years of additions, one idea to tie it together, which "How about black?" answers), his line, "Every home is a canvas. I just reveal what's underneath.", in the same paragraph (his note), over the blue house, then
  "How about black?" with one evening shot. The beige 1983 print and the side view at dusk came out the same day. (Earlier ask, 2026-12-25:
  "more immediate", "just show the black house", "keep it simpler"). His Photoshop tests, the yard mockup, the tile and range hood section and
  the half-painted door all came out that day: not flattering, not part of the story. Don't bring them back. The snow shot shows whole. Keep its number and town out of the words: he may
  still live there. "Blue to black." slides from the real house in
  May 2021 to a summer evening since, same spot (his pick, 2026-12-26: his own photo, retouched by him in ChatGPT; the blue one is eased to meet it, uprights kept straight). Then the rooms: kitchen, bedroom and bathroom slide; the living room
  sits side by side because it was shot from different spots, both facing the fireplace. The family room became a slider on 2026-12-26 (his swap: the
  photo with the floorboards made way for one toward the bay, laid onto the new one). That before carries a VHT Studios mark too, already cut in
  half in the screenshot he sent: keep it in view, and settle its rights with the stairs photo before launch. The front hall ("Come on in.", 2026-12-25, his wide photo) has the old door and the
  old stairs as two photos over the new hall: a wall stood between them, so nothing lines up for a slider. The stairs photo
  carries a VHT Studios mark and is there at his ask (2026-12-25): show it whole, mark and all, and settle its rights before launch. He sent these as finished pairs, but their old halves were
  listing-style photos (one marked VHT Studios), so the befores are his own phone photos of the same rooms from July and August
  2020. Asked about the photos, he said on 2026-12-23: "All photos were taken by me, just to confirm". The marked bathroom photo stays out.
  The bathroom pair changed on 2026-12-25 (his ask: the ceiling is painted dark now, no iron, show as much of the room as possible). The after is the
  picture he sent, his own photo retouched in ChatGPT (his newer version since 2026-12-27, with plants on the shelves); the before is his 2020 phone photo, brightened, which fits it better than the marked one.
  It closes on his night shot in the snow.
  **The cabins** (his ask, 2026-12-23): the A-frame outside (July 2022 to August 2024, the canoe hung between the windows) slides, the old photo
  leveled and laid onto the new one; two views of the room and the log
  cabin's kitchen sit side by side. The pictures of the A-frame with a black ceiling are mockups (he confirmed on 2026-12-23 that the ceiling is white): don't show them as finished.
  The loft "after" is his own pick (2026-12-25): it faces the loft straight on, like the before. The dusk one it replaced was "not my favorite".
  On 2026-12-24 he asked for romantic afters over matched ones: lamps, fall light, better angles. The log kitchen's after
  shows the wood-paneled ceiling. Links to lakehuyckresort.com.
  Added 2026-12-25 at his ask: both A-frame bedrooms side by side (sliders since the same evening, ending on the headboard photos from the resort site, his ask; the files here are the same two shots at full size), and sliders of the log cabin. Same day he sent sharper befores (July 2022) and asked that any new photos come from
  the resort website, with the wood ceiling and retouched color, "the best of the best." So all three log cabin sliders (two of the living room, one of the
  kitchen) now end on wood-ceiling shots his resort site uses. The kitchen one is only 1440 wide: swap in the original if it turns up.
  **Numbers** (his ask, 2026-12-25): the houses are projects, so each opens with 01, 02, 03 beside its name under a rule heavier than the
  rooms get, and the links at the top carry the same numbers. A new house takes the next one. The sketchbook is 04 (his call, 2026-12-26); it stays last.
  **The sketchbook** (his idea, 2026-12-23: the finished photo shows how it was inspired by a sketch): six of his drawings beside
  the rooms as built. Three line up well enough to slide: the sketch was moved and scaled as one piece (since 2026-12-24 the
  fireplace and kitchen sketches are also widened or narrowed by up to 15% to fit the new photos), so what doesn't match is what changed. The drawings, fireplace and bath are from his Google Photos (search "pencil drawing of a room":
  over 40), the cabin rooms from his cabin folder on the Desktop. The sketchbook shows drawings only (his call, 2026-12-26):
  no old-room sliders in it. The old bathroom's moved up to The cabins ("Tub out, timber in."), and the fireplace's came out, since
  "Hello, lake." already shows that corner. The fireplace sketch slides to the finished one straight on. The bathroom sketch slides too since 2026-12-25
  (his ask), to a different finished photo than the old-room slider (his note, 2026-12-24, was that it repeated), from his resort site, with the vanity
  beside it; the shower straight on came out. Never use one after photo twice on the page.
  "You can't live in a drawing. But you can build it." opens the page (his wording, 2026-12-28). ("You can't see it yet." with Vince looking up at it ran for a few hours on 2026-12-26: he found the line unclear and doesn't want that photo of himself repeated.) Lake Huyck opens on "You can't be ten again. So I built a camp." (his pick, 2026-12-28) as one thought on yellow (his note, 2026-12-25). Lake Huyck and Design speak as "I", never "we" (his note, 2026-12-26). Under it, a mosaic of sixteen of the best from his resort site in place of the one sunset (his ask, 2026-12-26): `src/assets/huyck/mosaic`, laid out by hand in `lake-huyck.astro`. The old photos were shifted to line up, nothing drawn in.
  All six sketches were cleaned on 2026-12-25 (his ask: whiter paper, more contrast): shadows evened out, paper white, ink and pencil kept in
  their own color, desk edges cleared, nothing redrawn. Do the same to any new one.

## The idea

One new menu item, "Off the clock", holding the work nobody hired him for. One item rather than
three keeps the menu short and the advertising in front.

It opens with the series from his Instagram (@vinzstagram): Vince flat on his back, tiny, in front
of something enormous. The line, in the site's own voice: **You can't lie down on the job.**

## Pages

1. `/off-the-clock/`: the lying-down mosaic, full width, 30 to 40 pictures, each with its place.
   Click one to see it whole. The doors to the other pages came out from under it on 2026-12-27 (his ask): all five
   pages now share one menu on top of the yellow band (`src/components/OffMenu.astro`).
2. `/off-the-clock/photography/`: his photographs, in four chapters (his additions, 2026-12-23):
   - **Namibia** opens it: portraits, hands and evening light, July and September 2007. Mostly people, so mostly close and quiet.
   - **180°**: his own form, never shown before. Tall, not wide: he sweeps the phone from the horizon behind him,
     over his head, to the horizon in front, so there is land at both ends, the top one upside down, and the whole
     sky between. Full width, one after another. You scroll down out of an upside-down world, through the
     sky, and land on your feet. Place and year sit at the landing. The page itself does the work; no controls.
     **His next idea (2026-12-23), to be designed once the mosaic is built:** the tall pictures side by side, scrolled
     through sideways, with the sky in the middle. Every horizon lines up, so the skies join into one long band with
     the world hanging off both edges. It suits these pictures and can replace the one-after-another version. To solve:
     lining up horizons that sit at different heights in each frame, phones, and a way in for keyboards.
   - **Army**: portraits and machines he shot himself in May 2004, on the set of "Cut from the same cloth", and later
     put in a book for the generals. His stills only: the film is the director's.
   - **Around the world**: the best single pictures from everywhere else, place and year underneath.
   Eight to twelve pictures a chapter, each shown whole.
3. `/off-the-clock/design/`: buildings, interiors and objects. A few projects told as short stories
   with before and after, like the case pages. Lake Huyck Resort leads. He added two houses he
   designed (2026-12-23). The before-and-afters have to be built by matching old room photos with new ones. Which houses
   and where the photos are: `upload/houses.md`, which git ignores, because this repo is public.
4. `/off-the-clock/art/`: one piece at a time with room around it: title, year, medium, size.

The home page gets one band under the work wall, a strip of the lying-down pictures, linking in.

## Rules

- Same frame as the rest of the site: twelve columns, Poppins, black and white, yellow rationed.
- Pictures are never cropped in a gallery. The mosaic may crop to squares, never cutting Vince off.
- Edited hard: fewer, better pictures. A gallery with under eight good pieces waits.
- Original files wherever they exist. An Instagram copy (about 1080 pixels) will do for a small mosaic tile when it is
  the only one. No generated pictures.
- This repo and the test site are public. Unseen pictures stay out of both until Vince has picked them and
  said they can go up.
- Strip location data from every photo before it goes in.
- Only pictures and work that are his; anyone who drew or built with him gets a credit.
- No recognizable children or private people without Vince's OK (Namibia: given). No home addresses.

## Order

1. The lying-down mosaic (material exists).
2. Design, starting with Lake Huyck (pictures exist; needs his story).
3. Photography. Downloaded from his Google Photos on 2026-12-23 into `upload/photography/`, which git ignores: the
   Namibia album (55), three army pictures, and 100 from the 180° search. 81 of those are tall sweeps from 2021 to
   2025, about 40 different views once near-repeats are dropped: Horseshoe Bend, the Grand Canyon, red desert, Spain, sunsets,
   vineyards, the coast. Some have black stitching gaps at the edges and need a small trim.
   The rest of the army pictures are not found: the four army folders in his iCloud Drive are empty. Vince Drive and the
   Seagate Backup Plus Drive were searched on 2026-12-26: only the same three finished pictures (May 6-7, 2004; frames 15, 25 and 81) turned up. His
   2019 Time Machine backup was searched on 2026-12-27: none there either. The faces in Namibia were cleared by Vince on 2026-12-23.
4. Art. Found 2026-12-23 in `iCloud Drive (Archive)/Desktop/vince/vince artwork gallery`, copied to
   `upload/photography/art-gallery/`: about a dozen paintings, prints and drawings, plus his table and pillows. They
   are phone snapshots, so the best pieces want a new photo in flat daylight. Needs titles, years, media and sizes.

None of this holds up moving the domain.

## Lake Huyck (his ask, 2026-12-25)

His resort as a story of its own at `/off-the-clock/lake-huyck/`: in his words, "how I created a dream lake cabin resort (from my childhood
memories of being an Eagle Scout, traveling to national parks, and wanting to recreate that experience for families and guests)". The
shoreline, docks, deck and yard before and after, then camp life, then the marketing. "All those photographs are mine", he said, so
"Then I built a website and shot it all." (his words, 2026-12-29), with what the site holds, leads into the print ad. The rooms stay on the Design page and the two link to each other.
Left out: the retouched beach pictures ("beach add", "adjusted") and the old listing photos. He designed the logos and woodcut icons
(confirmed 2026-12-25: "Yes, credit me"), so they follow the ad: the logos as badges, six on mugs, then the woodcuts.

The yellow opening joins both lines (his note, 2026-12-25). The red chairs slider came out the same day ("not exciting": go straight to the
transformations). The dock and the beach now open on sliders, July 2022 to summer 2023, his own photos from the same two spots; the old ones are from his Google Photos
(search "dock 2022" and "Lake July 2022"), which also holds more of the gray dock, the old beach and the deck before.
The coffee mug on the old bench ("Good coffee. Bad bench.") came out the same day, at his ask: photo, captions and the idea. So did the fresh sand with tire
tracks, "May 2023" ("unnecessary"). Each of those two chapters is now its slider and one full-width picture.
"Leave no stone unturned." (the log cabin's yard and the fire pit) came out too: "not an impressive transformation". Its two cabin photos were
taken from opposite sides, and no early photo shows the fire pit's spot. A before and after needs the same angle and a big change.
The deck's pair ("Save me a seat.") was cut for the same reason ("Same here"), then came back as a slider: a September 2022 photo from Google Photos
(search "deck 2022") shows it half stained from the same spot as the sunset one. The sunset photo is only 1440 wide.
