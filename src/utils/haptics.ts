import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * Thin wrapper around expo-haptics.
 * All calls are fire-and-forget and wrapped in try/catch so a device
 * without haptic support (or web) never crashes or blocks gameplay —
 * haptics enhance the experience but are never required for it to work.
 */

const safeHaptic = (fn: () => Promise<void>) => {
  if (Platform.OS === 'web') return;
  fn().catch(() => {
    // Silently ignore — haptics are a "nice to have" enhancement only.
  });
};

export const haptics = {
  /** Light tap — used for planting, watering, general taps. */
  light: () => safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),

  /** Medium tap — used for growth-stage transitions. */
  medium: () => safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),

  /** Strong tap — used for bloom moment. */
  heavy: () => safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)),

  /** Success buzz — used for star awarded / visitor greeted. */
  success: () => safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),

  /** Celebration buzz — used at full garden completion. */
  celebration: () => {
    safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
    setTimeout(() => {
      safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
    }, 180);
  },
};
