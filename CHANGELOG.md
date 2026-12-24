# Changelog

All notable changes to the St. Mary's Church Maharagama website.

Entries are listed newest first, dated by the day the work was authored, with the author in
parentheses. Pull request numbers refer to this repository's GitHub PRs. Unless noted otherwise,
all changes were authored by Dinuka Perera and merged by Jeremy Perera.

---

## 2026-12-24 - Next.js 16 Upgrade (Dinuka Perera)

### Changed

- **Next.js 15.5.31 to 16.5.3**, with React 19.3.1 and matching type and lint packages. The pages look and
  read the same
- **Supported browsers** are now Safari 16.4, Chrome 111, Edge 111, Firefox 111 and newer
- **`npm run lint`** runs ESLint directly, because Next.js 16 removed `next lint`. `eslint.config.mjs` uses
  the new config format and turns off one new rule that flags the Christmas greeting and Mass list
- **`next.config.ts`** allows image quality 100 as well as the new default of 75, so the full-quality photo on the
  home page is unchanged
- **`src/app/layout.tsx`** keeps new pages opening at the top straight away, instead of scrolling up
- **`tsconfig.json`** has the two settings Next.js 16 requires
- **`.gitignore`** now covers `next-env.d.ts` and `AGENTS.md`, which Next.js writes itself when it runs

### Removed

- The `@eslint/eslintrc` package, which the new lint config no longer needs

### Security

- `npm audit` now reports no known vulnerabilities, down from three

---

## 2026-12-23 - Code Cleanup and Less Animation (Dinuka Perera)

### Added

- **`src/lib/masses.ts`**: the regular Mass times in one place, used by the Mass Schedules page, the
  footer and the search result description
- **`src/lib/parish.ts`**: the phone number, address, office hours and social media links in one place,
  used by the footer, the Contact and Mass Schedules pages and the structured data
- **`src/data/albums.json`**: the only list of gallery albums. `src/lib/events.ts` reads it and writes
  the dates out, so `2026-04-03` shows as "Friday, 3 April 2026"
- **Reduced motion**: visitors who ask their device for less motion no longer get transitions or smooth
  scrolling (`src/app/globals.css`)

### Changed

- **Pages no longer fade in while scrolling.** Text is visible straight away, even before the page's
  scripts have loaded. The hover effects and the bouncing scroll arrow are still there
- **Christmas greeting** and its animation library download only for visitors who are about to see it
  (`src/components/ChristmasGreetingLoader.tsx`)
- **Phone and tablet menu** opens without an animation, and tells screen readers whether it is open
- **Footer office hours** use the same wording as the Contact page ("8:00 AM" instead of "8 AM")
- **Weekday Mass cards** no longer repeat the location in a second line
- **`img/events/` is no longer in Git.** It held a second copy of every gallery photo. The site uses
  the copies in `public/events/`

### Removed

- `img/events/manifest.json`, replaced by `src/data/albums.json`
- The old static export (`out/`), `deploy.sh` and `DEPLOYMENT.md`, which described hosting the site no
  longer uses
- The unused `@headlessui/react` package, unused styles and colours, the five Next.js sample icons in
  `public/`, and a duplicate of the priest photo in `img/`

## 2026-12-23 - Album Pages, Photo Viewer and Link Previews (Dinuka Perera)

### Added

- **A page for every album** (`src/app/events/[slug]/page.tsx`), such as `/events/good-friday-2026`, so
  an album can be shared as a link. The address comes from the album's folder name
- **Link previews**: links shared on WhatsApp, Facebook and similar now show a picture. Albums use
  their cover photo and other pages use a photo of the church (`public/og-image.jpg`, 1200x630)
- **`sitemap.xml` and `robots.txt`** (`src/app/sitemap.ts`, `src/app/robots.ts`), listing the six main
  pages and all ten albums
- **Structured data** for search engines in `src/app/layout.tsx`: the church's name, address, phone
  number and social media pages
- **`src/lib/site.ts`**: the site address and one helper for page titles, descriptions and previews

### Changed

- **Events Gallery page** lists the albums and links to each one, instead of expanding the photos in
  place. It no longer sends every photo's file name to the browser
- **Album list** moved from `src/app/events/page.tsx` to `src/lib/events.ts`, with its contents unchanged
- **Photo viewer** (`src/components/AlbumPhotos.tsx`) rebuilt on the browser's own dialog: the page behind
  no longer scrolls, keyboard focus stays inside and returns to the photo afterwards, clicking outside
  the photo closes it, photos can be pinch-zoomed, and the next and previous photos load early
- **Photo descriptions** for screen readers now read "Good Friday 2026, photo 3 of 35" instead of a
  file name such as "DSC_2136.JPG"
- **Carol service video** downloads only when play is pressed. It used to start as soon as the album
  was opened
- **Church History page title** in browser tabs and search results is now "Church History" instead of
  "About Us", matching the menu

---

## 2026-12-23 - Tablet Menu, Timeline, Text Contrast and Mobile Layout Fixes (Dinuka Perera)

### Changed

- **Greys** in `tailwind.config.ts`: `gray-500`, `gray-600` and `gray-700` are darker, so body text and
  notes on white and light grey meet the 4.5:1 accessibility minimum. Body text was 3.7:1 and Mass
  notes such as "Vigil Mass" were 1.8:1. `gray-400` and lighter are now for dark backgrounds only
- **Small labels** that were too faint now use darker shades: amber section labels (`amber-700`), zone
  numbers, the "Maharagama" line in the navigation bar, and the scroll-to-top arrow. Footer text and
  captions on dark blue panels use lighter shades

### Fixed

- **Tablet menu** (`src/components/Navigation.tsx`): the menu button is now used below 1024px instead of
  768px. At tablet widths the links wrapped onto two lines and "Contact" was cut off
- **Church History timeline** (`src/app/about/page.tsx`): on desktop the year badges now sit on the
  centre line, with the cards alternating on either side. They used to sit at the outer edges
- **Mismatched blue**: `blue-950` was missing from the palette in `tailwind.config.ts`, so page headers
  and dark panels faded into Tailwind's default purple-navy. It is now a darker shade of the site's
  own navy
- **Sideways scrolling on phones**: cards on the home and Contact pages now fade in from below instead
  of from the side, the YouTube handle on the Contact page can wrap, and the Church History cards fit
  screens down to 320px wide

---

## 2026-12-23 - Christmas and New Year Masses, Security Update and Faster Images (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Christmas & New Year Masses section** (`src/components/SpecialMasses.tsx`), directly below the hero
  on the home page and the Mass Schedules page (`#christmas-masses`): 24 December 11:30 PM (begins
  with carols), 25 December 8:00 AM, 31 December 11:30 PM (begins with Benediction) and 1 January
  8:00 AM. The section says the Masses are held at the same times in both Maharagama and
  Boralesgamuwa, and that the usual weekday Masses will not be held on those four days
- **Mass dates, times and notes** in `src/lib/specialMasses.ts`, in Sri Lanka time. Each Mass drops off the
  list two hours after it starts, and the section and its hero button disappear after the last one
  (1 January 2027, 10:00 AM)
- **"Christmas & New Year Masses" button** in the home hero, linking to the section on the same page
- **"Page not found" page** (`src/app/not-found.tsx`) with links to the home and Mass Schedules pages
- **Apple touch icon** (`src/app/apple-icon.png`, 180x180, white background)

### Changed

- **Logo and icons** resized from the same 4000x4000, 5.7 MB image: `public/logo2.png` and
  `src/app/icon.png` are now 192x192 (18 KB each), and `src/app/favicon.ico` is a real `.ico` file
  with 16, 32 and 48 px versions (10 KB). The original stays in `img/logo2.png`
- **Home hero photo** (`public/churchMaincomp.jpg`) reduced from 5472px and 1.5 MB to 2560px and
  533 KB, and shown with the Next.js `<Image>` component instead of a CSS background, so phones
  receive a version of about 36 to 56 KB. The original stays in `img/churchMaincomp.jpg`
- **Home hero height** is now a minimum of one screen (`min-h-screen`) instead of exactly one, so
  three buttons fit on small phones without the text sliding under the navigation bar
- **Icon links** now come from the files in `src/app/`; the `icons` entry in `src/app/layout.tsx` that
  pointed at the full-size logo is removed

### Fixed

- **Spelling of Boralesgamuwa** corrected everywhere on the site (Mass Schedules, Church History, footer
  and search descriptions), which previously used two other spellings
- **404 page** was unreadable for visitors using dark mode (white text on a near-white background)

### Security

- **Next.js** updated from 15.5.19 to 15.5.31, which fixes several published vulnerabilities, some
  rated critical, including in image optimisation
- **Other packages** updated with `npm audit fix`, including `sharp` (0.35.6) and `postcss` (8.5.35).
  Local development now needs Node.js 20.9 or later. The three advisories `npm audit` still lists are
  in `brace-expansion` (used by the lint tools) and the `postcss` copy bundled inside Next.js 15 (used
  at build time); clearing the `postcss` one needs Next.js 16

---

## 2026-12-23 - Church History Timeline Extended to 2006 (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Seven timeline entries** on the Church History page (`src/app/about/page.tsx`): 1956 (Fr. Don
  Sylvester), 1958 (beginnings of St. Mary's School), 1974 (arrival of Fr. Francis Fernando), 1996
  (Maharagama declared a Parish), 2002 (Fr. Claude Nonis), 2004 (St. Anthony's Church,
  Boralasgamuwa) and 2006 (Silver Jubilee)
- **Source credit** below the timeline: "25 Gracious Years of Spiritual Accomplishments" by
  Mr. Norbert Manatunga, dated 3 August 2006, from which the new content was taken
- **Home page excerpt** (`src/app/page.tsx`): a paragraph on Maharagama becoming a Parish in 1996 and
  its growth to more than 550 families by 2006

### Changed

- **1940 entry** now covers the private English school, the sale of the land and the monthly Masses
  in Catholic homes; **1981 entry** mentions the hardships behind the building of the church
- Timeline cards all fade in after the same 0.1s delay. The delay used to grow with each card, which
  would have left the last of eleven cards blank for a full second

---

## 2026-12-23 - Christmas Carol Service 2026 Photos (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Christmas Carol Service 2026 photos**: 29 photos from the 19 December 2026 carol service, added
  to the existing Christmas Carol Service 2026 entry in `src/app/events/page.tsx`, alongside its
  choir video
- Album registered in `img/events/manifest.json`, with `DSC_8826.jpg` (the full choir) as the cover,
  and served from `public/events/christmasCarolService_2026/`
- Photos compressed with `sharp-cli` (1200px wide, quality 80) from 75 MB to 3.7 MB in total, every
  file under 200 KB. File extensions changed from `.JPG` to `.jpg` to match the other albums

### Changed

- **Christmas Carol Service 2026** card no longer says "Photos coming soon": `comingSoon` is removed,
  so the card shows "29 photos" and its button reads "View Video & Photos". The card image is still
  the video poster with its play button

---

## 2026-12-23 - United In Christmas Get-together 2026 Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **United In Christmas Get-together 2026** album: 89 photos from the 19 December 2026 parish
  get-together, placed first in the `events` array in `src/app/events/page.tsx` so it leads the
  Events Gallery, ahead of the Christmas Carol Service 2026 card, with `DSC_9223.jpg` (the lit
  Christmas tree) as the cover
- Album registered in `img/events/manifest.json` and served from
  `public/events/unitedInChristmasGetTogether_2026/`
- Photos compressed with `sharp-cli` from 102 MB to 13 MB in total, every file under 300 KB. Most
  are 1200px wide at quality 80; six detailed photos that came out over 300 KB were redone at
  quality 75, three of them (`DSC_9237.jpg`, `IMG_9240.jpg`, `IMG_9246.jpg`) at 1000px wide

---

## 2026-12-21 - Christmas Carol Service 2026 Video (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Christmas Carol Service 2026 video** (`public/events/christmasCarolService_2026/christmasCarolService_2026.mp4`):
  the 4 min 35 s "United in Christmas" choir video, re-encoded from the 1080p original (453 MB,
  about 13 Mbps) to 1280x720 H.264 High at 30 fps with 160 kbps AAC stereo audio. A two-pass encode
  at about 1.24 Mbps video brings it to 48.5 MB, under GitHub's 50 MB large-file warning, and
  `+faststart` lets playback begin before the whole file has downloaded
- **Video poster** (`public/events/christmasCarolService_2026/poster.jpg`): a 1280x720 frame of the
  full choir with the "United in Christmas" banner, 135 KB
- **Video support in the Events Gallery** (`src/app/events/page.tsx`): `EventAlbum` takes optional
  `video` and `poster` fields. An album with a video shows its poster with a play button on the card,
  a "Video" label next to the photo count, and a "Watch Video" button; opening the card plays the
  video inline with native controls (`playsInline`, `preload="metadata"`). The photo grid is now
  only rendered when an album has photos, and an album with both a video and photos would show
  "View Video & Photos"

### Changed

- **Christmas Carol Service 2026** card now shows the video in place of the "Coming Soon" panel. It
  keeps `comingSoon: true`, so "Photos coming soon" still shows until its photos are added

---

## 2026-12-21 - Christmas Carol Service 2026 Coming Soon Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Christmas Carol Service 2026** placeholder album: a new entry at the top of the `events` array
  in `src/app/events/page.tsx` (folder `christmasCarolService_2026`, date "December 2026") with
  `comingSoon: true`, `cover: null` and no images. The gallery card shows the "Coming Soon" panel
  and "Photos coming soon" in place of a cover and photo count, with no "View All Photos" button
- No `public/events/` folder or `img/events/manifest.json` entry yet, as with the earlier May Feast
  2026 placeholder. Both are added when the photos are published as a full album

---

## 2026-12-15 - Christmas Advent Wreath Welcome Overlay (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **`ChristmasGreeting` overlay component** (`src/components/ChristmasGreeting.tsx`): a full-screen
  Christmas greeting built on the same pattern as the 2026-08-23 `FeastGreeting`. It shows an Advent
  wreath drawn entirely in SVG: procedurally generated pine sprigs (seeded, so identical on every
  visit), pine cones, red berries, three purple candles, one rose candle and a white Christ candle
  on a gold holder in the centre
- **Candle lighting sequence**: Hope (1.6s), Peace (2.6s), Joy (3.6s, rose) and Love (4.6s) light in
  turn, then the Christ candle (5.8s). Each flame starts with an ignition spark, grows from the wick,
  then flickers and sways on its own loop length so no two flames move together. A light halo
  (`mix-blend-mode: screen`) spills over the greenery, and an ambient glow behind the wreath steps
  up with each lit candle
- **Wording**: "Our Lady of the Assumption Parish" eyebrow, a "Hope · Peace · Joy · Love · Christ"
  row whose words light in each candle's colour as it is lit, then "Wishing you a Blessed Christmas"
  and Isaiah 9:2 ("The people who walked in darkness have seen a great light.")
- **Timing and dismissal**: on screen for 9.4 seconds plus a 0.6 second fade out, 10 seconds in total.
  Shown once per browser session via a `christmasGreetingSeen` `sessionStorage` flag; click, tap or
  Escape closes it early, and page scrolling is locked while it is open. With
  `prefers-reduced-motion` the flame flicker, halo pulse and star twinkle are turned off
- **Christmas greeting on the home page** (`src/app/page.tsx`): `<ChristmasGreeting />` is rendered
  above the hero section
- **Date-based candle schedule** (`src/lib/christmasSchedule.ts`): the number of lit candles follows
  the liturgical calendar, in Sri Lanka time (UTC+05:30) whatever the visitor's time zone. Until
  19 December 2026 at 6pm three candles light (Hope, Peace, Joy); from then the fourth (Love); from
  25 December the Christ candle as well. From 6 January 2027 the overlay is no longer shown at all,
  so it does not need to be removed by hand to stop it appearing. Unlit candles keep a bare wick,
  their words in the "Hope · Peace · Joy · Love · Christ" row stay dim, and the greeting and verse
  fade in after the last lit candle rather than at a fixed time

---

## 2026-11-10 - Church Feast Holy Mass 2026 Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Church Feast Holy Mass 2026** album: 67 photos from the August 2026 annual feast Mass,
  placed in the `events` array in `src/app/events/page.tsx` between the Church Feast Procession
  2026 album and the Church Feast Vespers 2026 album, with `DSC_1028.jpg` as the cover
- Album registered in `img/events/manifest.json` at the same position (date `2026-08`) and served
  from `public/events/churchFeast_2026/`

---

## 2026-11-05 - Church Feast Vespers 2026 Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Church Feast Vespers 2026** album: 86 photos from the August 2026 annual feast vespers,
  placed in the `events` array in `src/app/events/page.tsx` directly after the Church Feast 2026
  procession album and before the May Feast Procession 2026 album, with `DSC_0882.jpg` (the
  "Vespers Service 2026" title photo) as the cover
- Album registered in `img/events/manifest.json` and served from
  `public/events/churchFeastVespers/`

---

## 2026-11-05 - Fr Sanjeewa 25 Years Jubilee Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **25 Years Jubilee Celebration of Fr Sanjeewa** album: 77 photos from the October 2026
  jubilee celebration, placed first in the `events` array in `src/app/events/page.tsx` so it leads
  the Events Gallery, with `DSC_3140.jpg` as the cover
- Album registered in `img/events/manifest.json` and served from
  `public/events/FrSanjeewaMendisJubileeCelebration/`

---

## 2026-10-13 - Church Feast 2026 Procession Album (Dinuka Perera)

_Not yet committed. Working tree changes._

### Added

- **Church Feast 2026 - Procession** album: 61 photos from the August 2026 annual feast
  procession, placed first in the `events` array in `src/app/events/page.tsx` so it leads the
  Events Gallery, with `DSC_1149.jpg` as the cover
- Album registered in `img/events/manifest.json` and served from
  `public/events/churchFeastProcession_2026/`

---

## 2026-09-29 - Blessed Feast Welcome Overlay Removal (Dinuka Perera)

_Not yet committed. Working tree changes._

### Removed

- **`FeastGreeting` overlay component** (`src/components/FeastGreeting.tsx`): the full-screen
  "Wish you a Blessed Feast!" greeting added on 2026-08-23 is deleted now that the festive period is
  over, along with its `feastGreetingSeen` `sessionStorage` flag, sparkle animation and Escape/tap
  dismissal handling
- **Feast greeting on the home page** (`src/app/page.tsx`): the `FeastGreeting` import and the
  `<FeastGreeting />` element are removed, so the page again opens directly on the hero. The file is
  now identical to its state before the overlay was added

---

## 2026-08-23 - Blessed Feast Welcome Overlay (Dinuka Perera)

_Committed as `03506c99` and merged via PR #25._

### Added

- **`FeastGreeting` overlay component** (`src/components/FeastGreeting.tsx`): a full-screen
  greeting titled "Wish you a Blessed Feast!" that covers the page on a visitor's first arrival at
  the home page, then fades away on its own after 5 seconds
- **Feast greeting on the home page** (`src/app/page.tsx`): `<FeastGreeting />` mounted as the first
  element of the page, so the overlay is scoped to `/` and does not appear on the other pages
- **Once-per-session behaviour**: the component records a `feastGreetingSeen` flag in
  `sessionStorage`, so moving around the site and returning to the home page does not replay the
  greeting. Reads and writes are wrapped in `try`/`catch` so the greeting still shows, and still
  auto-dismisses, when storage is blocked in private browsing
- **Early dismissal**: clicking or tapping anywhere on the overlay closes it, as does the Escape
  key. Page scrolling is locked while the overlay is up and restored when it closes
- **Subtle animations**, all via `framer-motion` and matching the hero's blue and amber palette: a
  slow breathing amber glow behind the text on a 4 second loop, seven sparkles drifting upward and
  fading on staggered loops, two thin gold rules that draw open from the centre, and a staggered
  fade-and-rise for the parish eyebrow, the gold gradient title, the blessing line and the "Tap
  anywhere to continue" hint. Sparkle positions are a fixed array rather than randomised, so the
  server and client render identical markup

---

## 2026-08-23 - Annual Feast 2026 Removal (Dinuka Perera)

_Committed as `de87ab99` and merged via PR #25._

### Removed

- **Annual Feast section** from the Mass Schedules page (`src/app/mass-schedules/page.tsx`): the
  whole `#annual-feast` section that sat between the page hero and the Weekday Schedule, including
  its "August 16 - 23" eyebrow, the standing-info cards for the daily Holy Rosary and the novena
  preacher, the 8-card programme grid, and the commented-out closing prayer block
- **Feast programme data** from `src/app/mass-schedules/page.tsx`: the `FeastDay` type and the
  `feastSchedule` array holding the six novenas, the Vespers Service and the Feast Day Mass with
  their celebrants, themes, readings, organizing zones and offerings
- **"Church Feast Schedule" CTA** from the home page hero (`src/app/page.tsx`), which linked to
  `/mass-schedules#annual-feast`. The hero is back to two buttons: "View Mass Schedules" and
  "About the Church"
- **Unused `lucide-react` imports** in `src/app/mass-schedules/page.tsx` that only the feast section
  used: `Flag`, `Flame`, `Church`, `Cross`, `BookOpen`, `Gift`, `Sparkles` and the `LucideIcon` type

The Mass Schedules page now opens on the Weekday Schedule, as it did before the feast. The weekly
mass times, special services, and important information sections are untouched, as are the May Feast
2026 photo albums in the Events Gallery and the references to the annual feast in the parish
history.

---

## 2026-08-14 - Feast Day Celebrant Name and Title Correction (Dinuka Perera)

_Committed as `2df1ef93` and merged via PR #24._

### Changed

- **Feast Day Mass celebrant** (August 23) in the `feastSchedule` array of
  `src/app/mass-schedules/page.tsx`: surname respelled from "Gunathilaka" to "Goonethilaka", and
  role corrected from "National Director" to "National Chaplain" of the Catholic Family Apostolate.
  The entry now reads "Rev. Fr. Gihan Goonethilaka - National Chaplain, Catholic Family Apostolate"

---

## 2026-08-13 - Feast Schedule Corrections and Hero CTA Label (Dinuka Perera)

_Committed as `391fdeb4` and merged via PR #23._

### Changed

- **Organizing zones** for the Fourth, Fifth, and Sixth Novenas (August 19, 20, 21) in the
  `feastSchedule` array of `src/app/mass-schedules/page.tsx` now carry the "Zones" suffix, matching
  the first three novena days
- **Vespers Service celebrant** (August 22) corrected: Rev. Fr. Daya Darshana is Rector of
  St. Sebastian's College, Moratuwa, not Director
- **Feast Day Mass celebrant** (August 23) affiliation corrected to "National Director, Catholic
  Family Apostolate", replacing "National Director, National Catholic Family Apostolate Service"
- **Thursday weekday mass** in `weekdaySchedules` moved from 6:00 AM to 6:30 AM at the Church
  Convent
- **Home hero third CTA** relabelled from "Learn About Us" to "About the Church"
  (`src/app/page.tsx`); its `/about` destination is unchanged

---

## 2026-08-12 - Annual Feast 2026 Schedule (Dinuka Perera)

_Committed as `3cca3c57` and merged via PR #22._

### Added

- **Annual Feast section** on the Mass Schedules page (`src/app/mass-schedules/page.tsx`), anchored
  at `#annual-feast` and placed directly below the page hero as the most time-sensitive content
- **Feast programme data** as a typed `feastSchedule` array at the top of the page module, alongside
  the existing schedule arrays, so future years are a single-place edit
- **Standing-info cards** for the details that hold across the whole feast: daily Holy Rosary at
  6:30 PM, and the novena preacher (Rev. Fr. Ranga Shehan, Lecturer, Aquinas Higher Education
  Institute)
- **Eight day cards** covering August 16 to 23, each showing the organizing zones, theme, readings,
  and offerings, with icons mirroring the parish poster's own iconography
- **Featured card styling** for August 22 (Vespers Service) and August 23 (Feast Day Mass): amber
  accent bar and icon in place of the standard blue, with the presiding priest and main celebrant in
  a highlighted panel
- **Closing prayer** from the poster footer, rendered below the day grid
- **"Church Feast Schedule" CTA** in the home page hero (`src/app/page.tsx`), between "View Mass
  Schedules" and "Learn About Us", linking to `/mass-schedules#annual-feast`

### Changed

- Home hero button row given `flex-wrap` so three buttons wrap cleanly at narrow desktop widths
- Feast section given `scroll-mt-24` so its heading clears the fixed navigation bar on anchor arrival
- README updated: Features, Pages & Sections, Content Structure, and a new Recent Updates entry

---

## 2026-07-16 - Mass Time Corrections (PR #21)

### Changed

- Corrected mass times across the Mass Schedules page, its SEO metadata, and the Footer quick-reference
- Removed em dashes site-wide from the About page, Events layout, Mass Schedules layout, Footer, and README

---

## 2026-07-02 - May Feast 2026 Albums (PR #20)

### Added

- **May Feast Procession 2026** album: 127 photos
- **May Feast Mass 2026** album: 71 photos
- Both albums registered in `img/events/manifest.json` and served from `public/events/`

### Removed

- The "Coming Soon" May Feast placeholder, replaced by the two live albums

---

## 2026-06-22 - Lightbox Touch and Swipe Support (PR #19)

### Added

- Swipe left and right to navigate photos in the full-screen lightbox on mobile, using a 50 px
  `pointerdown` / `pointerup` delta threshold

---

## 2026-06-22 - Scroll-to-Top Button (PR #18)

### Added

- `src/components/ScrollToTop.tsx`, mounted globally in `layout.tsx`

### Changed

- Mass Schedules page layout refinements

---

## 2026-06-21 - README Refresh (PR #17)

### Changed

- README brought in line with the then-current site: features, pages, content structure, and deployment

---

## 2026-06-20 - Image Optimisation (PR #16)

### Changed

- Every plain `<img>` tag replaced with the Next.js `<Image>` component in Navigation, Home, Events,
  and Footer, enabling automatic format conversion, srcset generation, and lazy loading
- Accurate `sizes` props added: event cover (`(max-width: 768px) 100vw, 280px`), gallery thumbnails
  matching the 2 to 5 column grid breakpoints, and priest photo (`(max-width: 768px) 100vw, 50vw`)

### Fixed

- Priest photo intrinsic dimensions set to the real file size (320x444) rather than invented values

---

## 2026-06-20 - SEO Metadata (PR #15)

### Added

- Per-route `layout.tsx` files carrying `title`, `description`, and OpenGraph tags for Church History,
  Mass Schedules, Church Zones, Events Gallery, and Contact

---

## 2026-06-19 - Lightbox Keyboard Navigation (PR #14)

### Added

- Arrow key (left and right) and Escape key support in the Events Gallery lightbox

---

## 2026-06-19 - UI Updates and Dependency Bumps (PR #8)

### Added

- "Coming Soon" placeholder for the May Feast album

### Changed

- Package updates across the dependency tree

---

## 2026-06-08 - Rename "About" to "Church History" (PR #7)

### Changed

- Navigation label, home page section heading, and About page hero and section headings renamed from
  "About Our Church" and "Our History" to "Church History" for consistency across the site
- GitHub Copilot enabled for the repository

---

## 2026-06-06 - Vercel Migration and Code Cleanup (PR #6)

### Changed

- **Migrated hosting to Vercel**: removed the `output: 'export'` static-export constraint; the site now
  runs as a full Next.js application with native image optimisation. Custom domain
  `stmarysmaharagama.org` DNS moved from Firebase to Vercel
- Mass Schedules page and README updated

### Removed

- ~90 narrating JSX comments, `note: null` padding fields in schedule data, a redundant `Readonly<>`
  wrapper in `layout.tsx`, and a thin `openLightbox` one-liner wrapper in the Events page
- Invented timeline subtitles, redundant eyebrow labels, and unverified filler copy across all pages
- Duplicate nav arrays in `Navigation.tsx` and `Footer.tsx`, extracted to `src/lib/nav.ts` as a single
  source of truth

---

## 2026-06-06 - Favicon and License (PRs #3, #4, #5)

### Added

- Proprietary `LICENSE` file; all rights reserved by Dinuka Perera and St. Mary's Church Maharagama

### Changed

- Default Next.js favicon replaced with the St. Mary's church logo across `src/app/icon.png`,
  `src/app/favicon.ico`, and the `icons` metadata field in `layout.tsx`
- README updated to cover both changes

---

## 2026-05-31 - CI Workflow (PR #2)

### Added

- GitHub Actions workflow for branch protection checks

---

## 2026-05-30 - Security and Repository Hygiene

### Security

- Bumped Next.js to 15.4.10 to patch a React Server Components CVE

### Removed

- `.next/` build output removed from version control and added to `.gitignore`

---

## 2026-05-30 - Full UI Modernisation and Events Gallery

### Added

- **Events Gallery page** at `/events`: expandable album grids with a full-screen lightbox
- **Good Friday 2026** album: 35 photos, sourced from `img/events/` and served via `public/events/`
- "Events Gallery" entry added to Navigation and Footer
- New utility classes in `globals.css`: `card-modern`, `icon-badge`, `btn-primary`, `hero-dark`,
  `dot-overlay`, `text-shadow-lg`

### Changed

- **Navigation**: scroll-aware transparency (transparent over the home hero, frosted-glass white on
  scroll), animated `layoutId` underline for the active link, and an `AnimatePresence` slide-in mobile menu
- **Home hero**: true full-screen (`h-screen`) with a multi-layer gradient overlay, dot-grid pattern,
  amber eyebrow text, dual CTAs, and an animated scroll indicator
- **Home feature cards**: redesigned as horizontal rows with gradient icon badges and hover lift
- **Home priest section**: deep-blue glassmorphism card with a decorative quote mark and the priest
  photo set side by side with the message
- **About page**: church history rebuilt as a visual alternating timeline
- **Mass Schedules**: gradient top-strip cards, Sinhala / English / Bilingual language chips, special
  services as left-bordered cards, important info moved to a deep-blue section
- **Church Zones**: table replaced with a four-column numbered card grid
- **Contact**: converted to a card-based layout with polished social buttons and a dedicated call CTA panel
- **Footer**: expanded to four columns with logo, weekend mass quick-reference, amber accents, and an
  attribution link to Jeremy Perera
- Copyright updated to 2026

---

## 2026-05-03 - Holy Saturday Album

### Added

- **Holy Saturday 2026** album: 84 photos

---

## 2025-12-29 - Colour and Mass Schedule Revisions

### Changed

- Mass Schedules page substantially rewritten with corrected service information
- Colour treatment revised across the About, Church Zones, Contact, Home, Footer, and Navigation components

---

## 2025-12-28 - Church Zones Page

### Added

- **Church Zones page** at `/church-zones` listing the 16 parish zones with coordinator details
- Zones entry added to Navigation and Footer

---

## 2025-08-24 - Home Page Redesign

### Added

- Church hero photograph, church logo, and priest photograph (`churchMaincomp.jpg`, `logo2.png`,
  `priest-message.jpg`)

### Changed

- Home page rebuilt around the new hero imagery
- Colour palette reworked in `tailwind.config.ts` and applied across the Home page and Navigation
- README updated to reflect the redesign

---

## 2025-08-20 - Initial Commit

### Added

- Next.js 15 App Router project scaffold with TypeScript, Tailwind CSS, and Framer Motion
- Home, About, Contact, and Mass Schedules pages; Navigation and Footer components; global styles

### Removed

- `node_modules/` removed from version control and added to `.gitignore`
