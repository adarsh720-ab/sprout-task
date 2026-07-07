import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, FlowerPalettes } from '../constants/colors';

interface GardenBedProps {
  /** Palette indices of already-bloomed flowers, rendered small along the bed. */
  bloomedHistory: number[];
  children: React.ReactNode;
}

/**
 * Full-screen garden background: sky gradient + soil strip. Renders small
 * "already bloomed" flowers along the soil so the child can see the garden
 * visibly filling up — this doubles as the concrete progress indicator
 * described in the Task 1 design doc.
 */
export function GardenBed({ bloomedHistory, children }: GardenBedProps) {
  return (
    <LinearGradient
      colors={[Colors.skyTop, Colors.skyBottom]}
      style={styles.sky}
    >
      <View style={styles.stageArea}>{children}</View>

      <View style={styles.soilStrip}>
        <View style={styles.bloomedRow}>
          {bloomedHistory.map((paletteIndex, i) => {
            const palette = FlowerPalettes[paletteIndex % FlowerPalettes.length];
            return (
              <View key={i} style={styles.miniFlower}>
                <View style={[styles.miniPetal, { backgroundColor: palette.petal }]} />
                <View style={[styles.miniCenter, { backgroundColor: palette.center }]} />
              </View>
            );
          })}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  sky: {
    flex: 1,
  },
  stageArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  soilStrip: {
    height: 90,
    backgroundColor: Colors.soil,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 16,
    paddingTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  bloomedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  miniFlower: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniPetal: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    opacity: 0.9,
  },
  miniCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
