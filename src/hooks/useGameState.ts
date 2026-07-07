import { useCallback, useState } from 'react';
import { GameConfig, GrowthStage, VisitorSpecies } from '../constants/gameConfig';
import { FlowerPalettes } from '../constants/colors';

export interface FlowerState {
  id: number;
  stage: GrowthStage;
  tapCount: number;
  paletteIndex: number;
  bloomed: boolean;
}

export interface VisitorState {
  visible: boolean;
  species: VisitorSpecies | null;
  greeted: boolean;
}

export interface GameState {
  flower: FlowerState;
  starsCollected: number;
  visitor: VisitorState;
  isComplete: boolean;
  flowerHistory: number[]; // palette indices of completed blooms, for the garden bed
}

const createFlower = (id: number, paletteIndex: number): FlowerState => ({
  id,
  stage: 'seed',
  tapCount: 0,
  paletteIndex,
  bloomed: false,
});

const initialState = (): GameState => ({
  flower: createFlower(0, 0),
  starsCollected: 0,
  visitor: { visible: false, species: null, greeted: false },
  isComplete: false,
  flowerHistory: [],
});

/**
 * Central game-state reducer-style hook for the Magic Garden Pop loop.
 *
 * Flow: tap seed repeatedly -> stage advances (seed -> sprout -> bud -> flower)
 * -> on final tap, flower "blooms", a star is awarded, and a visitor may
 * appear -> tapping the visitor greets it -> next flower begins, until
 * `flowersToComplete` blooms fill the garden -> celebration.
 */
export function useGameState() {
  const [state, setState] = useState<GameState>(initialState());

  const pickPalette = useCallback((excludeIndex: number) => {
    if (FlowerPalettes.length <= 1) return 0;
    let idx = excludeIndex;
    while (idx === excludeIndex) {
      idx = Math.floor(Math.random() * FlowerPalettes.length);
    }
    return idx;
  }, []);

  /** Called on every tap of the active seed/sprout/bud/flower. */
  const tapFlower = useCallback((): { justBloomed: boolean; stageAdvanced: boolean } => {
    let justBloomed = false;
    let stageAdvanced = false;

    setState((prev) => {
      if (prev.flower.bloomed || prev.isComplete) return prev;

      const newTapCount = prev.flower.tapCount + 1;
      const stages = GameConfig.growthStages;
      const stageIndex = Math.min(
        Math.floor((newTapCount / GameConfig.tapsPerFlower) * (stages.length - 1)),
        stages.length - 1
      );
      const newStage = stages[stageIndex];
      stageAdvanced = newStage !== prev.flower.stage;

      const isFinalTap = newTapCount >= GameConfig.tapsPerFlower;
      justBloomed = isFinalTap;

      let visitor = prev.visitor;
      if (isFinalTap && Math.random() < GameConfig.visitorChance) {
        const species =
          GameConfig.visitorSpecies[Math.floor(Math.random() * GameConfig.visitorSpecies.length)];
        visitor = { visible: true, species, greeted: false };
      }

      return {
        ...prev,
        flower: {
          ...prev.flower,
          tapCount: newTapCount,
          stage: isFinalTap ? 'flower' : newStage,
          bloomed: isFinalTap,
        },
        starsCollected: isFinalTap ? prev.starsCollected + 1 : prev.starsCollected,
        visitor,
      };
    });

    return { justBloomed, stageAdvanced };
  }, []);

  /** Called when the child taps a visible surprise visitor. */
  const greetVisitor = useCallback(() => {
    setState((prev) => {
      if (!prev.visitor.visible || prev.visitor.greeted) return prev;
      return {
        ...prev,
        visitor: { ...prev.visitor, greeted: true },
      };
    });
  }, []);

  /** Advances to the next flower slot, or completes the garden. */
  const advanceToNextFlower = useCallback(() => {
    setState((prev) => {
      const newHistory = [...prev.flowerHistory, prev.flower.paletteIndex];
      const complete = newHistory.length >= GameConfig.flowersToComplete;

      if (complete) {
        return {
          ...prev,
          flowerHistory: newHistory,
          isComplete: true,
          visitor: { visible: false, species: null, greeted: false },
        };
      }

      return {
        ...prev,
        flower: createFlower(prev.flower.id + 1, pickPalette(prev.flower.paletteIndex)),
        flowerHistory: newHistory,
        visitor: { visible: false, species: null, greeted: false },
      };
    });
  }, [pickPalette]);

  /** "Plant Again!" — resets the whole garden for a new session. */
  const resetGarden = useCallback(() => {
    setState(initialState());
  }, []);

  return {
    state,
    tapFlower,
    greetVisitor,
    advanceToNextFlower,
    resetGarden,
  };
}
