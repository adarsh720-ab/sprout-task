import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { AnimationTimings } from '../constants/animations';

interface StarBurstProps {
  onComplete: () => void;
}

const PARTICLE_COUNT = 8;

/**
 * A short burst of star particles radiating outward, played once when a
 * flower blooms. Calls onComplete when finished so the parent can advance
 * game state / clean up the overlay.
 */
export function StarBurst({ onComplete }: StarBurstProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(
      1,
      { duration: AnimationTimings.starBurstDuration, easing: Easing.out(Easing.cubic) },
      (finished) => {
        if (finished) runOnJS(onComplete)();
      }
    );
  }, []);

  return (
    <>
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <Particle key={i} index={i} progress={progress} />
      ))}
    </>
  );
}

function Particle({ index, progress }: { index: number; progress: SharedValue<number> }) {
  const angle = (index / PARTICLE_COUNT) * Math.PI * 2;
  const distance = 70;

  const animatedStyle = useAnimatedStyle(() => {
    const dx = Math.cos(angle) * distance * progress.value;
    const dy = Math.sin(angle) * distance * progress.value;
    const opacity = 1 - progress.value;
    const scale = 1 - progress.value * 0.4;
    return {
      transform: [{ translateX: dx }, { translateY: dy }, { scale }],
      opacity,
    };
  });

  return <Animated.View style={[styles.particle, animatedStyle]} />;
}

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 4,
    backgroundColor: Colors.starGold,
    transform: [{ rotate: '45deg' }],
  },
});
