import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { GameConfig } from '../constants/gameConfig';
import { SpringConfig } from '../constants/animations';

interface ProgressBarProps {
  starsCollected: number;
}

/**
 * Visual star-progress tracker (e.g. ★★★☆☆). Designed to be read at a
 * glance by a pre-numerate child — filled stars = progress made.
 */
export function ProgressBar({ starsCollected }: ProgressBarProps) {
  return (
    <View style={styles.row} accessibilityLabel={`${starsCollected} of ${GameConfig.flowersToComplete} stars collected`}>
      {Array.from({ length: GameConfig.flowersToComplete }).map((_, i) => (
        <StarSlot key={i} filled={i < starsCollected} />
      ))}
    </View>
  );
}

function StarSlot({ filled }: { filled: boolean }) {
  const scale = useSharedValue(filled ? 1 : 0.85);

  useEffect(() => {
    if (filled) {
      scale.value = withSpring(1.15, SpringConfig.bouncy, () => {
        scale.value = withSpring(1, SpringConfig.gentle);
      });
    }
  }, [filled]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.starWrap, animatedStyle]}>
      <View
        style={[
          styles.star,
          { backgroundColor: filled ? Colors.progressFilled : Colors.progressEmpty },
        ]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    paddingVertical: 8,
  },
  starWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  star: {
    width: 28,
    height: 28,
    borderRadius: 8,
    transform: [{ rotate: '45deg' }],
  },
});
