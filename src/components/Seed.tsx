import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, FlowerPalettes } from '../constants/colors';
import { AnimationTimings, SpringConfig } from '../constants/animations';
import { GameConfig, GrowthStage } from '../constants/gameConfig';

interface SeedProps {
  stage: GrowthStage;
  paletteIndex: number;
  onTap: () => void;
  disabled?: boolean;
}

/**
 * The single tappable garden element. Renders a different visual per growth
 * stage (seed -> sprout -> bud -> flower) and plays a wiggle+bounce
 * animation on every tap. Touch target meets GameConfig.minTouchTargetSize
 * for small fingers.
 */
export function Seed({ stage, paletteIndex, onTap, disabled }: SeedProps) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const bounce = useSharedValue(0);
  const palette = FlowerPalettes[paletteIndex % FlowerPalettes.length];

  useEffect(() => {
    // Small celebratory bounce whenever the growth stage changes.
    bounce.value = withSequence(
      withTiming(-14, { duration: AnimationTimings.growthBounce / 2, easing: Easing.out(Easing.quad) }),
      withSpring(0, SpringConfig.bouncy)
    );
  }, [stage]);

  const handlePressIn = () => {
    scale.value = withTiming(0.88, { duration: AnimationTimings.tapScaleDown });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, SpringConfig.bouncy);
    rotation.value = withSequence(
      withTiming(-8, { duration: AnimationTimings.tapWiggle / 4 }),
      withTiming(8, { duration: AnimationTimings.tapWiggle / 2 }),
      withTiming(0, { duration: AnimationTimings.tapWiggle / 4 })
    );
  };

  const handlePress = () => {
    if (disabled) return;
    onTap();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: bounce.value },
      { scale: scale.value },
      { rotateZ: `${rotation.value}deg` },
    ],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Garden plant, currently a ${stage}. Tap to help it grow.`}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      hitSlop={12}
      style={styles.touchTarget}
    >
      <Animated.View style={[styles.visual, animatedStyle]}>
        <StageVisual stage={stage} petalColor={palette.petal} centerColor={palette.center} />
      </Animated.View>
    </Pressable>
  );
}

function StageVisual({
  stage,
  petalColor,
  centerColor,
}: {
  stage: GrowthStage;
  petalColor: string;
  centerColor: string;
}) {
  switch (stage) {
    case 'seed':
      return (
        <View style={[styles.seedDot, { backgroundColor: Colors.soilDark }]} />
      );
    case 'sprout':
      return (
        <View style={styles.sproutWrap}>
          <View style={[styles.stem, { height: 22 }]} />
          <View style={[styles.leaf, styles.leafLeft]} />
          <View style={[styles.leaf, styles.leafRight]} />
        </View>
      );
    case 'bud':
      return (
        <View style={styles.sproutWrap}>
          <View style={[styles.stem, { height: 34 }]} />
          <View style={[styles.bud, { backgroundColor: petalColor }]} />
        </View>
      );
    case 'flower':
    default:
      return (
        <View style={styles.sproutWrap}>
          <View style={[styles.stem, { height: 40 }]} />
          <View style={styles.flowerHead}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <View
                key={deg}
                style={[
                  styles.petal,
                  {
                    backgroundColor: petalColor,
                    transform: [
                      { rotate: `${deg}deg` },
                      { translateY: -16 },
                    ],
                  },
                ]}
              />
            ))}
            <View style={[styles.flowerCenter, { backgroundColor: centerColor }]} />
          </View>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  touchTarget: {
    minWidth: GameConfig.minTouchTargetSize,
    minHeight: GameConfig.minTouchTargetSize,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  visual: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  seedDot: {
    width: 18,
    height: 14,
    borderRadius: 9,
  },
  sproutWrap: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  stem: {
    width: 6,
    backgroundColor: Colors.leafGreenDark,
    borderRadius: 3,
  },
  leaf: {
    position: 'absolute',
    width: 22,
    height: 12,
    backgroundColor: Colors.leafGreen,
    borderRadius: 10,
    bottom: 10,
  },
  leafLeft: {
    left: -14,
    transform: [{ rotate: '-25deg' }],
  },
  leafRight: {
    right: -14,
    transform: [{ rotate: '25deg' }],
  },
  bud: {
    position: 'absolute',
    top: -14,
    width: 26,
    height: 30,
    borderRadius: 14,
  },
  flowerHead: {
    position: 'absolute',
    top: -34,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petal: {
    position: 'absolute',
    width: 22,
    height: 30,
    borderRadius: 12,
  },
  flowerCenter: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
  },
});
