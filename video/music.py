"""Synthesize the 30 s soundtrack (120 bpm, A minor) and sync hits to video/cues.json.

Usage: python3 video/music.py  ->  writes video/soundtrack.wav
Everything is generated here from oscillators and noise; no samples are used.
"""
import json
import os
import wave

import numpy as np

SR = 44100
DUR = 30.0
BPM = 120
BEAT = 60 / BPM
N = int(SR * DUR)
here = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(5)

L = np.zeros(N)
R = np.zeros(N)
send = np.zeros(N)  # reverb send (mono)


def at(t):
    return int(round(t * SR))


def add(sig, t, gain=1.0, pan=0.0, verb=0.0):
    i = at(t)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    L[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    R[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))
    if verb:
        send[i : i + len(sig)] += sig * verb


def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
    return e


def note(m):
    return 440 * 2 ** ((m - 69) / 12)


def lowpass(x, cutoff):
    # one-pole, cutoff may be an array
    a = np.exp(-2 * np.pi * np.asarray(cutoff) / SR) * np.ones(len(x))
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


# ---- drum voices ----
def kick(length=0.45, punch=1.0):
    n = int(SR * length)
    t = np.arange(n) / SR
    f = 45 + 120 * np.exp(-t * 28) * punch
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 7)
    s += 0.4 * np.exp(-t * 300) * rng.standard_normal(n)
    return np.tanh(s * 1.6)


def clap():
    n = int(SR * 0.3)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    e = np.zeros(n)
    for k in range(3):
        e += np.exp(-np.maximum(0, t - k * 0.011) * 60) * (t >= k * 0.011)
    e += 0.6 * np.exp(-t * 14)
    s = nz * e
    s = s - lowpass(s, 900)
    return s * 0.6


def hat(open_=False):
    n = int(SR * (0.25 if open_ else 0.06))
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    hp = nz - lowpass(nz, 6000)
    return hp * np.exp(-t * (12 if open_ else 70)) * 0.5


def snare():
    n = int(SR * 0.25)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
    nz = rng.standard_normal(n)
    nz = nz - lowpass(nz, 1500)
    return (0.6 * body + 0.7 * nz * np.exp(-t * 18)) * 0.8


def saw(freq, length, cutoff=1200, detune=0.006):
    n = int(SR * length)
    t = np.arange(n) / SR
    s = sum(2 * ((t * freq * (1 + d)) % 1) - 1 for d in (-detune, 0, detune)) / 3
    return lowpass(s, cutoff) * env(n, 0.004, length * 0.6)


def pluck(freq, length=0.35):
    n = int(SR * length)
    t = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * freq * t)) * 0.5 + np.sin(2 * np.pi * freq * 2 * t) * 0.3
    return lowpass(s, 3500 * np.exp(-t * 9) + 300) * env(n, 0.002, 0.12)


def pad(freqs, length):
    n = int(SR * length)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * 0.3 * t) * 0.6) for f in freqs) / len(freqs)
    e = np.minimum(1, t / 0.6) * np.minimum(1, (length - t) / 0.6)
    return s * e


def click(freq=2400):
    n = int(SR * 0.025)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.5 * rng.standard_normal(n)) * np.exp(-t * 260)


def wood(freq):
    n = int(SR * 0.18)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.7 * t)) * np.exp(-t * 32)


def noise_sweep(length, f0, f1, rise=True):
    n = int(SR * length)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    cut = f0 * (f1 / f0) ** (t / length)
    s = lowpass(nz, cut)
    e = (t / length) ** 2 if rise else np.exp(-t * 3)
    return s * e


def boom(length=2.0):
    n = int(SR * length)
    t = np.arange(n) / SR
    f = 32 + 90 * np.exp(-t * 6)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    nz = rng.standard_normal(n)
    s += lowpass(nz, 2500) * np.exp(-t * 4) * 0.5
    return np.tanh(s * 2)


# ---- arrangement ----
# bars are 2 s; chord roots per bar: Am F C G
ROOTS = [45, 41, 48, 43]  # A2 F2 C3 G2
CHORDS = {45: [57, 60, 64], 41: [53, 57, 60], 48: [55, 60, 64], 43: [55, 59, 62]}


def bar_root(t):
    return ROOTS[int(t // 2) % 4]


steps = np.arange(0, DUR, BEAT / 4)  # 16ths
for s16, t in enumerate(steps):
    beat_pos = s16 % 4
    beat = s16 // 4
    in_beat = beat_pos == 0
    root = bar_root(t)
    # intro 0-4: sparse kick from 2 s, pad
    if t < 4:
        if t >= 2 and in_beat:
            add(kick(punch=0.7), t, 0.55)
        if beat_pos in (0, 2):
            add(click(3200), t, 0.18 if beat_pos == 0 else 0.1, pan=0.4)  # clock tick
        continue
    # main groove 4-12 and 24-28
    full = (4 <= t < 12) or (24 <= t < 28)
    if full:
        if in_beat:
            add(kick(), t, 0.9)
        if in_beat and beat % 2 == 1:
            add(clap(), t, 0.7, verb=0.25)
        add(hat(open_=(beat_pos == 2)), t, 0.32 if beat_pos == 2 else 0.18, pan=0.3)
        if beat_pos in (2,):
            add(saw(note(root), BEAT / 2, 900), t, 0.45)
        if beat_pos == 3 and (s16 // 4) % 4 == 3:
            add(saw(note(root + 12), BEAT / 4, 1400), t, 0.3)
    # 12-13.3 breakdown: snare roll accelerating
    if 12 <= t < 13.3:
        if s16 % 2 == 0 or t > 12.7:
            add(snare(), t, 0.15 + 0.45 * (t - 12) / 1.3, pan=-0.2)
    # 13.3-18: half-time heavy section
    if 13.5 <= t < 18:
        if (beat % 4 == 0 and in_beat) or (beat % 4 == 2 and beat_pos == 2):
            add(kick(0.6, 1.3), t, 1.0)
        if beat % 4 == 2 and in_beat:
            add(snare(), t, 0.85, verb=0.4)
        if beat_pos == 0:
            add(saw(note(root) / 2, BEAT * 0.9, 500, 0.012), t, 0.6)
        add(hat(), t, 0.12 if beat_pos % 2 else 0.2, pan=-0.3)
    # 18-24: paper cut-outs, bouncy plucks
    if 18 <= t < 24:
        if in_beat:
            add(kick(0.35, 0.8), t, 0.7)
        if in_beat and beat % 2 == 1:
            add(clap(), t, 0.5, verb=0.3)
        if beat_pos == 2:
            add(hat(), t, 0.2)
        ch = CHORDS[root]
        if s16 % 3 == 0:
            add(pluck(note(ch[(s16 // 3) % 3] + 12)), t, 0.22, pan=0.35 * np.sin(s16), verb=0.35)
        if beat_pos == 0:
            add(saw(note(root), BEAT * 0.5, 700), t, 0.4)
    # 24-28 arps on top of the groove
    if 24 <= t < 28 and s16 % 2 == 0:
        ch = CHORDS[root]
        add(pluck(note(ch[(s16 // 2) % 3] + 24), 0.2), t, 0.15 + 0.1 * (t - 24) / 4, pan=-0.3, verb=0.3)

# pads under each bar (not under the heavy section)
for b in range(15):
    t = b * 2
    if 13.3 <= t < 18:
        continue
    ch = CHORDS[ROOTS[b % 4]]
    g = 0.3 if t < 4 else 0.12 if t >= 28 else 0.06
    add(pad([note(m) for m in ch], 2.05), t, g, verb=0.5)

# ---- hits synced to the picture ----
cues = json.load(open(os.path.join(here, "cues.json")))
for c in cues:
    t, k = c["t"], c["kind"]
    if k == "flap":
        add(click(2000 + 600 * rng.random()), t, 0.25, pan=rng.uniform(-0.6, 0.6))
    elif k == "flapland":
        add(click(1500), t, 0.5, pan=-0.6 + 0.4 * c["agent"])
        add(wood(note(69 + [0, 3, 7, 12][c["agent"]])), t, 0.4, verb=0.2)
    elif k == "chip":
        add(wood(note(72 + [0, 2, 5, 7][c["agent"]] + int(rng.integers(0, 3)))), t, 0.35, pan=-0.6 + 0.4 * c["agent"])
    elif k == "drop":
        add(kick(0.3, 0.5), t, 0.5, pan=-0.6 + 0.4 * c["agent"])
        add(wood(note(50 + 3 * c["agent"])), t, 0.3)
    elif k == "stamp":
        add(boom(0.8), t, 0.6, verb=0.4)
        add(clap(), t, 0.6)
    elif k == "riser":
        add(noise_sweep(1.3, 200, 9000), t, 0.5, verb=0.3)
    elif k == "impact":
        add(boom(2.5), t, 1.0, verb=0.6)
        add(hat(True), t, 0.6)
    elif k == "pop":
        n = int(SR * 0.25)
        tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * np.cumsum(300 + 1800 * tt / 0.25) / SR) * np.exp(-tt * 10), t, 0.4, verb=0.3)
    elif k == "fail":
        n = int(SR * 0.5)
        tt = np.arange(n) / SR
        add(np.sign(np.sin(2 * np.pi * 110 * tt)) * np.exp(-tt * 4) * 0.5, t, 0.35)
    elif k == "whoosh":
        add(noise_sweep(0.7, 400, 6000), t - 0.35, 0.5, pan=0.5)
    elif k == "press":
        add(boom(1.2), t, 0.9, verb=0.5)
        add(clap(), t, 0.8, verb=0.5)
    elif k == "final":
        add(boom(2.0), t, 0.9, verb=0.8)
        add(pad([note(m) for m in (45, 57, 60, 64, 69)], 2.0), t, 0.25, verb=0.8)
    elif k == "cut" and t not in (12.0, 28.0):
        add(noise_sweep(0.25, 3000, 9000, rise=False), t, 0.25)

# ---- reverb: decaying noise impulse, FFT convolution ----
ir_n = int(SR * 1.8)
ir_t = np.arange(ir_n) / SR
ir = rng.standard_normal(ir_n) * np.exp(-ir_t * 3.2)
ir = lowpass(ir, 5000)
ir /= np.sqrt(np.sum(ir ** 2))
size = 1 << int(np.ceil(np.log2(N + ir_n)))
wet = np.fft.irfft(np.fft.rfft(send, size) * np.fft.rfft(ir, size), size)[:N] * 0.5
L += wet
R += wet

mix = np.stack([L, R], 1)
mix = np.tanh(mix * 1.2)  # glue
mix[-int(SR * 0.3):] *= np.linspace(1, 0, int(SR * 0.3))[:, None]
mix /= np.max(np.abs(mix)) / 0.89
pcm = (mix * 32767).astype("<i2")
with wave.open(os.path.join(here, "soundtrack.wav"), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote soundtrack.wav", mix.shape)
