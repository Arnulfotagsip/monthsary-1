# Happy 1st Monthsary 💌

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```

## Make it yours
Everything personal is in `src/config/monthsary.ts` (passcode, letter, song, photos, captions, titles).
Replace files with the same names, or change the paths:

- `public/images/memories/memory-1..6.jpg` (Our memories)
- `public/images/flowers/her-smile.jpg`, `her-laugh.jpg` (+ add paths for the 3 tulip placeholders)
- `public/images/album/best-part-cover.jpg`, `public/audio/best-part.mp3`
- `public/images/background/` final couple photo -> set `finalPhoto`

Flow: Welcome -> Date (MMDDYY keypad) -> Success + Envelope -> Letter -> Music -> Memories -> Flowers -> Final.
Deploy: push to GitHub and import into Vercel.
