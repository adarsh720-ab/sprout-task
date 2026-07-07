/**
 * Core game configuration. Tune difficulty / pacing from a single place.
 */

export const GameConfig = {
  /** Number of taps required to grow one seed from planted -> bloom. */
  tapsPerFlower: 5,

  /** Number of blooms needed to fill the garden and trigger celebration. */
  flowersToComplete: 5,

  /** Minimum touch target size (dp) — sized for a 3-year-old's finger. */
  minTouchTargetSize: 80,

  /** Chance (0-1) that a surprise visitor appears after a bloom. */
  visitorChance: 0.6,

  /** Visitor species pool, cycled/randomized on each appearance. */
  visitorSpecies: ['butterfly', 'ladybug'] as const,

  /** Growth stage labels, in order. */
  growthStages: ['seed', 'sprout', 'bud', 'flower'] as const,
};

export type GrowthStage = (typeof GameConfig.growthStages)[number];
export type VisitorSpecies = (typeof GameConfig.visitorSpecies)[number];
