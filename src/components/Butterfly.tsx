import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { AnimationTimings, SpringConfig } from '../constants/animations';
import { VisitorSpecies } from '../constants/gameConfig';

interface VisitorProps {
  species: VisitorSpecies;
  greeted: boolean;
  onGreet: () => void;
}

/**
 * Renders a butterfly or ladybug that flutters/wobbles in place and can be
 * tapped to "greet" it for a bonus sticker. Uses simple vector shapes
 * (no image/emoji assets) so it renders identically across platforms.
 */
export function Butterfly({ species, greeted, onGreet }: VisitorProps) {
  const entrance = useSharedValue(0);
  const flutter = useSharedValue(0);
  const tapScale = useSharedValue(1);

  useEffect(() => {
    entrance.value = withSpring(1, SpringConfig.bouncy);
    flutter.value = withRepeat(
      withSequence(
        withTiming(1, { duration: AnimationTimings.visitorFlutterLoop / 2, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: AnimationTimings.visitorFlutterLoop / 2, easing: Easing.inOut(Easing.sin) })
      ),
      -1
    );
  }, []);

  const handlePress = () => {
    if (greeted) return;
    tapScale.value = withSequence(
      withTiming(1.3, { duration: 140 }),
      withSpring(1, SpringConfig.bouncy)
    );
    onGreet();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: entrance.value * (greeted ? 0.5 : 1),
    transform: [
      { translateY: -flutter.value * 12 + (1 - entrance.value) * 20 },
      { scale: entrance.value * tapScale.value },
    ],
  }));

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`A friendly ${species} appeared. Tap to greet it.`}
      hitSlop={16}
      style={styles.touchArea}
    >
      <Animated.View style={animatedStyle}>
        {species === 'butterfly' ? <ButterflyShape /> : <LadybugShape />}
      </Animated.View>
    </Pressable>
  );
}

function ButterflyShape() {
  return (
    <View style={styles.creature}>
      <View style={[styles.wing, styles.wingLeftTop]} />
      <View style={[styles.wing, styles.wingLeftBottom]} />
      <View style={[styles.wing, styles.wingRightTop]} />
      <View style={[styles.wing, styles.wingRightBottom]} />
      <View style={styles.body} />
    </View>
  );
}

function LadybugShape() {
  return (
    <View style={styles.creature}>
      <View style={styles.ladybugBody}>
        <View style={styles.ladybugHead} />
        <View style={styles.ladybugSpotLeft} />
        <View style={styles.ladybugSpotRight} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    minWidth: 60,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creature: {
    width: 44,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wing: {
    position: 'absolute',
    width: 18,
    height: 22,
    backgroundColor: Colors.petalPurple,
    borderRadius: 12,
  },
  wingLeftTop: { left: 2, top: 0, transform: [{ rotate: '-15deg' }] },
  wingLeftBottom: { left: 2, top: 12, transform: [{ rotate: '15deg' }], backgroundColor: Colors.petalPink },
  wingRightTop: { right: 2, top: 0, transform: [{ rotate: '15deg' }] },
  wingRightBottom: { right: 2, top: 12, transform: [{ rotate: '-15deg' }], backgroundColor: Colors.petalPink },
  body: {
    width: 5,
    height: 26,
    backgroundColor: Colors.textDark,
    borderRadius: 3,
  },
  ladybugBody: {
    width: 32,
    height: 26,
    borderRadius: 16,
    backgroundColor: Colors.petalRed,
    alignItems: 'center',
  },
  ladybugHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.textDark,
    marginTop: -4,
  },
  ladybugSpotLeft: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textDark,
    top: 12,
    left: 7,
  },
  ladybugSpotRight: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textDark,
    top: 12,
    right: 7,
  },
});
