# SM Dance Academy

Build a single-page luxury editorial dance studio website for **SM DANCE ACADEMY**. Build the complete application cleanly in a single pass with zero extra pages, zero AI-generated stock media, and zero pricing anywhere on the site.

### 1. BRAND & AESTHETIC DIRECTION
- **Brand Name:** SM DANCE ACADEMY
- **Visual Style:** Bold, modern, high-contrast performing-arts editorial aesthetic — warm alabaster/off-white background (`#FAF8F5`) paired with deep obsidian stage-black contrast sections (`#111111`), crisp charcoal typography (`#181818`), and warm metallic gold/terracotta accents (`#C6924B`). Pair a sharp modern display typeface (such as Syne, Cormorant Garamond, or Playfair Display) with a clean geometric sans-serif body font (Plus Jakarta Sans or Inter).
- **Strict Negative Constraints:**
  - **NO PRICES:** Do NOT display any currency symbols, numbers, rates, hourly fees, or "starting at" labels anywhere on the site (including Trial Class and Studio Booking).
  - **NO EXTRA SECTIONS:** Only build the exact sections listed below. Do not add dance style menus, instructor bios, timetables, FAQs, reviews, or extra pages.
  - **NO EXTERNAL OR AI-GENERATED MEDIA:** Do NOT generate images or videos. Use ONLY the exact 9 local files listed below in `public/` (for GitHub → Vercel deployment).

### 2. UNIVERSAL MOBILE LINKS (iOS & ANDROID COMPATIBLE)
Include all four universal links in the **sticky top Header**, the **Footer**, and a **floating mobile quick-action bar**:
- **Phone Call:** `tel:+919769892490` (Display label: `09769892490`)
- **WhatsApp (Trial Class & Studio Booking):** `https://wa.me/919769892490` (Universal `wa.me` link opening natively on iOS and Android)
- **Directions:** `https://maps.app.goo.gl/3D3hLuCiwQziomPJ8` (Universal Google Maps short link with `target="_blank" rel="noopener noreferrer"`)
- **Instagram:** `https://www.instagram.com/s_m_danceacademy/` (Universal Instagram link with `target="_blank" rel="noopener noreferrer"`)

### 3. STICKY HEADER & EXACT NAVIGATION
- **Top Header Bar:** Bold **SM DANCE ACADEMY** wordmark on the left, universal quick-action links (**Call 09769892490**, **WhatsApp**, **Directions**, **Instagram**) on the right, plus clean single-line anchor navigation containing ONLY these exact 6 links:
  1. `Home` (`#home`)
  2. `Book Trial Class` (`#book-trial`)
  3. `Book Studio` (`#book-studio`)
  4. `Ambience` (`#ambience`)
  5. `Achievements` (`#achievements`)
  6. `Gallery` (`#gallery`)

### 4. EXACT LOCAL MEDIA ASSETS (`public/` folder)
Use ONLY these exact 9 local files from `public/` (use HTML5 `<video autoPlay muted loop playsInline preload="metadata">` for `.mp4` files and clean `<img>` tags for `.png` files):
- `/hero-banner.mp4` — Full-bleed background hero video
- `/vid-1.mp4` — Performance / choreography showcase video 1
- `/vid-2.mp4` — Performance / choreography showcase video 2
- `/studio-vid.mp4` — Dedicated studio walkthrough/space video for the Book Studio section
- `/ambience-1.png` — Training floor / studio ambience 1
- `/ambience-2.png` — Studio ambience 2
- `/ambience-3.png` — Studio ambience 3
- `/ambience-4.png` — Studio ambience 4
- `/ach-1.png` — Academy achievement / trophy / milestone showcase

### 5. EXACT PAGE SECTIONS (IN THIS ORDER)

1. **Home (`#home`):**
   - Full-bleed edge-to-edge video hero playing `/hero-banner.mp4` (`autoPlay`, `muted`, `loop`, `playsInline`) with a refined dark stage-gradient overlay so white typography is crisp and readable.
   - Headline: **SM DANCE ACADEMY**, expressive subtitle celebrating movement, rhythm, and performance, and two primary buttons: **Book Trial Class** (scrolls to `#book-trial`) and **Book Studio** (scrolls to `#book-studio`), plus a subtle **Follow on Instagram** link (`https://www.instagram.com/s_m_danceacademy/`).

2. **Book Trial Class (`#book-trial`):**
   - Clean, editorial trial class booking form with WhatsApp automation (NO prices).
   - Fields: **Dancer / Student Name**, **Age Group** (Kids, Teens, Adults), **Phone Number**, **Dance Interest / Experience Level** (Beginner, Intermediate, Choreography / Freestyle, Classical / Contemporary), and **Preferred Day & Time Window** (Morning, Afternoon, Evening).
   - Submitting compiles a structured message and opens `https://wa.me/919769892490?text=...` in a new tab with an inline confirmation fallback link, plus a direct **Call 09769892490** option.

3. **Book Studio (`#book-studio`):**
   - **50 / 50 Split-Screen Layout** on desktop (stacked cleanly on mobile):
     - **Left Half:** Vertical/portrait or full-height showcase card playing `/studio-vid.mp4` (`autoPlay`, `muted`, `loop`, `playsInline`, with optional mute/unmute toggle) highlighting the dance floor, mirrors, lighting, and acoustics.
     - **Right Half:** **Studio Space Availability & Booking Form** (NO prices). Includes interactive availability selector: **Your Name / Group Name**, **Phone Number**, **Purpose** (Rehearsal, Content / Reel Shoot, Workshop, Private Practice), **Preferred Date**, **Time Slot** (Morning Slot, Afternoon Slot, Evening Slot, Full-Day Block), and **Notes**.
     - Clicking **"Check Availability & Book via WhatsApp"** formats the studio booking request and opens `https://wa.me/919769892490?text=...` in a new tab.

4. **Ambience (`#ambience`):**
   - Smooth, continuously auto-scrolling horizontal showcase displaying `/ambience-1.png`, `/ambience-2.png`, `/ambience-3.png`, and `/ambience-4.png` with Previous/Next arrow buttons and minimal captions highlighting the studio atmosphere, sprung flooring, mirrors, and lighting.

5. **Achievements (`#achievements`):**
   - Clean editorial feature spotlighting `/ach-1.png` alongside refined academy milestone copy celebrating competitions, stage performances, and student dedication (click-to-zoom lightbox enabled, zero prices).

6. **Gallery (`#gallery`):**
   - Curated multimedia lookbook combining the performance videos (`/vid-1.mp4` and `/vid-2.mp4` playing cleanly in high-impact vertical/editorial frames with subtle sound toggle/controls) alongside the studio photography (`/ambience-1.png`, `/ambience-2.png`, `/ambience-3.png`, `/ambience-4.png`, `/ach-1.png`) with filter tabs (`All`, `Videos`, `Studio & Moments`) and a clean lightbox viewer.

7. **Minimal Footer & Floating Mobile Bar:**
   - Clean obsidian footer with **SM DANCE ACADEMY**, universal **Call 09769892490** (`tel:+919769892490`), **WhatsApp** (`https://wa.me/919769892490`), **Directions** (`https://maps.app.goo.gl/3D3hLuCiwQziomPJ8`), and **Instagram** (`https://www.instagram.com/s_m_danceacademy/`), plus a sticky mobile bottom quick-action bar.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/788e4783-5cfd-4439-997a-9cad11f10971).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
