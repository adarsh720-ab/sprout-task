import { useCallback, useEffect, useRef, useState } from 'react';
import { Audio, AVPlaybackSource } from 'expo-av';

export type SoundName =
  | 'tapPop'
  | 'growWhoosh'
  | 'bloomSparkle'
  | 'starCollect'
  | 'celebrationFanfare'
  | 'badgeUnlock';

// Bundled locally — no network or download required to demo the app.
const SOUND_SOURCES: Record<SoundName, AVPlaybackSource> = {
  tapPop: require('../../assets/sounds/tap_pop.wav'),
  growWhoosh: require('../../assets/sounds/grow_whoosh.wav'),
  bloomSparkle: require('../../assets/sounds/bloom_sparkle.wav'),
  starCollect: require('../../assets/sounds/star_collect.wav'),
  celebrationFanfare: require('../../assets/sounds/celebration_fanfare.wav'),
  badgeUnlock: require('../../assets/sounds/badge_unlock.wav'),
};

/**
 * Loads and plays short SFX.
 *
 * Design principle: sound is an *enhancement*, never a dependency. If audio
 * fails to load (missing file, unsupported platform/simulator, permissions
 * issue, etc.) every function here silently no-ops so gameplay is completely
 * unaffected. `soundEnabled` reflects whether audio successfully initialized,
 * so the UI can optionally show a muted indicator — it never blocks input.
 */
export function useSound() {
  const soundsRef = useRef<Partial<Record<SoundName, Audio.Sound>>>({});
  const [soundEnabled, setSoundEnabled] = useState(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    let loadedCount = 0;

    const loadAll = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });
      } catch {
        // If even the audio mode fails to set, we still attempt to load
        // individual sounds below — some platforms tolerate this fine.
      }

      const entries = Object.entries(SOUND_SOURCES) as [SoundName, AVPlaybackSource][];

      await Promise.all(
        entries.map(async ([name, source]) => {
          try {
            const { sound } = await Audio.Sound.createAsync(source, { volume: 0.8 });
            if (!isMountedRef.current) {
              sound.unloadAsync().catch(() => {});
              return;
            }
            soundsRef.current[name] = sound;
            loadedCount += 1;
          } catch {
            // Missing/broken asset — game continues silently for this SFX.
          }
        })
      );

      if (isMountedRef.current) {
        setSoundEnabled(loadedCount > 0);
      }
    };

    loadAll();

    return () => {
      isMountedRef.current = false;
      Object.values(soundsRef.current).forEach((sound) => {
        sound?.unloadAsync().catch(() => {});
      });
    };
  }, []);

  const play = useCallback((name: SoundName) => {
    const sound = soundsRef.current[name];
    if (!sound) return; // Not loaded — fail silently, gameplay unaffected.
    (async () => {
      try {
        await sound.setPositionAsync(0);
        await sound.playAsync();
      } catch {
        // Playback failure — ignore, never throw into the UI thread.
      }
    })();
  }, []);

  return { play, soundEnabled };
}
