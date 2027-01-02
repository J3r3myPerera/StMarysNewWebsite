# St. Mary's Church Maharagama - Modern Website

A modern, responsive website for St. Mary's Church Maharagama built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Christmas Welcome Overlay**: A 10 second Advent wreath animation on the home page - the candles light one by one, each flame flickering and swaying like a real candle, followed by a "Wishing you a Blessed Christmas" greeting. How many candles are lit follows the Advent calendar, and the overlay stops showing on 6 January
- **Christmas & New Year Masses**: The four special Mass times on the home and Mass Schedules pages. Each one drops off after it has taken place, and the section disappears after 1 January 2027
- **Scroll-Aware Navigation**: Transparent nav overlaying the hero on the home page, becoming a frosted-glass white bar on scroll; the current page is underlined
- **Full-Screen Hero**: Immersive church background image with multi-layer gradient overlay, amber eyebrow label, two CTAs (three while the Christmas & New Year Masses are showing), and a bouncing scroll indicator
- **Two-Column Layout**: Church history and feature cards side by side with hover lift effects
- **Parish Priest Section**: Glassmorphism card with decorative quote mark, message, and priest photo
- **Timeline History**: Church history rendered as a visual timeline (1940 → 2006) on the About page
- **Language Chips**: Weekend mass cards display Sinhala / English / Bilingual pill badges
- **Church Zones Grid**: 16 parish zones displayed as numbered cards (replaced table layout)
- **Events Gallery**: A shareable page for every album, with event videos and a full-screen photo viewer that supports keyboard, swipe and screen readers
- **Link Previews**: Pages and albums show a photo, title and description when shared on WhatsApp, Facebook and similar
- **Card-Based Contact**: Contact info, social media, and call-to-action as polished individual cards
- **Enhanced Footer**: 4-column layout with church logo, weekend mass quick-reference, and contact details
- **Church Logo & Favicon**: St. Mary's church logo displayed in navigation and as the browser tab favicon
- **Mobile-First**: Fully responsive across all devices, with a menu button on phones and tablets below 1024px
- **Fast Pages**: Text shows straight away without waiting for scripts, and the Christmas greeting is only downloaded by visitors who will see it
- **Reduced Motion**: Animations are switched off for visitors who ask their device for less motion
- **Search Engines**: Page titles and descriptions, sitemap, robots.txt, and structured data with the church's address

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS, with Framer Motion for the Christmas greeting only
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Pages & Sections

1. **Home Page**:
   - Christmas Welcome Overlay: Full-screen Advent wreath animation shown once per browser session on first arrival. The candles light in turn (three until 19 December 6pm, four until Christmas Day, then all five including the Christ candle), and the greeting and Isaiah 9:2 verse fade in. Not shown from 6 January 2027. It fades away after 10 seconds (click, tap or Escape closes it early)
   - Hero Section: Full-screen church photo with layered gradient overlay, amber "Our Lady of the Assumption Parish" eyebrow, two CTA buttons (View Mass Schedules / About the Church) plus a seasonal "Christmas & New Year Masses" button, and scroll indicator
   - Christmas & New Year Masses (`#christmas-masses`): dates and times of the four Masses, held in both Maharagama and Boralesgamuwa, with a note that the usual weekday Masses are not held on those days. Shown until 1 January 2027
   - Church History: Church history excerpt with feature cards (Worship, Invitation, Education)
   - Parish Priest Message: Glassmorphism dark-blue card with decorative quote mark and priest photo side-by-side

2. **Church History Page**:
   - Visual timeline of church history: 1940, 1953, 1955, 1956, 1958, 1974, 1981, 1996, 2002, 2004, 2006, alternating left/right cards either side of a centre line that carries the year badges, with a source credit below
   - Parish priest message in a full-width glassmorphism card

3. **Mass Schedules Page**:
   - Christmas & New Year Masses: the same seasonal section as the home page, shown first
   - Weekday Schedule: Cards with gradient top strip, large time display, and hover scale on icon
   - Weekend Masses: Cards with Sinhala / English / Bilingual language chips
   - Special Services: Left-bordered cards (Eucharistic Adoration, Holy Days, Praise & Worship, Novenas)
   - Important Information: Deep-blue section with amber icon badges (Dress Code, Office Hours, Parking)

4. **Church Zones Page**:
   - 16 zones displayed as a 4-column card grid with numbered zone badges and coordinator details
   - Parish Secretary contact as a highlighted dark-blue panel
   - Community Engagement, Pastoral Care, Easy Communication highlight cards

5. **Events Gallery Page** (`/events`):
   - Eleven event albums: Christmas Eve Mass 2026 (68 photos, listed first), United In Christmas Get-together 2026 (89 photos), Christmas Carol Service 2026 (29 photos and a choir video that plays inline at 720p), 25 Years Jubilee Celebration of Fr Sanjeewa (77 photos), Church Feast 2026 - Procession (61 photos), Church Feast Holy Mass 2026 (67 photos), Church Feast Vespers 2026 (86 photos), May Feast Procession 2026 (127 photos), May Feast Mass 2026 (71 photos), Good Friday 2026 (35 photos), and Holy Saturday 2026 (82 photos)
   - Each album shows a cover photo, date, title, and photo count
   - Each album opens on its own page (`/events/<album>`, for example `/events/good-friday-2026`) with a grid of lazy-loaded thumbnails
   - Clicking any photo opens a full-screen viewer with previous/next buttons, keyboard arrow keys, and swipe support
   - Videos download only when play is pressed

6. **Contact Page**:
   - Contact info (Phone, Address, Office Hours) as individual hover cards
   - Social media links (Facebook, YouTube) as styled CTA buttons with sub-text
   - Dedicated call CTA panel
   - Interactive Google Maps with "Open in Google Maps" link
   - First-Time Visitors and Getting Here info panels

7. **Page Not Found (404)**:
   - Short message with links to the home page and Mass Schedules

8. **Footer**:
   - 4-column: Brand (logo + social icons) / Quick Links / Weekend Masses quick-reference / Contact
   - Amber gradient accent bar at top
   - Amber dot bullets on quick links; amber-coloured mass times
   - Copyright line with the current year, updated by hand each January in `src/components/Footer.tsx`

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd st-marys-church
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## Customization

### Colors
The website uses a deep navy/blue primary palette (`blue-800` to `blue-950`) with amber/gold accents (`amber-300`–`amber-400`) for highlights, eyebrow labels, active nav indicators, and CTA buttons. Colors can be customized in `tailwind.config.ts`. For readable text on white or light backgrounds use `gray-500` or darker and `amber-700`; `gray-400` and lighter are for dark backgrounds only.

### Content
- **Home Page**: `src/app/page.tsx`
- **About Page**: `src/app/about/page.tsx`
- **Church Zones Page**: `src/app/church-zones/page.tsx`
- **Mass Schedules Page**: `src/app/mass-schedules/page.tsx`
- **Contact Page**: `src/app/contact/page.tsx`
- **Events Gallery Page**: `src/app/events/page.tsx` (album list) and `src/app/events/[slug]/page.tsx` (album pages)
- **Regular Mass Times**: `src/lib/masses.ts`, used by the Mass Schedules page, footer and search result description
- **Phone, Address, Office Hours and Social Links**: `src/lib/parish.ts`, used everywhere they appear on the site
- **Album List**: `src/data/albums.json`, read by `src/lib/events.ts`
- **Photo Viewer**: `src/components/AlbumPhotos.tsx`
- **Site Address and Link Previews**: `src/lib/site.ts`; structured data is in `src/app/layout.tsx`
- **Navigation**: `src/components/Navigation.tsx`
- **Footer**: `src/components/Footer.tsx`
- **Christmas Welcome Overlay**: `src/components/ChristmasGreeting.tsx`; the wording, candle order and animation timings all live at the top of this file. `src/components/ChristmasGreetingLoader.tsx` decides whether to download it
- **Christmas Candle Schedule**: `src/lib/christmasSchedule.ts`; the dates the fourth candle and the Christ candle are lit, and the date the overlay stops showing (Sri Lanka time)
- **Christmas & New Year Masses**: `src/lib/specialMasses.ts` holds the dates, times, location and notes; `src/components/SpecialMasses.tsx` displays them
- **Page Not Found**: `src/app/not-found.tsx`
- **Shared Nav Links**: `src/lib/nav.ts`, single source of truth for navigation items used by both the nav bar and footer
- **Global Styles**: `src/app/globals.css`
- **Images**: Static assets in `public/`

### Images
- **Background**: `public/churchMaincomp.jpg` (2560px wide), hero section. Full-size original in `img/churchMaincomp.jpg`
- **Logo & Favicon**: `public/logo2.png` (navigation and footer), and `src/app/favicon.ico`, `src/app/icon.png` and `src/app/apple-icon.png` (browser tab and home screen icons). Keep these small; the full-size original is `img/logo2.png`
- **Priest Photo**: `priest-message.jpg`, home and about pages
- **Link Preview Photo**: `public/og-image.jpg` (1200x630), used when a page other than an album is shared
- **Event Videos**: `public/events/christmasCarolService_2026/` (video and poster image), used on the Events Gallery page. Encode videos to 720p H.264 MP4 with `-movflags +faststart` and keep each file under 50 MB
- **Event Photos**: `public/events/christmasEveMass_2026/`, `public/events/unitedInChristmasGetTogether_2026/`, `public/events/christmasCarolService_2026/`, `public/events/FrSanjeewaMendisJubileeCelebration/`, `public/events/churchFeastProcession_2026/`, `public/events/churchFeast_2026/`, `public/events/churchFeastVespers/`, `public/events/mayFeastProcession_2026/`, `public/events/mayFeastMass_2026/`, `public/events/goodFriday_2026/`, and `public/events/holySaturday_2026/`, used on the Events Gallery page

### Adding New Events
To add a new event to the gallery:

1. Resize the photos (under 300 KB each) and put them in `public/events/<folder-name>/`
2. Add an entry at the top of `src/data/albums.json`, following the same structure as the existing entries. Write the date as `2026-08`, or `2026-04-03` for a single-day event

`img/events/` is ignored by Git and can be used to hold photos while you prepare them.

The album page, sitemap entry and link preview are created automatically. The page address comes from the folder name (`goodFriday_2026` becomes `/events/good-friday-2026`), so do not rename a folder once its album has been shared.

## Content Structure

- **Church History**: Visual timeline from 1940–2006 (Fr. Dabrera, Fr. Raymen, Fr. Don Sylvester, Fr. Fernando, Fr. Jayananda, Fr. Nonis)
- **Parish Priest**: Rev. Fr. Sudath Gunetilleke with personal welcome message
- **Feature Cards**: Worship, Our Invitation, and Education
- **Church Zones**: 16 parish zones (Church Garden, Highlevel Road, Temple Road, Dambahena, Pamunuwa, Janatha Mawatha, Pathiragoda, Navinna, Wattegedera, Alhena, Ambagahapura I & II, Ambillawatta, Godigamuwa, Arawwala I & II)
- **Mass Schedules**: Christmas and New Year Masses, weekday, weekend (with language), special services, and important info
- **Contact**: Phone, address, office hours, Facebook, YouTube, and Google Maps
- **Christmas Greeting**: Advent wreath welcome overlay on the home page with "Wishing you a Blessed Christmas" and Isaiah 9:2
- **Events Gallery**: Christmas Eve Mass 2026 (68 photos), United In Christmas Get-together 2026 (89 photos), Christmas Carol Service 2026 (29 photos and a video), 25 Years Jubilee Celebration of Fr Sanjeewa (77 photos), Church Feast 2026 - Procession (61 photos), Church Feast Holy Mass 2026 (67 photos), Church Feast Vespers 2026 (86 photos), May Feast Procession 2026 (127 photos), May Feast Mass 2026 (71 photos), Good Friday 2026 (35 photos), Holy Saturday 2026 (82 photos)

## Deployment

The site runs as a full Next.js application (server runtime, image optimisation enabled). It is hosted on **Vercel** at [stmarysmaharagama.org](https://stmarysmaharagama.org), connected to the `main` branch of this repository; every push to `main` triggers an automatic production deployment.

### Deploy to Vercel
Import the GitHub repository at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Next.js and no additional configuration is required.

## Contact

For questions about the website or church information:

- **Phone**: +94 112843561
- **Address**: St. Mary's Church, Church Garden's, Mahamegawatte, Maharagama, Sri Lanka
- **Facebook**: [St. Mary's Church Maharagama](https://web.facebook.com/profile.php?id=61577346539650)
- **YouTube**: [St. Mary's Church Maharagama](https://youtube.com/@st.maryschurchmaharagama)

## Recent Updates

### January 2027: Copyright Year
- **Footer copyright year** updated to 2027 on every page (`src/components/Footer.tsx`)

### December 2026: Christmas Eve Mass 2026 Album
- **Christmas Eve Mass 2026** album: 68 photos from the 24 December 2026 night Mass added to the Events Gallery, listed first as the most recent album
- Photos run in the order they were taken, from the carols before Mass to the choir and crib afterwards
- Photos compressed from 151 MB to 12 MB, every file under 300 KB

### December 2026: Code Cleanup and Less Animation
- **Text shows straight away**: pages no longer fade in while scrolling
- **One place to edit**: Mass times are in `src/lib/masses.ts`, contact details in `src/lib/parish.ts`, and albums in `src/data/albums.json`
- **Smaller repository**: the second copy of every gallery photo, the old static export and unused files are gone

A full, dated history of every change is kept in [CHANGELOG.md](./CHANGELOG.md).

### December 2026: Album Pages, Photo Viewer and Link Previews
- **A page for every album**, such as `/events/good-friday-2026`, so albums can be shared as links
- **Link previews**: shared links show the album cover or a photo of the church
- **Better photo viewer**: the page behind stays still, keyboard and screen reader support, and faster moves between photos
- **Carol service video** downloads only when play is pressed
- **Search engines**: `sitemap.xml`, `robots.txt` and structured data with the church's address

### December 2026: Tablet Menu, Timeline, Text Contrast and Mobile Layout Fixes
- **Tablet menu**: the menu button is used below 1024px, so links no longer wrap or get cut off
- **Church History timeline**: year badges sit on the centre line on desktop
- **Easier to read**: darker greys and labels across the site, meeting the 4.5:1 contrast minimum
- **Consistent navy**: page headers and dark panels no longer fade into a purple-blue
- **No more sideways scrolling** on phones

### December 2026: Christmas and New Year Masses, Security Update and Faster Images
- **Christmas & New Year Masses** on the home and Mass Schedules pages: 24 December 11:30 PM (begins with carols), 25 December 8:00 AM, 31 December 11:30 PM (begins with Benediction) and 1 January 8:00 AM, in both Maharagama and Boralesgamuwa. The usual weekday Masses are not held on those days. A home hero button links to them, and they disappear on their own once they are over
- **Next.js 15.5.31** and other package updates, fixing published security vulnerabilities. Local development now needs Node.js 20.9 or later
- **Faster loading**: site icons cut from 5.7 MB to under 20 KB each, and the home hero photo from 1.5 MB to about 36 to 56 KB on phones
- **New "Page not found" page**, readable in dark mode

### December 2026: Church History Timeline Extended to 2006
- **Church History page**: seven new timeline entries (1956, 1958, 1974, 1996, 2002, 2004, 2006) and a fuller 1940 entry, taken from Mr. Norbert Manatunga's August 2006 Silver Jubilee article, which is credited below the timeline
- **Home page**: the Church History excerpt now mentions Maharagama becoming a Parish in 1996

### December 2026: Christmas Carol Service 2026 Photos
- **Christmas Carol Service 2026** card completed: 29 photos from the 19 December 2026 service now sit alongside the choir video, replacing "Photos coming soon"
- Photos compressed from 75 MB to 3.7 MB, every file under 200 KB
- Event images sourced from `img/events/christmasCarolService_2026/`, served via `public/events/christmasCarolService_2026/`
- `img/events/manifest.json` updated with the new album entry

### December 2026: United In Christmas Get-together 2026 Album
- **United In Christmas Get-together 2026** album: 89 photos from the 19 December 2026 get-together added to the Events Gallery, listed first as the most recent album
- Photos compressed from 102 MB to 13 MB, every file under 300 KB
- Event images sourced from `img/events/unitedInChristmasGetTogether_2026/`, served via `public/events/unitedInChristmasGetTogether_2026/`
- `img/events/manifest.json` updated with the new album entry

### December 2026: Christmas Carol Service 2026 Video
- **Choir video** added to the Christmas Carol Service 2026 card: the 4.5 minute "United in Christmas" performance, reduced from 1080p (453 MB) to 720p (48.5 MB) with no visible loss at normal viewing size
- Event cards can now hold a video: the poster shows a play button, "Watch Video" opens it, and it plays inline with standard controls

### December 2026: Christmas Carol Service 2026 (Coming Soon)
- **Christmas Carol Service 2026** added to the top of the Events Gallery as a "Coming Soon" card (`src/app/events/page.tsx`); photos will replace the placeholder once they are available

### December 2026: Christmas Advent Wreath Welcome Overlay
- **Advent wreath animation** added to the home page (`src/components/ChristmasGreeting.tsx`): a full-screen night-sky scene with a pine wreath, pine cones and berries, drawn entirely in SVG (no image files)
- **Candles light in Advent order**: Hope (purple), Peace (purple), Joy (rose), Love (purple), then the white Christ candle in the centre. Each flame catches with a spark, then flickers and sways continuously, and the wreath glows warmer with every candle
- **Follows the calendar** (`src/lib/christmasSchedule.ts`, Sri Lanka time): three candles until 19 December 6pm, four until Christmas Day, all five from 25 December, and the overlay stops showing from 6 January 2027
- **Wording**: "Hope · Peace · Joy · Love · Christ" lights up word by word with the candles, followed by "Wishing you a Blessed Christmas" and Isaiah 9:2
- **10 seconds in total**, then it fades away. Shown once per browser session (`sessionStorage`); click, tap or Escape dismisses it early. Visitors with reduced motion turned on see the same scene without the continuous flicker

### November 2026: Church Feast Holy Mass 2026 Album
- **Church Feast Holy Mass 2026** album: 67 photos from the August 2026 feast Mass added to the Events Gallery, listed between the Church Feast Procession 2026 and Church Feast Vespers 2026 albums
- Event images sourced from `img/events/churchFeast_2026/`, served via `public/events/churchFeast_2026/`
- `img/events/manifest.json` updated with the new album entry

### November 2026: Church Feast Vespers 2026 Album
- **Church Feast Vespers 2026** album: 86 photos from the August 2026 feast vespers added to the Events Gallery, listed right after the Church Feast 2026 procession album
- Event images sourced from `img/events/churchFeastVespers/`, served via `public/events/churchFeastVespers/`
- `img/events/manifest.json` updated with the new album entry

### November 2026: Fr Sanjeewa 25 Years Jubilee Album
- **25 Years Jubilee Celebration of Fr Sanjeewa** album: 77 photos from the October 2026 celebration added to the Events Gallery, listed first as the most recent album
- Event images sourced from `img/events/FrSanjeewaMendisJubileeCelebration/`, served via `public/events/FrSanjeewaMendisJubileeCelebration/`
- `img/events/manifest.json` updated with the new album entry

### October 2026: Church Feast 2026 Procession Album
- **Church Feast 2026 - Procession** album: 61 photos added to the Events Gallery, listed first as the most recent album
- Event images sourced from `img/events/churchFeastProcession_2026/`, served via `public/events/churchFeastProcession_2026/`
- `img/events/manifest.json` updated with the new album entry

### September 2026: Blessed Feast Welcome Overlay Removal
- **"Wish you a Blessed Feast!" overlay removed** from the home page now that the festive period is over: `src/components/FeastGreeting.tsx` is deleted and the home page opens directly on the hero again
- Nothing else on the home page changed; the May Feast 2026 photo albums and the parish history's references to the annual feast are untouched

### August 2026: Blessed Feast Welcome Overlay
- **"Wish you a Blessed Feast!" overlay** added to the home page (`src/components/FeastGreeting.tsx`): a full-screen blue and gold greeting that appears on a visitor's first arrival and fades away on its own after 5 seconds
- **Shown once per browser session** using a `sessionStorage` flag, so navigating around the site and returning to the home page does not replay it; clicking, tapping or pressing Escape dismisses it early
- **Subtle animation** throughout: a slow breathing amber glow, drifting sparkles, gold rules that draw open from the centre, and a staggered fade-in of the title and blessing line

### August 2026: Annual Feast 2026 Removal
- **Annual Feast section removed** from the Mass Schedules page now that the 2026 feast is over: the `#annual-feast` section, its standing-info cards, and the 8-card August 16 to 23 programme grid are gone, and the page now opens on the Weekday Schedule
- **Feast programme data removed**: the `FeastDay` type and `feastSchedule` array in `src/app/mass-schedules/page.tsx`, along with the `lucide-react` icons only that section used
- **"Church Feast Schedule" CTA removed** from the home hero, leaving "View Mass Schedules" and "About the Church"
- Weekly mass times, the May Feast 2026 photo albums, and the parish history's references to the annual feast are unchanged

### August 2026: Feast Day Celebrant Name and Title Correction
- **Feast Day Mass celebrant** (August 23) corrected to "Rev. Fr. Gihan Goonethilaka - National Chaplain, Catholic Family Apostolate": surname respelled and role changed from National Director

### August 2026: Feast Schedule Corrections and Hero CTA Label
- **Novena organizing zones** for August 19, 20 and 21 given the "Zones" suffix, so all six novena days read consistently
- **Celebrant details corrected**: Rev. Fr. Daya Darshana listed as Rector (not Director) of St. Sebastian's College, Moratuwa; the Feast Day celebrant's affiliation shortened to "Catholic Family Apostolate" (see the entry above for the later name and title correction)
- **Thursday weekday mass** corrected from 6:00 AM to 6:30 AM at the Church Convent
- **Home hero CTA** relabelled from "Learn About Us" to "About the Church"; it still links to `/about`

### August 2026: Annual Feast 2026 Schedule
- **New Annual Feast section** on the Mass Schedules page (`#annual-feast`), placed directly below the hero as the most time-sensitive content on the page
- **Feast programme data** in a typed `feastSchedule` array at the top of `src/app/mass-schedules/page.tsx`, so future years are a single-place edit
- **Standing-info cards**: daily Holy Rosary at 6:30 PM, and the novena preacher (Rev. Fr. Ranga Shehan)
- **Eight day cards** (August 16–23) showing organizing zones, theme, readings, and offerings, with icons mirroring the parish poster's own iconography
- **Featured styling** for August 22 (Vespers Service) and August 23 (Feast Day Mass): amber accent bar and icon, with the presiding priest / main celebrant in a highlighted panel
- **"Church Feast Schedule" CTA** added to the home hero, linking to `/mass-schedules#annual-feast`; the section carries `scroll-mt-24` so the heading clears the fixed nav bar on arrival

### July 2026: May Feast 2026 Albums
- **May Feast Procession 2026** album: 127 photos added to the Events Gallery
- **May Feast Mass 2026** album: 71 photos added to the Events Gallery
- Replaced the earlier "Coming Soon" May Feast placeholder with two live albums
- Event images sourced from `img/events/mayFeastProcession_2026/` and `img/events/mayFeastMass_2026/`, served via `public/events/`
- `img/events/manifest.json` updated with both new album entries

### June 2026: Image Optimisation & SEO
- **Next.js `<Image>` component**: Replaced every plain `<img>` tag (Navigation, Home, Events, Footer) with the Next.js `<Image>` component for automatic format conversion, srcset generation, and lazy loading
- **Responsive `sizes` props**: Added accurate `sizes` attributes on all images: event cover (`(max-width: 768px) 100vw, 280px`), gallery thumbnails (matching the 2→3→4→5-column grid breakpoints), and priest photo (`(max-width: 768px) 100vw, 50vw`)
- **Correct intrinsic dimensions**: Priest photo dimensions set to actual file size (`320×444`) rather than invented values
- **Per-page SEO metadata**: Added `layout.tsx` files with `title`, `description`, and OpenGraph tags for every route: Church History, Mass Schedules, Church Zones, Events Gallery, and Contact
- **Lightbox keyboard navigation**: Arrow-key (← →) and Escape key support added to the full-screen lightbox on the Events Gallery page
- **Lightbox touch/swipe navigation**: Swipe left/right on the image to navigate between photos on mobile (50 px threshold via `pointerdown`/`pointerup` delta)

### May 2026: Full UI Modernisation
- **Navigation**: Scroll-aware transparency (transparent on home hero, frosted-glass white on scroll); animated `layoutId` underline for active link; `AnimatePresence` slide-in mobile menu
- **Home Hero**: True full-screen (`h-screen`) with multi-layer gradient overlay, dot-grid pattern, amber eyebrow text, dual CTAs (filled + outline), animated scroll indicator
- **Home Feature Cards**: Redesigned as horizontal rows with gradient icon badges and hover lift
- **Home Priest Section**: Deep-blue glassmorphism card with decorative large quote mark; priest photo properly side-by-side with message
- **About Page**: Church history rebuilt as a visual alternating timeline
- **Mass Schedules**: Gradient top-strip cards; Sinhala / English / Bilingual language chips; special services as left-bordered cards; important info moved to a deep-blue section
- **Church Zones**: Table replaced with a 4-column numbered card grid
- **Contact**: Converted to a card-based layout with polished social buttons and a dedicated call CTA panel
- **Footer**: Expanded to 4 columns with logo, weekend mass quick-reference, amber accents, and attribution link
- **Footer Attribution**: Credit link to [Jeremy Perera](https://personal-webiste-pi.vercel.app/)
- **globals.css**: New utility classes (`card-modern`, `icon-badge`, `btn-primary`, `hero-dark`, `dot-overlay`, `text-shadow-lg`)
- **Copyright**: Updated to 2026
- **AI slop audit**: Removed invented timeline subtitles, redundant eyebrow labels, hollow filler subtitles, and unverified copy across all pages

### May 2026: Events Gallery
- **New page** at `/events`: photo gallery with expandable album grids and full-screen lightbox
- **Good Friday 2026** album: 35 photos
- **Holy Saturday 2026** album: 84 photos
- Event images sourced from `img/events/` and served via `public/events/`
- "Events Gallery" added to Navigation and Footer

### June 2026
- **Favicon**: Replaced default Next.js/Vercel favicon with the St. Mary's church logo (`logo2.png`) in `src/app/icon.png`, `src/app/favicon.ico`, and metadata (`icons` field in `layout.tsx`)
- **License**: Added proprietary `LICENSE` file; all rights reserved by Dinuka Perera & St. Mary's Church Maharagama
- **Migrated hosting to Vercel**: Removed `output: 'export'` static-export constraint; site now runs as a full Next.js app with native image optimisation on Vercel's free Hobby tier. Custom domain `stmarysmaharagama.org` DNS updated from Firebase to Vercel.
- **Code cleanup**: Removed ~90 narrating JSX comments, `note: null` padding fields in schedule data, redundant `Readonly<>` wrapper in `layout.tsx`, and a thin `openLightbox` one-liner wrapper in the events page. Extracted shared nav items to `src/lib/nav.ts` to eliminate the duplicate array that existed in both `Navigation.tsx` and `Footer.tsx`.
- **Renamed "About" to "Church History"**: Updated the nav label, home page section heading, and About page hero/section headings from "About Our Church" / "Our History" to "Church History" for clarity and consistency across the site.

## License

Copyright (c) 2026-2027 Dinuka Perera & St. Mary's Church Maharagama. All rights reserved.

Viewing the source code is permitted for personal reference only. Copying, redistribution, commercial use, or creation of derivative works is strictly prohibited. See the [LICENSE](./LICENSE) file for full terms.

---

Built voluntarily by [Jeremy Perera](https://personal-webiste-pi.vercel.app/) for the St. Mary's Church community.
