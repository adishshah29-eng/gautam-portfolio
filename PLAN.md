# Build plan: scroll story with a 3D point-cloud head

Source: `oraciteslArea-720.mp4` (7.0 s, 720x418). It is a screen recording of a site being scrolled while the cursor moves. Frames were sampled every 0.25 s, and every 0.10-0.15 s through the transitions.

The reference is a product site called "Kin" ("the operating system that sees you"). The plan rebuilds its **structure, motion and technique**. The brand name, copy, photos and 3D head scan belong to someone else and get replaced with our own (see "Content to swap").

---

## 1. What stays on screen the whole time

**Floating nav pill**, fixed, centred, about 12px from the top:

| Part | Detail |
|---|---|
| Grid icon | A square 3x3 dot icon on a dark rounded tile |
| Live clock | `12:40:41`, ticking every second (real time, `HH:MM:SS`) |
| Status | A dot plus "Kin is listening", in grey |
| Links | Status · Agents · Memory |
| Sign in | A grey filled pill |
| Join the waitlist | A **lime-yellow** pill (about `#E6F33A`) with dark text |

The pill is dark translucent glass with blur. It is the same over the dark scenes and the light scene.

**Cursor:** the 3D head turns to look at the mouse pointer in every scene. It never stops.

---

## 2. Timeline, frame by frame

### Scene 1: Hero (0.00-2.50 s), full-bleed black

- **Ground:** near-black (`#070707`) with a faint warm glow at the bottom centre.
- **Giant type:** `HELLO I'M KIN` runs edge to edge in a **pixel / dot-matrix display font**, light grey (`#A9A9A9`), vertically about 25-35% down. It sits **behind** the head: the head covers the "O" and the apostrophe.
- **3D bust:** a point-cloud head and shoulders, centred and filling about 80% of the height.
  - Colour gradient: the head is lavender-white (`#D9CCFF` to `#FFFFFF`). The shoulders turn **yellow-green** (`#D8F05A`) and glow from below.
  - Points are fine, dense and slightly jittery. The edges break up into loose particles.
- **Head motion (0.0-2.25 s):** the cursor sweeps across and the head follows it, turning left, right and down with smooth lag (lerped rotation, about 0.08 per frame). The shoulders stay put; only the head and neck turn.
- **Bottom-left copy block:**
  - A small chip, "● Private beta", next to grey small text: "Kin OS 0.9 · on-device memory".
  - A white headline in about 28px sans: "Kin is the operating system that sees you."
  - A second line in grey: "It asks before it acts."

### Transition 1 (2.50-2.75 s): hero shrinks into a card

- **2.50 s:** the giant type and the bottom-left copy **blur and fade out** (filter blur from 0 to about 12px). The head stays sharp.
- **2.70 s:** the whole black viewport **shrinks into a rounded card**, about 60% of the width, radius about 16px, centred. The page ground behind it becomes **light grey-lavender** (`#E8E7EE`).
- New text fades in at the top of the card:
  - A chip, "● Kin OS".
  - "Everything around you," in white, then "in one quiet place." in grey, centred.
- Easing: a fast-out, slow-in curve (expo or quart out), about 300 ms.

### Scene 2: Workspace (2.75-4.10 s), light ground, card in the middle

Floating dark glass panels **fly in from outside the frame**. They start blurred and offset, then settle sharp, staggered about 60 ms apart (2.85 s blurred, 3.00 s settled):

| Position | Panel | Content |
|---|---|---|
| Left, upper | **People** | A portrait photo card with "People" and a count of 4 |
| Left, middle | **Places** | A landscape photo card with "Places" and a count of 3 |
| Far left | **Add image +** | A small pill button |
| Top right | **Toolbar** | `Summarize ⌘S` · `Rewrite ⌘R` · `Later L` (key hints in tinted tags) |
| Right | **Focus this week** | A 7-bar chart, lavender bars with the last one yellow, a "+12%" tag top right and axis labels |
| Right, lower | **Toast** | A lavender check, then "Done. Ana has the new time." |
| Bottom, overlapping the card | **Composer** | An input that types itself ("Move…"), then a `+`, `Image` and `Doc` chips, a mic icon and a white round send button |

- The panels drift slightly (parallax 4-10px) with the cursor. The head inside the card still follows the cursor.
- The composer text types itself between 3.25 s and 3.75 s.

### Transition 2 (4.10-4.75 s): back to full screen, then a dive into the face

- **4.20 s:** the panels blur and slide **outward**, off screen.
- **4.35 s:** the card **grows back to full bleed** (the reverse of transition 1) and the ground returns to black.
- **4.50 s:** the camera pushes in. The head scales up about 3x and the shoulders drop out of frame.
- **4.65-4.75 s:** a very close crop, with the head shifted to the **left half**. The points now read as a **grid of small square dots**, like halftone or dither. That is the close-up look, and it needs square point sprites.

### Scene 3: Remembers (4.75-5.75 s), head left, text right

- The head is a huge side and three-quarter view filling the left 45% of the screen. It still follows the cursor gently.
- The right column (from 5.00 s) fades and rises in:
  - Chip "● Remembers", plus a grey tag.
  - Heading "Kin remembers, so you don't have to." in white, then "Everything it keeps stays on your device." in grey (about 22px).
  - A short grey body paragraph.
  - A chip row: **People · Places · Promises · Preferences**.
  - A **Remembered** card:
    - A bar chart Thu, Fri, Sat, Sun, Mon, Tue, then **NOW**. The bars are lavender and NOW is yellow.
    - A Day / **Week** / Month segmented control, with Week active.
    - The footer reads "1,173 moments kept · 374 forgotten on request".
- **5.50-5.75 s:** the column keeps scrolling. A second card appears with a full lavender progress bar, a tag top right and two key-hint chips.

### Transition 3 (5.80-6.20 s): the head dissolves and re-forms

- **5.95 s:** the head turns to face the camera and the points **scatter into noise**. Particles drift apart and the silhouette loosens.
- **6.10 s:** it is mostly a sparse particle cloud.
- **6.20 s:** the particles **re-form as the close-up on the right side** of the screen, a mirrored composition.

### Scene 4: Acts (6.20-7.00 s), text left, head right

- Left column, staggered fade and rise:
  - Chips "● Acts" and "Agents".
  - Heading "It acts for you." in white, then "And it asks before it does." in grey.
  - A grey body paragraph.
  - Key-hint chips: `Ask first ⌘1` · `Summarize ⌘2` · `Later 3`.
- **Time saved today** card (from 6.40 s):
  - A thin-bar chart along a time axis: 6 AM, 8 AM, 10 AM, 12 PM, 2 PM, NOW. Bars are lavender and the last one is yellow.
  - An "Undo" pill.
  - The footer reads "3,240 handled this week · 3 waiting for you".
- **Golden time** card (from 6.70 s):
  - A "Needs you · 3" yellow pill.
  - "77%" set large, with "handled while you focused" under it.
  - A **tick strip** of about 40 thin vertical lines, the last 15% in yellow.
  - The footer reads "22% needed you · they wait for you at 9:30".
- **6.90 s:** the column scrolls up and the cards keep coming.

---

## 3. Design tokens

| Token | Value (estimated from frames) |
|---|---|
| Ground dark | `#070707` |
| Ground light (scene 2) | `#E8E7EE` |
| Panel | `rgba(28,28,30,.82)` + `backdrop-filter: blur(16px)`, 1px border `rgba(255,255,255,.06)` |
| Panel radius | 14-16px; pills fully round |
| Text | `#F2F2F2`; secondary `#8A8A8E` |
| Lavender (data, points) | `#C9B8FF` |
| Accent lime-yellow | `#E6F33A` |
| UI font | Neutral grotesk (Inter or Geist), 400/500 |
| Display font | Pixel / dot-matrix, e.g. **Doto** or **Silkscreen** (Google Fonts) |
| Chart bars | Rounded 3px tops, flat fill, no gradients |

---

## 4. How to build it

**Stack:** Vite + **Three.js** + **GSAP ScrollTrigger** + **Lenis** (smooth scroll). It is plain HTML/CSS/JS with no framework, and could be a single `index.html` while ideating.

### 4.1 Architecture

- **One fixed `<canvas>`** (WebGL) behind everything, drawing the head for the whole page.
- **DOM sections** scroll over it. Each scene is a pinned section with its own GSAP timeline scrubbed by scroll.
- A global `scroll progress (0 to 1)` drives the camera, head position, point mode and ground colour.
- The page is about 6-7 screens tall:
  - hero: 1.5
  - workspace: 1.5
  - dive and Remembers: 2
  - dissolve and Acts: 2

### 4.2 Point-cloud head (the hard part)

1. **Model.** Get a licensed 3D head-and-shoulders mesh (GLB). Sample its surface with `MeshSurfaceSampler` into about 80-150k points.
2. **Attributes.** Store `position`, a `random` (vec3) per point for the scatter, and `height` for the colour gradient.
3. **ShaderMaterial (points):**
   - **Size:** size attenuation, plus a uniform `uSquare` that switches round to square sprites in the close-ups.
   - **Colour:** mix lavender to white on the head and yellow-green below the neck, by `height`, with a soft additive glow.
   - **Noise:** a small time-based simplex noise jitter (amplitude about 0.003) keeps the points alive.
   - **Scatter:** `uScatter` (0 to 1) mixes `position` toward `position + random * 0.6` using curl noise, for transition 3.
4. **Look-at cursor.** Map the pointer to target yaw/pitch (±25° / ±12°) and lerp the head's rotation every frame. The shoulders sit in a separate group that turns about 20% as much.
5. **Bottom glow.** A large blurred yellow-green radial sprite under the shoulders, or a plane with a radial gradient.
6. **Camera keys:**

| Scene | Camera |
|---|---|
| Wide | Head centred |
| Dive | z pushed in about 3x, target moves left |
| Dissolve | Head turns frontal while `uScatter` goes 0 → 1 → 0 |
| Acts | Head re-forms with a target offset to the right |

Performance: cap the device pixel ratio at 2, drop the point count on phones, and pause rendering when the tab is hidden. With `prefers-reduced-motion`, show a still render with no scatter.

### 4.3 Hero-to-card transition

- Wrap the canvas and hero in a `.stage` element.
- Scrubbed by scroll, animate `clip-path: inset(t r b l round 16px)` from 0 to card size, and fade `body` from black to `#E8E7EE`.
- Blur the giant type and the copy out (`filter: blur()` + opacity) just before.
- The reverse at 4.35 s is the same tween played backward.

### 4.4 Floating panels (scene 2)

- The panels are absolutely positioned around the card.
- Entry: from `{x: ±120px, opacity: 0, filter: blur(10px)}` to the rest position, stagger 0.06, expo out.
- Exit: the reverse, pushed outward.
- Cursor parallax: each panel gets a depth factor of 0.3 to 1.0.
- The composer typing is a small typewriter on scroll enter.

### 4.5 Data cards (scenes 3 and 4)

- The cards are HTML/CSS. The bars are `div`s with height in percent (no chart library needed).
- Entry: fade + 24px rise, stagger 0.08, triggered as each card enters.
- Segmented control and filter chips: real buttons. Clicking Day / Week / Month reshuffles the bars with a height tween.

### 4.6 Nav

- `position: fixed` glass pill.
- The clock is `setInterval(1000)` showing `HH:MM:SS`.
- The status dot pulses slowly, but only if the status is meant to look live.

---

## 5. Build order

1. Scaffold: Vite, Three.js, GSAP, Lenis; fixed canvas with an empty scroll page 7 screens tall.
2. Point-cloud head on its own: sampling, shader, colour gradient, glow, cursor look-at. **Get this looking right before anything else.**
3. Scene 1 layout: nav, giant pixel type, bottom-left copy.
4. Transition 1 (clip-path shrink + ground change) and scene 2 panels.
5. Transition 2 (expand, camera dive, square sprites) and scene 3 column and cards.
6. Transition 3 (scatter and re-form, mirrored) and scene 4 column and cards.
7. Mobile: stack the columns, keep the head as a background, reduce points, simplify scene 2 to 3 panels.
8. Polish: easing curves, timing against the video (side by side), and reduced-motion and performance checks.

---

## 6. Gautam's version: scene by scene

The point-cloud head becomes **Gautam's own head**, a 3D scan of him. That is what makes "HELLO I'M GAUTAM" work.

| Scene | Reference | Gautam's portfolio |
|---|---|---|
| **Nav** | Clock, "Kin is listening", Status/Agents/Memory, Sign in, Join the waitlist | Grid icon, **live Mumbai time (IST)**, "● Mumbai, India", Services · Websites · Experience, grey **Download CV**, yellow **Book a call** |
| **1. Hero** | HELLO I'M KIN + "operating system that sees you" | Giant pixel type **HELLO I'M GAUTAM**. Bottom left: a chip "● Head of Digital Marketing" with "Real estate · Mumbai", then the headline "I run performance marketing for real estate." and, in grey, "Meta, Google, LinkedIn and WhatsApp." |
| **2. Workspace** | "Everything around you, in one quiet place." + floating panels | Card text **"Every channel, / in one launch."** Panels: **Projects** (a property photo) · **Creatives** (one of his real ad creatives) · a toolbar `Audience · Lookalike · Creative` · a **Meta Ads** card · a toast "✓ New lead, replied on WhatsApp" · a composer typing "Launch campaign for…" with the real channel icons |
| **3. Dive (Remembers)** | "Kin remembers…" + memory chart | **Websites:** "I build the sites the ads land on." and, in grey, "React, WordPress and Shopify." Chips: Landing pages · Project sites · E-commerce. The card shows **real screenshots of sites he built** in browser frames, not a chart |
| **4. Dissolve (Acts)** | "It acts for you…" + time-saved and golden-time cards | **Experience:** "From web developer / to head of marketing." Cards: the three real roles with dates (Younoh Media 2021-24 → Parmar Properties 2024-25 → Head of Digital Marketing 2025-now) and a **Results** card filled with his real numbers (cost per lead, leads, site visits) |
| **5. Close** (new; the video ends at 7 s) | n/a | The head re-forms frontal and centred. "Let's fill your next launch." with a **Book a call** button and email |

### Rules for the content

- **No invented numbers.** The reference's figures (1,173 moments, 77%, +12%) get replaced with Gautam's real campaign results. Until he sends them, the cards show labels with an empty state, not fake data.
- **Real photos and screenshots only** for the Projects, Creatives and Websites panels.
- **Real tool icons** (Meta, Google Ads, LinkedIn, WhatsApp, WordPress, Shopify, React) in their own colours.
- **Colours:** keep the dark ground and lavender points. The lime-yellow accent can stay, or become the bronze from his CV (`#8A5C3D`), which reads more "real estate". Decide in step 3.

### The head scan

- **Best:** Gautam scans his own head and shoulders with a free phone app (**Polycam**, **Scaniverse** or **KIRI Engine**). Sit still in even light while someone walks around you, then export **GLB or PLY**. About 10 minutes.
- **Until then:** build with a placeholder head model and swap the file later. The code samples whatever mesh it is given, so nothing else changes.

### What Gautam needs to send

1. The head scan file (GLB or PLY).
2. 2-3 real ad creatives and 2-3 property photos.
3. Screenshots or links of websites he built.
4. Real campaign numbers he is happy to show.
5. The CV as a PDF (for the Download CV button) and the email to publish.

---

## 7. Content to swap from the reference (do not copy)

| From the reference | Replace with |
|---|---|
| "Kin", "HELLO I'M KIN", all copy and numbers | Our own name, headline and real figures |
| The 3D head scan | A licensed head model, or our own scan (e.g. a phone photogrammetry scan as GLB) |
| The People and Places photos | Our own photographs |
| The exact layout of every card | Keep the pattern; write our own labels and data |

Open questions before building:
- Whose site is this for, and what does it sell?
- Which head model will we use?
