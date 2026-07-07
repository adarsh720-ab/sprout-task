/**
 * Child-friendly color palette for Magic Garden Pop.
 * Bright, saturated, high-contrast pastels — easy for young children to
 * distinguish and pleasant to look at for extended play sessions.
 */

export const Colors = {
  // Backgrounds
  skyTop: '#BFEAF5',
  skyBottom: '#FFF8E7',
  soil: '#8D6E63',
  soilDark: '#6D4C41',

  // Core palette
  leafGreen: '#66BB6A',
  leafGreenDark: '#43A047',
  sunYellow: '#FFD54F',
  sunOrange: '#FFA726',
  skyBlue: '#4FC3F7',
  petalPink: '#F48FB1',
  petalPurple: '#BA68C8',
  petalRed: '#EF5350',
  petalWhite: '#FFFFFF',

  // Accents / feedback
  starGold: '#FFC107',
  sparkleWhite: '#FFFFFF',
  successGreen: '#4CAF50',
  encourageBlue: '#42A5F5',

  // UI
  cardBackground: '#FFFFFF',
  textDark: '#3E2723',
  textMuted: '#795548',
  buttonPrimary: '#66BB6A',
  buttonPrimaryPressed: '#4CAF50',
  shadow: 'rgba(62, 39, 35, 0.15)',
  overlay: 'rgba(62, 39, 35, 0.55)',

  // Progress bar
  progressEmpty: '#E0E0E0',
  progressFilled: '#FFC107',
};

/** Rotating flower color sets, cycled each time a new flower is planted. */
export const FlowerPalettes: { petal: string; center: string }[] = [
  { petal: Colors.petalPink, center: Colors.sunYellow },
  { petal: Colors.petalPurple, center: Colors.sunOrange },
  { petal: Colors.petalRed, center: Colors.sunYellow },
  { petal: Colors.petalWhite, center: Colors.sunOrange },
  { petal: Colors.skyBlue, center: Colors.sunYellow },
];
