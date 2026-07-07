"""
Synthesizes small, lightweight sound effects for Magic Garden Pop.

These are procedurally generated (pure sine/noise synthesis via NumPy) so the
project ships with zero external/copyrighted audio dependencies and does not
require reviewers to download anything. They are simple placeholder SFX;
swap in richer licensed assets (e.g. from Pixabay Audio or Mixkit, both of
which offer royalty-free SFX) later if desired — see README for details.
"""
import numpy as np
import wave
import struct
import os

SAMPLE_RATE = 22050
OUT_DIR = os.path.join(os.path.dirname(__file__), "sounds")
os.makedirs(OUT_DIR, exist_ok=True)


def envelope(n, attack=0.05, release=0.3):
    """Simple attack/release envelope to avoid clicks."""
    env = np.ones(n)
    a = int(n * attack)
    r = int(n * release)
    if a > 0:
        env[:a] = np.linspace(0, 1, a)
    if r > 0:
        env[-r:] = np.linspace(1, 0, r)
    return env


def tone(freq, duration, sample_rate=SAMPLE_RATE, wave_type="sine"):
    t = np.linspace(0, duration, int(sample_rate * duration), False)
    if wave_type == "sine":
        wave_data = np.sin(freq * t * 2 * np.pi)
    elif wave_type == "triangle":
        wave_data = 2 * np.abs(2 * (t * freq - np.floor(t * freq + 0.5))) - 1
    else:
        wave_data = np.sin(freq * t * 2 * np.pi)
    return wave_data


def save_wav(filename, samples, sample_rate=SAMPLE_RATE):
    samples = np.clip(samples, -1, 1)
    audio = (samples * 32767).astype(np.int16)
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(sample_rate)
        f.writeframes(audio.tobytes())
    print(f"Wrote {path} ({len(samples)/sample_rate:.2f}s)")


def make_tap_pop():
    """Short, cheerful 'pop' for tap feedback."""
    d = 0.12
    freq_sweep = np.linspace(600, 1200, int(SAMPLE_RATE * d))
    t = np.linspace(0, d, int(SAMPLE_RATE * d), False)
    wave_data = np.sin(2 * np.pi * freq_sweep * t)
    wave_data *= envelope(len(wave_data), attack=0.02, release=0.6)
    save_wav("tap_pop.wav", wave_data * 0.5)


def make_grow_whoosh():
    """Rising whoosh for growth-stage transitions."""
    d = 0.35
    t = np.linspace(0, d, int(SAMPLE_RATE * d), False)
    freq = np.linspace(300, 900, len(t))
    wave_data = np.sin(2 * np.pi * freq * t)
    noise = np.random.normal(0, 0.05, len(t))
    wave_data = wave_data * 0.8 + noise
    wave_data *= envelope(len(wave_data), attack=0.1, release=0.5)
    save_wav("grow_whoosh.wav", wave_data * 0.4)


def make_bloom_sparkle():
    """Bright ascending arpeggio for bloom / sparkle moments."""
    notes = [523.25, 659.25, 783.99, 1046.50]  # C5 E5 G5 C6
    d_each = 0.09
    segments = []
    for f in notes:
        seg = tone(f, d_each, wave_type="sine")
        seg *= envelope(len(seg), attack=0.05, release=0.5)
        segments.append(seg)
    wave_data = np.concatenate(segments)
    save_wav("bloom_sparkle.wav", wave_data * 0.45)


def make_star_collect():
    """Quick shimmering chime for star collection."""
    notes = [880.0, 1108.73, 1318.51]  # A5 C#6 E6
    d_each = 0.11
    segments = []
    for f in notes:
        seg = tone(f, d_each, wave_type="sine")
        seg *= envelope(len(seg), attack=0.02, release=0.7)
        segments.append(seg * 0.5)
    wave_data = np.concatenate(segments)
    save_wav("star_collect.wav", wave_data * 0.5)


def make_celebration_fanfare():
    """Short triumphant fanfare for full-garden celebration."""
    melody = [523.25, 523.25, 659.25, 783.99, 1046.50]  # C C E G C(oct)
    durations = [0.12, 0.12, 0.12, 0.12, 0.35]
    segments = []
    for f, d in zip(melody, durations):
        seg = tone(f, d, wave_type="triangle")
        seg *= envelope(len(seg), attack=0.03, release=0.4)
        segments.append(seg)
    wave_data = np.concatenate(segments)
    save_wav("celebration_fanfare.wav", wave_data * 0.5)


def make_badge_unlock():
    """Warm two-tone 'unlock' chime for badge awards."""
    notes = [659.25, 987.77]  # E5, B5
    d_each = 0.18
    segments = []
    for f in notes:
        seg = tone(f, d_each, wave_type="sine")
        seg *= envelope(len(seg), attack=0.02, release=0.6)
        segments.append(seg)
    wave_data = np.concatenate(segments)
    save_wav("badge_unlock.wav", wave_data * 0.5)


if __name__ == "__main__":
    make_tap_pop()
    make_grow_whoosh()
    make_bloom_sparkle()
    make_star_collect()
    make_celebration_fanfare()
    make_badge_unlock()
    print("All sound effects generated.")
