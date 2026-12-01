#!/usr/bin/env python3
"""Generate two original, deterministic music clips for the A/B comparison."""

from __future__ import annotations

import math
import random
import struct
import wave
from pathlib import Path


SAMPLE_RATE = 32_000
DURATION = 12.0
OUTPUT = Path(__file__).resolve().parent.parent / "assets" / "audio"


def pad_envelope(local: float, duration: float) -> float:
    attack = 1.0 - math.exp(-local / 0.34)
    release = min(1.0, max(0.0, (duration - local) / 0.72))
    return attack * release


def pluck_envelope(local: float) -> float:
    attack = min(1.0, local / 0.012)
    return attack * math.exp(-local * 3.1)


def add_tone(
    samples: list[float],
    frequency: float,
    start: float,
    duration: float,
    volume: float,
    harmonics: tuple[tuple[float, float], ...],
    mode: str = "pad",
    detunes: tuple[float, ...] = (1.0,),
) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + duration) * SAMPLE_RATE))
    for index in range(begin, end):
        local = index / SAMPLE_RATE - start
        strength = pad_envelope(local, duration) if mode == "pad" else pluck_envelope(local)
        if strength <= 0:
            continue
        value = 0.0
        for detune in detunes:
            for multiplier, weight in harmonics:
                value += math.sin(
                    2 * math.pi * frequency * detune * multiplier * local
                ) * weight
        samples[index] += value * strength * volume / len(detunes)


def add_kick(samples: list[float], start: float, volume: float = 0.12) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + 0.38) * SAMPLE_RATE))
    for index in range(begin, end):
        local = index / SAMPLE_RATE - start
        decay = math.exp(-local * 10)
        frequency = 48 + 34 * math.exp(-local * 18)
        samples[index] += math.sin(2 * math.pi * frequency * local) * decay * volume


def add_snare(samples: list[float], start: float, rng: random.Random) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + 0.28) * SAMPLE_RATE))
    smoothed = 0.0
    for index in range(begin, end):
        local = index / SAMPLE_RATE - start
        decay = math.exp(-local * 14)
        noise = rng.uniform(-1, 1)
        smoothed = smoothed * 0.58 + noise * 0.42
        body = math.sin(2 * math.pi * 185 * local) * 0.22
        samples[index] += (smoothed * 0.11 + body) * decay


def add_brush(samples: list[float], start: float, rng: random.Random, volume: float) -> None:
    begin = max(0, int(start * SAMPLE_RATE))
    end = min(len(samples), int((start + 0.11) * SAMPLE_RATE))
    previous = 0.0
    for index in range(begin, end):
        local = index / SAMPLE_RATE - start
        decay = math.exp(-local * 27)
        raw = rng.uniform(-1, 1)
        high = raw - previous * 0.82
        previous = raw
        samples[index] += high * decay * volume


def base_arrangement() -> list[float]:
    samples = [0.0] * int(SAMPLE_RATE * DURATION)
    rng = random.Random(707)
    chords = [
        (146.83, (146.83, 174.61, 220.00, 293.66)),
        (116.54, (116.54, 146.83, 174.61, 233.08)),
        (130.81, (130.81, 174.61, 220.00, 261.63)),
        (110.00, (110.00, 130.81, 164.81, 220.00)),
    ]

    for bar, (bass, notes) in enumerate(chords):
        start = bar * 3.0
        add_tone(
            samples,
            bass / 2,
            start,
            2.86,
            0.072,
            ((1.0, 1.0), (2.0, 0.14), (3.0, 0.05)),
            detunes=(0.997, 1.0, 1.003),
        )
        for note in notes:
            add_tone(
                samples,
                note,
                start,
                2.9,
                0.030,
                ((1.0, 1.0), (2.0, 0.16), (3.0, 0.055)),
                detunes=(0.996, 1.0, 1.004),
            )

    melody = [
        (0.72, 1.18, 293.66),
        (1.48, 0.94, 349.23),
        (2.22, 1.02, 440.00),
        (3.56, 0.98, 293.66),
        (4.30, 0.90, 349.23),
        (5.02, 1.18, 466.16),
        (6.64, 0.90, 261.63),
        (7.36, 0.94, 349.23),
        (8.08, 1.22, 440.00),
        (9.70, 0.92, 293.66),
        (10.42, 0.92, 329.63),
        (11.12, 0.68, 349.23),
    ]
    for start, duration, frequency in melody:
        add_tone(
            samples,
            frequency,
            start,
            duration,
            0.082,
            ((1.0, 1.0), (2.0, 0.22), (3.0, 0.08), (4.0, 0.025)),
            mode="pluck",
            detunes=(0.999, 1.001),
        )

    beat = 0.75
    for index in range(16):
        start = index * beat
        if index in (0, 3, 4, 7, 8, 11, 12, 15):
            add_kick(samples, start, 0.10 if index % 8 == 0 else 0.075)
        if index in (2, 6, 10, 14):
            add_snare(samples, start, rng)
        if index % 2:
            add_brush(samples, start, rng, 0.018)
        add_brush(samples, start + beat / 2, rng, 0.010)
    return samples


def add_seventh_note(samples: list[float], start: float) -> None:
    notes = [587.33, 659.25, 698.46, 783.99, 880.00, 932.33, 1046.50]
    for index, frequency in enumerate(notes):
        add_tone(
            samples,
            frequency,
            start + index * 0.205,
            0.48,
            0.105,
            ((1.0, 1.0), (2.0, 0.18), (3.0, 0.055)),
            mode="pluck",
            detunes=(0.999, 1.001),
        )


def add_space(samples: list[float]) -> tuple[list[float], list[float]]:
    """Create a subtle stereo room using lightweight feedback delays."""
    count = len(samples)
    left_wet = [0.0] * count
    right_wet = [0.0] * count
    spaces = (
        (0.0297, 0.31, 0.0000),
        (0.0371, 0.29, 0.0065),
        (0.0411, 0.27, 0.0110),
    )
    for delay_seconds, feedback, offset in spaces:
        delay = int(delay_seconds * SAMPLE_RATE)
        buffer_left = [0.0] * delay
        buffer_right = [0.0] * delay
        for index in range(count):
            slot = index % delay
            delayed_left = buffer_left[slot]
            delayed_right = buffer_right[slot]
            source = samples[index]
            buffer_left[slot] = source + delayed_left * feedback
            buffer_right[slot] = source + delayed_right * feedback
            left_wet[index] += delayed_left * 0.075
            right_index = max(0, index - int(offset * SAMPLE_RATE))
            right_wet[right_index] += delayed_right * 0.075

    stereo_left = [0.0] * count
    stereo_right = [0.0] * count
    for index, dry in enumerate(samples):
        fade_in = min(1.0, index / (0.22 * SAMPLE_RATE))
        fade_out = min(1.0, (count - index) / (1.10 * SAMPLE_RATE))
        fade = fade_in * fade_out
        stereo_left[index] = (dry * 0.83 + left_wet[index] * 0.34) * fade
        stereo_right[index] = (dry * 0.83 + right_wet[index] * 0.34) * fade
    return stereo_left, stereo_right


def write_wave(path: Path, channels: tuple[list[float], list[float]], scale: float) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    left, right = channels
    pcm = bytearray()
    for left_sample, right_sample in zip(left, right):
        pcm.extend(struct.pack("<h", int(max(-1.0, min(1.0, left_sample * scale)) * 32_767)))
        pcm.extend(struct.pack("<h", int(max(-1.0, min(1.0, right_sample * scale)) * 32_767)))
    with wave.open(str(path), "wb") as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        output.writeframes(bytes(pcm))


def main() -> None:
    original = base_arrangement()
    anomaly = original.copy()
    add_seventh_note(anomaly, 2.72)
    add_seventh_note(anomaly, 7.20)

    original_stereo = add_space(original)
    anomaly_stereo = add_space(anomaly)
    peak = max(
        max(abs(sample) for sample in original_stereo[0] + original_stereo[1]),
        max(abs(sample) for sample in anomaly_stereo[0] + anomaly_stereo[1]),
        1e-6,
    )
    shared_scale = 0.82 / peak
    write_wave(OUTPUT / "original-master.wav", original_stereo, shared_scale)
    write_wave(OUTPUT / "anomaly-master.wav", anomaly_stereo, shared_scale)
    print(f"wrote {OUTPUT / 'original-master.wav'}")
    print(f"wrote {OUTPUT / 'anomaly-master.wav'}")


if __name__ == "__main__":
    main()
