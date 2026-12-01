#!/usr/bin/env python3
"""Generate the two original, deterministic master comparison clips."""

from __future__ import annotations

import math
import random
import struct
import wave
from pathlib import Path


SAMPLE_RATE = 22_050
DURATION = 10.0
OUTPUT = Path(__file__).resolve().parent.parent / "assets" / "audio"


def envelope(time: float, start: float, duration: float, attack: float = 0.025) -> float:
    if time < start or time >= start + duration:
        return 0.0
    local = time - start
    release = max(0.0, 1.0 - local / duration)
    return min(1.0, local / attack) * release**1.4


def add_tone(
    samples: list[float],
    frequency: float,
    start: float,
    duration: float,
    volume: float,
    harmonics: tuple[tuple[float, float], ...] = ((1.0, 1.0),),
) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + duration) * SAMPLE_RATE))
    for index in range(begin, end):
        time = index / SAMPLE_RATE
        strength = envelope(time, start, duration)
        value = sum(
            math.sin(2 * math.pi * frequency * multiplier * time) * weight
            for multiplier, weight in harmonics
        )
        samples[index] += value * strength * volume


def add_kick(samples: list[float], start: float) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + 0.24) * SAMPLE_RATE))
    for index in range(begin, end):
        time = index / SAMPLE_RATE - start
        decay = math.exp(-time * 18)
        frequency = 52 + 48 * math.exp(-time * 26)
        samples[index] += math.sin(2 * math.pi * frequency * time) * decay * 0.24


def add_hat(samples: list[float], start: float, rng: random.Random) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + 0.055) * SAMPLE_RATE))
    previous = 0.0
    for index in range(begin, end):
        decay = math.exp(-((index / SAMPLE_RATE) - start) * 58)
        raw = rng.uniform(-1, 1)
        high = raw - previous * 0.68
        previous = raw
        samples[index] += high * decay * 0.035


def base_arrangement() -> list[float]:
    samples = [0.0] * int(SAMPLE_RATE * DURATION)
    rng = random.Random(707)
    chord_roots = [261.63, 220.00, 174.61, 196.00]
    chord_shapes = [(1.0, 1.25, 1.5), (1.0, 1.2, 1.5), (1.0, 1.26, 1.5), (1.0, 1.25, 1.5)]

    for bar, root in enumerate(chord_roots):
        start = bar * 2.5
        for note in chord_shapes[bar]:
            add_tone(
                samples,
                root * note,
                start,
                2.35,
                0.042,
                ((1.0, 1.0), (2.0, 0.08)),
            )
        add_tone(samples, root / 2, start, 2.25, 0.07, ((1.0, 1.0), (2.0, 0.12)))

    melody = [
        (1.25, 0.44, 392.00),
        (1.72, 0.36, 440.00),
        (2.14, 0.58, 523.25),
        (3.75, 0.42, 329.63),
        (4.22, 0.42, 392.00),
        (4.70, 0.66, 440.00),
        (6.30, 0.42, 349.23),
        (6.78, 0.42, 392.00),
        (7.26, 0.72, 440.00),
        (8.60, 0.52, 392.00),
        (9.10, 0.68, 329.63),
    ]
    for start, duration, frequency in melody:
        add_tone(samples, frequency, start, duration, 0.055, ((1.0, 1.0), (2.0, 0.12)))

    for beat in range(20):
        start = beat * 0.5
        add_hat(samples, start, rng)
        if beat % 2 == 0:
            add_kick(samples, start)
    return samples


def add_seventh_note(samples: list[float], start: float) -> None:
    notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77]
    for index, frequency in enumerate(notes):
        add_tone(
            samples,
            frequency,
            start + index * 0.28,
            0.34,
            0.17,
            ((1.0, 1.0), (2.01, 0.22), (3.02, 0.08)),
        )


def normalize(samples: list[float], scale: float) -> bytes:
    pcm = bytearray()
    for sample in samples:
        value = max(-1.0, min(1.0, sample * scale))
        pcm.extend(struct.pack("<h", int(value * 32_767)))
    return bytes(pcm)


def write_wave(path: Path, samples: list[float], scale: float) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        output.writeframes(normalize(samples, scale))


def main() -> None:
    original = base_arrangement()
    anomaly = original.copy()
    add_seventh_note(anomaly, 2.55)
    add_seventh_note(anomaly, 6.25)
    peak = max(max(abs(sample) for sample in original + anomaly), 1e-6)
    shared_scale = 0.76 / peak
    write_wave(OUTPUT / "original-master.wav", original, shared_scale)
    write_wave(OUTPUT / "anomaly-master.wav", anomaly, shared_scale)
    print(f"wrote {OUTPUT / 'original-master.wav'}")
    print(f"wrote {OUTPUT / 'anomaly-master.wav'}")


if __name__ == "__main__":
    main()
