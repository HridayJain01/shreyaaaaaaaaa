# For Shre ♡

*3 years of loving Shre, told through one little digital journey.*

A scroll-driven, chapter-by-chapter love story that ends with a sealed envelope
and an unfurling handwritten letter.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

To build for hosting:

```bash
npm run build
```

The output lands in `dist/` — drop that folder on Netlify, Vercel, GitHub Pages,
or anything that serves static files.

---

## Adding your photos

Put your pictures in **`public/memories/`**, named:

```
memory-1.jpg   memory-2.jpg   memory-3.jpg
memory-4.jpg   memory-5.jpg   memory-6.jpg
```

`.jpeg`, `.png` and `.webp` work too. Portrait crops look best — they're framed 4:5.

They appear as taped polaroids in a **"a few little pieces of us"** section that
sits between *3 Years* and *The girl I dreamed of*. Whatever's missing is skipped
silently, and if there are no photos at all the section doesn't render — the rest
of the experience is untouched either way.

Captions live in `src/content.ts` under `memories.captions`.

## Adding your song

Drop an mp3 at **`public/our-song.mp3`**.

A small "play our song" control appears at the bottom-left once she's past the
opening screen. It never autoplays (browsers block that anyway), it fades in and
out instead of cutting, and it keeps playing across every chapter without
restarting. If the file isn't there, the control simply never appears.

---

## Changing the words

**Everything she reads lives in `src/content.ts`.** Chapter copy, the qualities,
the timeline, the easter eggs — all of it, in the order it appears on screen.
You shouldn't need to touch a component to reword anything.

The one exception is `letter`, at the bottom of that file. That's your letter,
stored exactly as you wrote it — same capitalisation, same line breaks, same
emoji. It's rendered verbatim. Leave it alone unless you actually want to change
what it says.

## The hidden bits

- A tiny **28/02** sits in the bottom-right corner all the way through. Hover or
  tap it.
- Tap **3 YEARS** three times.
- On the letter's sign-off, hover her name.
- Move a mouse around on desktop and watch for small hearts.
- The footer, at the very bottom of the envelope chapter.

---

## How it's put together

```
src/
  App.tsx                  phase machine: intro → story → letter → finale
  content.ts               every word on the site
  index.css                design tokens, paper/grain/glass surfaces
  lib/hooks.ts             scroll steps, photo + audio detection, scroll lock
  components/
    Intro.tsx              "Hey Shre..." and the way in
    Beginning.tsx          ch.1 — 28 February, the late-night messages
    ThreeYears.tsx         ch.2 — the big 3 and the three years
    Memory.tsx             the polaroid wall (only if photos exist)
    Qualities.tsx          ch.3 — prettiest, smartest, kindest...
    ThroughEverything.tsx  ch.4 — scattered words that gather
    Oasis.tsx              ch.5 — the desert that warms up
    DaphneSimon.tsx        ch.6 — the Regency card
    Lucky.tsx              ch.7 — every possibility, then one
    Timeline.tsx           ch.8 — past → present → future, off the screen
    Envelope.tsx           the seal, the flap, the letter rising out
    LoveLetter.tsx         the unfurl and the letter itself
    Finale.tsx             the dark screen at the end
    MusicPlayer.tsx        optional, never autoplaying
    CursorHearts.tsx       desktop only
    Chrome.tsx             progress hairline + the 28/02 badge
    Reveal.tsx             the shared scroll-reveal primitives
    ScrollLine.tsx         a line timed to scroll position
    StarField.tsx          the canvas of possibilities
    Particles.tsx          ambient dust
    MagneticButton.tsx     buttons that lean toward the cursor
```

Built with React, TypeScript, Vite, Tailwind and Framer Motion.

**Mobile first** — she'll almost certainly open it on her phone, so that's the
layout that got designed first and checked hardest. Desktop gets the wider,
more cinematic version of the same beats.

**`prefers-reduced-motion` is respected.** With it on, the three long
scroll-driven chapters collapse into single calm screens instead of pages of
scrolling over a frozen image, the parallax and drifting stop, and the letter
opens without the unfurl.
