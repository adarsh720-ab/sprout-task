/**
 * Centralized animation timing configuration.
 * Keeping durations here makes the "feel" of the game easy to tune in one
 * place, and keeps components free of magic numbers.
 */

export const AnimationTimings = {
  // Tap feedback — must be fast enough to feel instant to a young child.
  tapWiggle: 220,
  tapScaleDown: 90,
  tapScaleUp: 140,

  // Growth stage transitions
  growthStageTransition: 420,
  growthBounce: 320,

  // Bloom
  bloomPop: 480,
  bloomSettle: 260,

  // Star burst
  starBurstDuration: 650,
  starTravelToBar: 550,

  // Visitor (butterfly / ladybug)
  visitorEntrance: 900,
  visitorFlutterLoop: 1400,
  visitorExitDuration: 700,

  // Celebration
  confettiDuration: 2200,
  celebrationCharacterDance: 1800,

  // Character guide
  characterBob: 1600,
  characterMessageFade: 300,
};

export const SpringConfig = {
  gentle: { damping: 12, stiffness: 120, mass: 0.6 },
  bouncy: { damping: 8, stiffness: 160, mass: 0.7 },
  snappy: { damping: 14, stiffness: 220, mass: 0.5 },
};

export const EasingDurations = {
  fast: 150,
  normal: 300,
  slow: 500,
};
