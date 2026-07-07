# Task 2 — Magic Garden Pop 🌱

A single-screen React Native / Expo app where a child taps a seed to grow it
through five stages into a bloomed flower, collects stars, occasionally
meets a surprise visitor (butterfly or ladybug), and celebrates when the
garden is full. Built as the interactive implementation of the engagement
loop designed in **Task 1**.

Built and verified against **Expo SDK 54** (compatible with the current
Expo Go app).

## Quick Start

```bash
npm install
npx expo start
```

Then scan the QR code with **Expo Go** (Android/iOS), or press `i` / `a` in
the terminal to launch an iOS Simulator / Android Emulator, or `w` for web.

No environment variables, API keys, or backend setup are required — this
task is fully self-contained and works offline out of the box.

## How It Plays

1. **Tap the seed** — 5 taps take it through `seed → sprout → bud → flower`.
2. Each tap triggers an immediate **wiggle animation, sound effect, and
   haptic buzz** — feedback never takes longer than a fraction of a second.
3. On the final tap, the flower **blooms**: a star-burst animation plays and
   a star is added to the progress bar at the top.
4. A **surprise visitor** (butterfly or ladybug) may flutter in — tap it to
   greet it and earn a bonus before the next seed appears.
5. After **5 blooms**, the garden is full and a full-screen **celebration**
   (confetti + dancing character + badge) appears, with a **"Plant Again!"**
   button that resets the loop with new flower colors.

## Project Structure

```
task-2-mini-interactive-screen/
├── App.tsx                     # Entry point
├── babel.config.js             # Required by Reanimated 4 / react-native-worklets
├── app.json / package.json / tsconfig.json
├── assets/
│   ├── generate_sounds.py      # Script used to synthesize the bundled SFX
│   ├── generate_icons.py       # Script used to generate icon/splash artwork
│   ├── icon.png / adaptive-icon.png / splash.png / favicon.png
│   └── sounds/                 # Bundled .wav sound effects (see below)
└── src/
    ├── screens/
    │   └── GameScreen.tsx      # Wires state, sound, haptics, and UI together
    ├── components/
    │   ├── Seed.tsx             # The core tappable, stage-aware plant
    │   ├── GardenBed.tsx        # Sky/soil background + bloom history
    │   ├── ProgressBar.tsx      # Star progress tracker
    │   ├── StarBurst.tsx        # Particle burst on bloom
    │   ├── Butterfly.tsx        # Butterfly / ladybug surprise visitor
    │   ├── CelebrationModal.tsx # Full celebration overlay + confetti
    │   └── CharacterGuide.tsx   # Mascot with encouraging messages
    ├── hooks/
    │   ├── useGameState.ts      # Core game loop state machine
    │   └── useSound.ts          # Sound loading/playback with fallback
    ├── constants/
    │   ├── colors.ts            # Child-friendly palette
    │   ├── animations.ts        # Centralized animation timings
    │   └── gameConfig.ts        # Tunable game rules (taps, thresholds)
    └── utils/
        └── haptics.ts           # Haptics wrapper with graceful fallback
```

## Sound Assets

Per project decision, reviewers should **not** need to manually download any
audio. Six short, lightweight `.wav` sound effects are bundled directly in
`assets/sounds/` and committed to the repo:

| File | Used for |
|---|---|
| `tap_pop.wav` | Every tap |
| `grow_whoosh.wav` | Growth-stage transition |
| `bloom_sparkle.wav` | Flower blooms |
| `star_collect.wav` | Star / bonus collected |
| `celebration_fanfare.wav` | Garden complete |
| `badge_unlock.wav` | Badge awarded |

These were **procedurally synthesized** with `assets/generate_sounds.py`
(pure NumPy sine/triangle-wave synthesis, no external downloads or
licensing concerns) rather than sourced from the internet, since this
sandboxed environment cannot reach asset sites like Pixabay or Mixkit.
They're intentionally simple placeholder chimes/pops — swap in richer
licensed SFX from [Mixkit](https://mixkit.co/free-sound-effects/) or
[Pixabay Audio](https://pixabay.com/sound-effects/) later by replacing the
files in `assets/sounds/` (keep the same filenames, or update the
`require()` paths in `src/hooks/useSound.ts`).

**Playback is never a hard dependency.** `useSound.ts` wraps every load and
play call in try/catch; if a device can't play audio (missing file,
simulator quirk, permissions), the game continues silently with visual and
haptic feedback only.

## Key Implementation Details

- **Touch targets**: every tappable element meets an 80×80dp minimum
  (`GameConfig.minTouchTargetSize`), sized for small fingers.
- **Animations**: built with `react-native-reanimated` for 60fps
  performance on mid-range Android — no JS-thread-blocking `Animated` API.
- **No image or emoji assets**: all visuals (flower, butterfly, ladybug,
  character, confetti) are drawn with plain `View`s and vector shapes, so
  rendering is 100% consistent across iOS, Android, and web with zero image
  loading/licensing concerns.
- **Graceful degradation**: sound and haptics both fail silently if
  unavailable — the core tap → grow → bloom loop never depends on them.
- **Replayability**: flower colors are re-randomized (excluding the
  previous color) each time a new seed is planted, via `FlowerPalettes` in
  `constants/colors.ts`.

## Verification

```bash
npx tsc --noEmit             # TypeScript compiles with zero errors
npx expo-doctor              # Project structure / config sanity check
npx expo export --platform android   # Full Metro bundle — proves the app actually builds
```

All three were run against this exact codebase on Expo SDK 54: TypeScript
is clean, `expo-doctor` passes all local checks (only the two checks that
call Expo's remote registry fail in network-restricted environments — not
a project issue), and `expo export` successfully bundled all 1024 modules
with zero errors.

## Design Rationale

This implementation follows the psychology principles laid out in the
[Task 1 design doc](../task-1-engagement-loop/SUBMISSION.md): agency
(choosing when to tap), instant feedback (sub-second animation/sound/haptic
on every interaction), concrete visible progress (a physically filling
garden, not a number), discovery (randomized visitors and colors), and
celebration (full-screen payoff with no penalty for stopping early).
