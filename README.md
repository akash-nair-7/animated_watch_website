# AURUM — Luxury Watch Scrollytelling

A high-end scrollytelling landing page featuring a scroll-linked canvas animation of the AURUM chronograph watch with layered engineering reveals.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your 120 image frames to `public/frames/`:**
   ```
   public/frames/frame_0_delay-0.04s.webp
   public/frames/frame_1_delay-0.04s.webp
   ...
   public/frames/frame_119_delay-0.04s.webp
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

## Features

- **Scroll-linked animation:** 120-frame sequence synced to scroll position
- **Dark lava theme:** Cinematic black background (#0B0B0B) matching frames
- **Timed text overlays:** Fade in/out at precise scroll positions
- **High-DPI rendering:** Sharp canvas rendering on all displays
- **Fully responsive:** Works on mobile, tablet, and desktop

## Tech Stack

- Next.js 14
- TypeScript
- Framer Motion (scroll animations)
- Tailwind CSS
- Canvas API (high-performance rendering)

## Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/
│   └── WatchScroll.tsx    # Scrollytelling component
└── public/
    └── frames/            # Image sequence (add your 120 frames here)
```

## Customization

See [walkthrough.md](./.gemini/antigravity/brain/51738991-688f-4a5f-a1e2-08cdd9bf0882/walkthrough.md) for detailed customization options.

---

Built with precision. Engineered for performance.
