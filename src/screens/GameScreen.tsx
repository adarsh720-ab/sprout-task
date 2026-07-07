import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GardenBed } from '../components/GardenBed';
import { Seed } from '../components/Seed';
import { ProgressBar } from '../components/ProgressBar';
import { StarBurst } from '../components/StarBurst';
import { Butterfly } from '../components/Butterfly';
import { CharacterGuide } from '../components/CharacterGuide';
import { CelebrationModal } from '../components/CelebrationModal';

import { useGameState } from '../hooks/useGameState';
import { useSound } from '../hooks/useSound';
import { haptics } from '../utils/haptics';
import { Colors } from '../constants/colors';
import { GrowthStage } from '../constants/gameConfig';

const STAGE_MESSAGES: Record<GrowthStage, string> = {
  seed: 'Tap the seed to plant it!',
  sprout: "It's sprouting! Keep going!",
  bud: 'A bud is forming — almost there!',
  flower: 'Beautiful! You did it!',
};

export function GameScreen() {
  const { state, tapFlower, greetVisitor, advanceToNextFlower, resetGarden } = useGameState();
  const { play } = useSound();

  const [showBurst, setShowBurst] = useState(false);
  const [message, setMessage] = useState(STAGE_MESSAGES.seed);

  // Advance the message whenever the flower's stage changes.
  useEffect(() => {
    if (!state.flower.bloomed) {
      setMessage(STAGE_MESSAGES[state.flower.stage]);
    }
  }, [state.flower.stage, state.flower.bloomed]);

  const handleSeedTap = useCallback(() => {
    const { justBloomed, stageAdvanced } = tapFlower();

    haptics.light();
    play('tapPop');

    if (stageAdvanced && !justBloomed) {
      play('growWhoosh');
      haptics.medium();
    }

    if (justBloomed) {
      haptics.heavy();
      play('bloomSparkle');
      setMessage(STAGE_MESSAGES.flower);
      setShowBurst(true);
    }
  }, [tapFlower, play]);

  const handleBurstComplete = useCallback(() => {
    setShowBurst(false);
    play('starCollect');
    haptics.success();

    // If no visitor appeared, move on automatically after a short beat so
    // the loop doesn't stall waiting for an interaction that isn't coming.
    if (!state.visitor.visible) {
      setTimeout(() => {
        advanceToNextFlower();
        setMessage('A new seed is ready — tap to plant!');
      }, 500);
    } else {
      setMessage('Ooh, a visitor! Say hello!');
    }
  }, [state.visitor.visible, advanceToNextFlower, play]);

  const handleGreetVisitor = useCallback(() => {
    greetVisitor();
    haptics.success();
    play('starCollect');
    setMessage('New friend made! 🎉');

    setTimeout(() => {
      advanceToNextFlower();
      setMessage('A new seed is ready — tap to plant!');
    }, 700);
  }, [greetVisitor, advanceToNextFlower, play]);

  const handlePlayAgain = useCallback(() => {
    resetGarden();
    setMessage(STAGE_MESSAGES.seed);
  }, [resetGarden]);

  // Celebration sounds/haptics fire once when isComplete flips true.
  useEffect(() => {
    if (state.isComplete) {
      play('celebrationFanfare');
      haptics.celebration();
      setTimeout(() => {
        play('badgeUnlock');
      }, 500);
    }
  }, [state.isComplete, play]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <GardenBed bloomedHistory={state.flowerHistory}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <ProgressBar starsCollected={state.starsCollected} />
        </SafeAreaView>

        <View style={styles.centerStage}>
          <CharacterGuide message={message} />

          <View style={styles.plantArea}>
            <Seed
              stage={state.flower.stage}
              paletteIndex={state.flower.paletteIndex}
              onTap={handleSeedTap}
              disabled={state.flower.bloomed || state.isComplete}
            />
            {showBurst && <StarBurst onComplete={handleBurstComplete} />}
          </View>

          <View style={styles.visitorArea}>
            {state.visitor.visible && state.visitor.species && (
              <Butterfly
                species={state.visitor.species}
                greeted={state.visitor.greeted}
                onGreet={handleGreetVisitor}
              />
            )}
          </View>
        </View>
      </GardenBed>

      <CelebrationModal visible={state.isComplete} onPlayAgain={handlePlayAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.skyTop,
  },
  safeArea: {
    paddingTop: (RNStatusBar.currentHeight ?? 0) > 0 ? 4 : 8,
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 24,
  },
  plantArea: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    minHeight: 140,
  },
  visitorArea: {
    minHeight: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
