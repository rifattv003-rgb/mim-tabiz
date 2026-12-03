# বিয়ের তাবিজ — Remotion প্রজেক্ট (Step 1: Characters + Props + Backgrounds)

## চালানোর নিয়ম
    npm install
    npx remotion studio        # Compositions: CharacterSheet, PropsSheet, BackgroundsSheet, MimTabiz
    npx remotion render src/index.ts MimTabiz out/mim-tabiz.mp4

## ফোল্ডার
- `src/config/`      timing (approved frames), palette, on-screen cards
- `src/characters/`  Person.tsx (শেয়ার্ড রিগ), cast.tsx (Mim, Sakib, MotherInLaw, NusratSilhouette, HandPrint)
- `src/props/`       WallClock, Curtains, RedHandkerchief, Taweez (৭ গিঁট), NameCircle, Scissors
- `src/backgrounds/` Bedroom (+BedFront), Kitchen, Rooftop
- `src/fx/`          Vignette, FilmGrain, Dust, Grade, Flicker
- `src/components/`  Camera, Caption (SRT), SceneCard, Typography (Hind Siliguri)
- `src/scenes/`      এখন placeholder; প্রতিটি দৃশ্য পরের ধাপে বানানো হবে
- `public/voiceover.mp3`

## কন্টিনিউইটি নিয়ম
- Sakib: শুধু `decline` (0..1) দিয়ে রোগা/কালি/দাগ নিয়ন্ত্রিত হয়। দৃশ্য ২ = 0, দৃশ্য ৩ = 0, দৃশ্য ৪ = 0.2→0.8, দৃশ্য ১ ও ৫ = 1।
- Nusrat: কখনো মুখ নয়।
- ঘড়ি ২:৫৮ = `<WallClock hour={2} minute={58} />`
