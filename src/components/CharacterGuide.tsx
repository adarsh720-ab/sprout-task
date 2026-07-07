import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../constants/colors';
import { AnimationTimings } from '../constants/animations';

interface CharacterGuideProps {
  message: string;
}

/**
 * A simple friendly mascot (drawn with vector shapes) that gently bobs and
 * displays encouraging messages in a speech bubble. Provides the
 * "caregiver-like anchor" described in the Task 1 design doc.
 */
export function CharacterGuide({ message }: CharacterGuideProps) {
  const bob = useSharedValue(0);
  const [displayMessage, setDisplayMessage] = useState(message);
  const messageOpacity = useSharedValue(1);

  useEffect(() => {
    bob.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: AnimationTimings.characterBob / 2, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: AnimationTimings.characterBob / 2, easing: Easing.inOut(Easing.sin) })
      ),
      -1
    );
  }, []);

  useEffect(() => {
    messageOpacity.value = withTiming(0, { duration: AnimationTimings.characterMessageFade / 2 }, () => {
      messageOpacity.value = withTiming(1, { duration: AnimationTimings.characterMessageFade / 2 });
    });
    const t = setTimeout(() => setDisplayMessage(message), AnimationTimings.characterMessageFade / 2);
    return () => clearTimeout(t);
  }, [message]);

  const bobStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bob.value }],
  }));

  const messageStyle = useAnimatedStyle(() => ({
    opacity: messageOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bubble, messageStyle]}>
        <Text style={styles.bubbleText}>{displayMessage}</Text>
      </Animated.View>
      <Animated.View style={[styles.characterWrap, bobStyle]}>
        <View style={styles.head}>
          <View style={styles.eyeLeft} />
          <View style={styles.eyeRight} />
          <View style={styles.smile} />
        </View>
        <View style={styles.leafHat} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  bubble: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 6,
    maxWidth: 240,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  bubbleText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textDark,
    textAlign: 'center',
  },
  characterWrap: {
    alignItems: 'center',
  },
  head: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.sunYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeLeft: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textDark,
    left: 16,
    top: 22,
  },
  eyeRight: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textDark,
    right: 16,
    top: 22,
  },
  smile: {
    position: 'absolute',
    width: 20,
    height: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 2.5,
    borderColor: Colors.textDark,
    borderTopWidth: 0,
    top: 30,
  },
  leafHat: {
    position: 'absolute',
    top: -8,
    width: 22,
    height: 14,
    backgroundColor: Colors.leafGreen,
    borderRadius: 10,
    transform: [{ rotate: '-15deg' }],
  },
});
