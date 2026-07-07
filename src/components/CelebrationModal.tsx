import React, { useEffect } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { AnimationTimings } from '../constants/animations';

interface CelebrationModalProps {
  visible: boolean;
  onPlayAgain: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CONFETTI_COUNT = 24;
const CONFETTI_COLORS = [
  Colors.starGold,
  Colors.petalPink,
  Colors.skyBlue,
  Colors.leafGreen,
  Colors.petalPurple,
];

/**
 * Full-screen celebration shown when the garden is complete: confetti fall,
 * a dancing character, and a "Plant Again!" button to reset the loop.
 */
export function CelebrationModal({ visible, onPlayAgain }: CelebrationModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        {visible &&
          Array.from({ length: CONFETTI_COUNT }).map((_, i) => <ConfettiPiece key={i} index={i} />)}

        <View style={styles.card}>
          <DancingCharacter />
          <Text style={styles.title}>Garden Complete!</Text>
          <Text style={styles.subtitle}>You grew a beautiful garden. 🌟</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🏅 New Badge Earned</Text>
          </View>
          <Pressable
            onPress={onPlayAgain}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Plant Again"
          >
            <Text style={styles.buttonText}>Plant Again!</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function DancingCharacter() {
  const rotate = useSharedValue(0);

  useEffect(() => {
    rotate.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: AnimationTimings.celebrationCharacterDance / 4, easing: Easing.inOut(Easing.sin) }),
        withTiming(10, { duration: AnimationTimings.celebrationCharacterDance / 2, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: AnimationTimings.celebrationCharacterDance / 4, easing: Easing.inOut(Easing.sin) })
      ),
      -1
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotate.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.character, style]}>
      <View style={styles.characterHead}>
        <View style={styles.characterEyeLeft} />
        <View style={styles.characterEyeRight} />
        <View style={styles.characterSmile} />
      </View>
    </Animated.View>
  );
}

function ConfettiPiece({ index }: { index: number }) {
  const fall = useSharedValue(0);
  const startX = (index * (SCREEN_WIDTH / CONFETTI_COUNT)) + Math.random() * 20 - 10;
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  const delay = Math.random() * 400;
  const rotationDir = index % 2 === 0 ? 1 : -1;

  useEffect(() => {
    fall.value = withDelay(
      delay,
      withTiming(1, { duration: AnimationTimings.confettiDuration, easing: Easing.linear })
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: fall.value * 700 - 40 },
      { translateX: Math.sin(fall.value * 6) * 18 },
      { rotateZ: `${fall.value * 360 * rotationDir}deg` },
    ],
    opacity: 1 - fall.value * 0.3,
  }));

  return (
    <Animated.View
      style={[
        styles.confetti,
        { left: startX, backgroundColor: color },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confetti: {
    position: 'absolute',
    top: 0,
    width: 10,
    height: 10,
    borderRadius: 2,
  },
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 28,
    alignItems: 'center',
    width: '82%',
    maxWidth: 340,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  character: {
    marginBottom: 12,
  },
  characterHead: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.sunYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  characterEyeLeft: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textDark,
    left: 20,
    top: 28,
  },
  characterEyeRight: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textDark,
    right: 20,
    top: 28,
  },
  characterSmile: {
    position: 'absolute',
    width: 28,
    height: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    borderWidth: 3,
    borderColor: Colors.textDark,
    borderTopWidth: 0,
    top: 38,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginBottom: 14,
  },
  badge: {
    backgroundColor: Colors.sunYellow,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 20,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  button: {
    backgroundColor: Colors.buttonPrimary,
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 32,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: Colors.buttonPrimaryPressed,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
