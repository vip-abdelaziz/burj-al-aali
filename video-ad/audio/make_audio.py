"""
صوت الإعلان — كله متولّد بالكود (مفيش أي ملفات صوت خارجية ولا حقوق ملكية).
التوقيتات هنا مطابقة لـ src/timeline.js. لو غيّرت توقيت مشهد، غيّر الرقم المقابل هنا.

تشغيل:  python3 audio/make_audio.py   → out/audio.wav
بعدها:  npm run audio  (بيولّد الصوت ويدمجه مع الفيديو في out/burj-al-aali-ad-sound.mp4)
"""
import json
import os
import subprocess
import wave

import numpy as np
import scipy.signal as ss

SR = 48000
DUR = 45.0
N = int(SR * DUR)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'out', 'audio.wav')

L = np.zeros(N)
R = np.zeros(N)
SEND = np.zeros((2, N))  # إرسال للريفيرب


# ---------------------------------------------------------------- أدوات
def T(d):
    return np.arange(int(d * SR)) / SR


def noise(d, seed):
    return np.random.default_rng(seed).standard_normal(int(d * SR))


def filt(x, kind, f, order=2):
    return ss.sosfilt(ss.butter(order, f, kind, fs=SR, output='sos'), x)


def norm(x):
    return x / (np.abs(x).max() + 1e-9)


def brown(d, seed):
    return norm(filt(np.cumsum(noise(d, seed)), 'highpass', 20, 1))


def env(d, pts):
    ts, gs = zip(*pts)
    return np.interp(T(d), ts, gs)


def lfo_noise(d, rate, seed):
    """تذبذب عشوائي ناعم بين 0 و 1"""
    x = norm(filt(noise(d, seed), 'lowpass', rate, 2))
    return 0.5 + 0.5 * x


def place(sig, t0, gain=1.0, pan=0.0, rev=0.0, sig_r=None):
    i = int(t0 * SR)
    if i >= N:
        return
    n = min(len(sig), N - i)
    gl = np.cos((pan + 1) * np.pi / 4) * 1.414
    gr = np.sin((pan + 1) * np.pi / 4) * 1.414
    sl = sig[:n] * gain * gl
    sr = (sig if sig_r is None else sig_r)[:n] * gain * gr
    L[i:i + n] += sl
    R[i:i + n] += sr
    SEND[0, i:i + n] += sl * rev
    SEND[1, i:i + n] += sr * rev


def sine_sweep(d, f0, f1, vib=0.0, vib_rate=6.0):
    t = T(d)
    f = f0 * (f1 / f0) ** (t / d)
    if vib:
        f = f * (1 + vib * np.sin(2 * np.pi * vib_rate * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def noise_sweep(d, f0, f1, seed, bw=0.6, chunks=28):
    n = int(d * SR)
    out = np.zeros(n + SR)
    w = int(2 * n / (chunks + 1))
    win = np.hanning(w)
    for k in range(chunks):
        fc = f0 * (f1 / f0) ** (k / (chunks - 1))
        lo, hi = max(30, fc / (1 + bw)), min(SR / 2 - 500, fc * (1 + bw))
        seg = filt(noise(w / SR + 0.01, seed + k), 'bandpass', [lo, hi])[:w]
        s = k * w // 2
        out[s:s + w] += seg * win
    return norm(out[:n])


# ---------------------------------------------------------------- الأصوات
def whoosh(d, f0, f1, seed, peak=0.6):
    return noise_sweep(d, f0, f1, seed) * env(d, [(0, 0), (d * peak, 1), (d, 0)])


def impact(d=1.6, f0=120, f1=38, seed=1):
    t = T(d)
    sub = sine_sweep(d, f0, f1) * np.exp(-t * 2.6)
    click = filt(noise(d, seed), 'highpass', 2000) * np.exp(-t * 260) * 0.35
    tail = norm(filt(noise(d, seed + 1), 'lowpass', 280)) * np.exp(-t * 4) * 0.35
    return norm(sub + click + tail) * env(d, [(0, 0), (0.004, 1), (d, 1)])


def pop(f, seed=3):
    d = 0.16
    t = T(d)
    s = sine_sweep(d, f * 1.7, f) * np.exp(-t * 30)
    s += filt(noise(d, seed), 'bandpass', [1500, 6000]) * np.exp(-t * 400) * 0.15
    return norm(s)


def bell(f, d=2.5):
    t = T(d)
    s = np.zeros_like(t)
    for ratio, amp, dec in [(1, 1, 2.2), (2.0, 0.45, 3.5), (2.76, 0.25, 5), (5.4, 0.12, 8)]:
        s += amp * np.sin(2 * np.pi * f * ratio * t) * np.exp(-t * dec)
    return norm(s) * env(d, [(0, 0), (0.003, 1), (d, 1)])


def tick(f):
    d = 0.06
    t = T(d)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 220) + filt(noise(d, int(f)), 'highpass', 3000) * np.exp(-t * 700) * 0.4
    return norm(s)


def crunch(d, seed, density=90, lo=900, hi=7000):
    rng = np.random.default_rng(seed)
    n = int(d * SR)
    x = np.zeros(n)
    for _ in range(int(density * d)):
        p = rng.integers(0, n)
        ln = int(SR * rng.uniform(0.002, 0.012))
        burst = rng.standard_normal(ln) * np.exp(-np.arange(ln) / (ln / 4)) * rng.uniform(0.2, 1) ** 2
        x[p:p + ln] += burst[: max(0, min(ln, n - p))]
    return norm(filt(x, 'bandpass', [lo, hi]))


def crackle(d, seed, rate=25):
    """طقطقة نار: نبضات قصيرة متفرقة"""
    rng = np.random.default_rng(seed)
    n = int(d * SR)
    x = np.zeros(n)
    for _ in range(int(rate * d)):
        p = rng.integers(0, n)
        ln = int(SR * rng.uniform(0.001, 0.006))
        a = rng.uniform(0.1, 1) ** 3
        b = rng.standard_normal(ln) * np.exp(-np.arange(ln) / (ln / 3)) * a
        x[p:p + ln] += b[: max(0, min(ln, n - p))]
    return norm(filt(x, 'bandpass', [700, 9000]))


def fire(d, seed, bright=1.0):
    roar = filt(brown(d, seed), 'lowpass', 450 * bright) * 1.2
    body = filt(noise(d, seed + 1), 'bandpass', [250, 1600 * bright]) * 0.18
    mod = 0.6 + 0.4 * lfo_noise(d, 3, seed + 2)
    return norm((roar + body) * mod) + crackle(d, seed + 3, rate=30) * 0.45


def hiss(d, seed):
    return norm(filt(filt(noise(d, seed), 'highpass', 3000), 'lowpass', 8000)) * (0.55 + 0.45 * lfo_noise(d, 5, seed + 9))


def rumble(d, seed):
    t = T(d)
    return norm(np.sin(2 * np.pi * 42 * t) * 0.6 + filt(brown(d, seed), 'lowpass', 140) * 1.4)


def heartbeat():
    d = 0.45
    t = T(d)

    def thump(t0, a):
        tt = np.clip(t - t0, 0, None)
        return a * np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 22) * (t >= t0)

    return norm(filt(thump(0, 1) + thump(0.17, 0.7), 'lowpass', 180))


def kick():
    d = 0.3
    t = T(d)
    return norm(sine_sweep(d, 160, 45) * np.exp(-t * 16) + filt(noise(d, 5), 'highpass', 3000) * np.exp(-t * 500) * 0.2)


def hat(seed):
    d = 0.05
    return norm(filt(noise(d, seed), 'highpass', 7000)) * np.exp(-T(d) * 90)


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def pad(notes, d, seed, bright=1200, att=1.2, rel=1.2):
    t = T(d)
    s = np.zeros_like(t)
    rng = np.random.default_rng(seed)
    for m in notes:
        f = midi(m)
        for det in (-0.004, 0.0, 0.004):
            ph = rng.uniform(0, 2 * np.pi)
            for k in range(1, 9):
                if f * k > 6000:
                    break
                s += np.sin(2 * np.pi * f * (1 + det) * k * t + ph * k) / k
    s = filt(s, 'lowpass', bright)
    return norm(s) * env(d, [(0, 0), (att, 1), (d - rel, 1), (d, 0)])


def stereo(fn, *a, **k):
    """نسختين بعشوائية مختلفة لليمين والشمال (صوت عريض)"""
    seed = k.pop('seed')
    return fn(*a, seed=seed, **k), fn(*a, seed=seed + 100, **k)


# ================================================================ الموسيقى (بادات خفيفة)
D2, F2, G2, A2, Bb2, C3, D3, E3, F3, Fs3, G3, A3, Bb3, B3, Cs3, D4 = 38, 41, 43, 45, 46, 48, 50, 52, 53, 54, 55, 57, 58, 59, 49, 62
MUS = 0.11
for notes, t0, t1, br in [
    ([D2, D3, F3, A3], 0.0, 5.6, 900),        # هوك: Dm
    ([Bb2, D3, F3, Bb3], 4.9, 11.6, 1000),    # الشمس
    ([F2, C3, F3, A3], 11.0, 14.6, 1100),
    ([G2, D3, G3, Bb3], 14.0, 20.9, 900),     # مثلث الحريق
    ([A2, C3, E3, A3], 20.5, 26.4, 700),      # الدخان والثواني
    ([D2, A2, D3, F3, A3], 25.9, 33.4, 1000), # شرارة → حريقة
    ([D3, Fs3, A3, D4], 32.8, 37.0, 1400),    # البراند (ماجور)
    ([G2, D3, G3, B3], 36.6, 39.8, 1400),
    ([A2, Cs3, E3, A3], 39.4, 43.6, 1400),
    ([D3, Fs3, A3, D4], 43.2, 45.0, 1600),
]:
    d = t1 - t0
    a, b = pad(notes, d, int(t0 * 10), br, rel=min(1.2, d / 3)), pad(notes, d, int(t0 * 10) + 7, br, rel=min(1.2, d / 3))
    place(a, t0, MUS * (1.6 if t0 >= 32.8 else 1.0), rev=0.3, sig_r=b)  # يمين وشمال بعشوائية مختلفة = ستيريو عريض

# نبض متسارع تحت مشهد الشرارة
beats, t = [], 26.6
while t < 32.3:
    beats.append(t)
    t += np.interp(t, [26.6, 32.3], [0.95, 0.42])
for b in beats:
    place(heartbeat(), b, 0.55 * np.interp(b, [26.6, 32.3], [0.6, 1.0]))

# إيقاع خفيف في البراند (100 BPM)
for i, b in enumerate(np.arange(35.6, 43.2, 0.6)):
    place(kick(), b, 0.42)
    place(hat(i), b + 0.3, 0.07, pan=0.35)

# ================================================================ المشهد 1: الهوك
place(whoosh(0.85, 500, 2200, 10), 0.05, 0.16, pan=0.4)               # الإيد بتقرّب الفلفل
place(crunch(0.14, 11, density=400), 1.0, 0.7, pan=0.1, rev=0.15)      # القطمة
for i, t in enumerate([1.23, 1.49, 1.75]):                             # المضغ
    place(crunch(0.09, 20 + i, density=300, lo=600, hi=5000), t, 0.32)
place(sine_sweep(0.8, 320, 1500, vib=0.03) * env(0.8, [(0, 0), (0.05, 1), (0.65, 1), (0.8, 0)]), 1.95, 0.16, rev=0.25)  # السخونية بتطلع
hl, hr = hiss(2.4, 30), hiss(2.4, 31)
e = env(2.4, [(0, 0), (0.3, 1), (1.8, 0.8), (2.4, 0)])
place(hl * e, 2.35, 0.09, pan=-0.75)                                   # بخار من الودن الشمال
place(hr * e, 2.35, 0.09, pan=0.75)                                    # والودن اليمين
place(crackle(2.6, 32, rate=22), 2.2, 0.16, pan=-0.2, sig_r=crackle(2.6, 33, rate=22))  # شرر
fl, fr = stereo(fire, 3.0, seed=40)
e = env(3.0, [(0, 0), (1.5, 1), (1.8, 1), (3.0, 0)])
place(fl * e, 2.9, 0.5, sig_r=fr * e)                                  # الشاشة بتولّع
place(whoosh(1.0, 300, 3500, 41, peak=0.75), 2.9, 0.22, rev=0.2)
place(whoosh(0.9, 3000, 250, 42, peak=0.35), 4.55, 0.26, rev=0.3)      # انتقال للشمس

# ================================================================ المشهد 2: الشمس
rl = rumble(9.6, 50) * env(9.6, [(0, 0), (1.0, 1), (8.7, 1), (9.6, 0)])
place(rl, 4.9, 0.32)
place(impact(1.8, 90, 35, 51), 5.3, 0.45, rev=0.4)                     # «الشمس»
place(bell(midi(62), 2.5), 5.35, 0.1, pan=-0.2, rev=0.6)
place(whoosh(0.3, 400, 3000, 52, peak=0.9), 7.95, 0.18)
place(impact(2.0, 130, 36, 53), 8.25, 0.85, rev=0.4)                   # 5500
place(whoosh(0.6, 1500, 400, 54), 11.15, 0.14)
for i, m in enumerate([81, 85, 88]):                                   # الأرض: لمعة
    place(bell(midi(m), 2.0), 11.65 + i * 0.12, 0.07, pan=-0.4 + 0.4 * i, rev=0.6)
place(whoosh(0.9, 3000, 300, 55, peak=0.35), 13.55, 0.24, rev=0.3)

# ================================================================ المشهد 3: النار
place(pop(480), 14.15, 0.22)
for i in range(3):                                                     # رسم أضلاع المثلث
    s = noise_sweep(0.45, 400, 2500, 60 + i) * env(0.45, [(0, 0), (0.1, 1), (0.45, 0)])
    place(s, 14.4 + i * 0.42, 0.12, pan=[0.5, 0, -0.5][i])
for t, m, p in [(15.7, 76, 0), (16.3, 79, 0.5), (16.9, 83, -0.5)]:     # حرارة / وقود / أكسجين
    place(pop(midi(m)), t, 0.38, pan=p, rev=0.25)
place(whoosh(0.6, 200, 1800, 61, peak=0.4), 17.25, 0.3)                # اللهب بيولّع
fl, fr = stereo(fire, 2.8, seed=62)
e = env(2.8, [(0, 0), (0.6, 1), (1.7, 1), (2.6, 0), (2.8, 0)])
place(fl * e, 17.3, 0.32, sig_r=fr * e)
place(pop(520), 18.7, 0.2)
place(sine_sweep(0.6, 700, 220) * env(0.6, [(0, 0), (0.03, 1), (0.6, 0)]), 18.75, 0.14, pan=-0.5, rev=0.3)  # شيل الأكسجين
place(hiss(1.1, 63) * env(1.1, [(0, 0), (0.1, 1), (1.1, 0)]), 19.05, 0.1)  # انطفاء
# الدخان بيقتل
fl, fr = stereo(fire, 3.6, seed=70, bright=0.5)
e = env(3.6, [(0, 0), (1.0, 1), (2.6, 1), (3.6, 0)])
place(fl * e, 20.5, 0.42, sig_r=fr * e)
place(whoosh(2.2, 150, 900, 71, peak=0.5), 20.5, 0.2, rev=0.4)
place(impact(1.8, 80, 32, 72), 20.95, 0.55, rev=0.35)
t = T(3.4)
drone = norm(np.sin(2 * np.pi * 55 * t) + np.sin(2 * np.pi * 58.5 * t)) * env(3.4, [(0, 0), (0.8, 1), (2.6, 1), (3.4, 0)])
place(drone, 20.6, 0.15)
# ساعة الإيقاف
place(whoosh(0.5, 2500, 600, 73), 23.4, 0.15)
for i, tt in enumerate(np.arange(23.7, 26.15, 0.5)):
    place(tick(2600 if i % 2 == 0 else 2000), tt, 0.3, pan=0.15 if i % 2 else -0.15, rev=0.15)

# ================================================================ المشهد 4: شرارة → حريقة
place(crackle(1.6, 80, rate=40) * env(1.6, [(0, 0), (0.1, 1), (1.6, 0.3)]), 26.0, 0.3, rev=0.3)
place(hiss(1.4, 81) * env(1.4, [(0, 0), (0.1, 1), (1.4, 0)]), 26.0, 0.05)
place(pop(500), 26.45, 0.18)
fl, fr = stereo(fire, 7.0, seed=82)
e = env(7.0, [(0, 0), (0.8, 0.08), (2.5, 0.25), (4.5, 0.65), (5.8, 1.0), (6.4, 0.6), (7.0, 0)])
place(fl * e, 26.5, 0.72, sig_r=fr * e)
cl = crackle(6.0, 83, rate=60) * env(6.0, [(0, 0.1), (5.0, 1), (6.0, 0)])
place(cl, 26.6, 0.22, pan=0.3)
place(whoosh(0.35, 400, 3000, 84, peak=0.9), 29.2, 0.18)
place(impact(2.2, 140, 34, 85), 29.5, 0.9, rev=0.45)                   # «دقايق»
s = noise_sweep(1.3, 300, 7000, 86) * env(1.3, [(0, 0), (1.2, 1), (1.3, 0)])
place(s, 31.8, 0.22, rev=0.3)                                          # رايزر للبراند

# ================================================================ المشهد 5: البراند
place(impact(2.4, 110, 38, 90), 33.1, 0.8, rev=0.5)                    # ظهور اللوجو
for i, m in enumerate([74, 78, 81, 86]):
    place(bell(midi(m), 2.8), 33.15 + i * 0.07, 0.1, pan=-0.3 + 0.2 * i, rev=0.7)
place(whoosh(0.8, 2200, 600, 91), 34.85, 0.17)                         # اللوجو بيطلع لفوق
for i, m in enumerate([74, 76, 78, 81]):                               # تصميم/توريد/تركيب/صيانة
    tt = 35.75 + i * 0.32
    place(pop(midi(m)), tt, 0.3, pan=0.35 if i % 2 == 0 else -0.35, rev=0.2)
    place(bell(midi(m + 12), 1.0), tt, 0.04, rev=0.4)
place(whoosh(0.5, 600, 2000, 92), 36.95, 0.12)
place(whoosh(0.55, 500, 2600, 93), 38.35, 0.18, pan=0.3)               # كارت SBC / NFPA
place(whoosh(0.55, 500, 2600, 94), 39.25, 0.18, pan=-0.3)              # كارت التغطية
place(pop(midi(79)), 41.3, 0.38, rev=0.2)                              # اطلب عرض سعر
place(pop(midi(83)), 41.85, 0.38, rev=0.2)                             # تواصل واتساب
place(bell(midi(86), 1.6), 42.2, 0.1, rev=0.5)                         # الرقم
place(whoosh(0.6, 2500, 500, 95), 42.95, 0.15)
place(impact(2.0, 90, 40, 96), 43.55, 0.5, rev=0.5)                    # الفريم الأخير
for i, m in enumerate([62, 66, 69, 74, 78]):
    place(bell(midi(m), 2.2), 43.6 + i * 0.09, 0.1, pan=-0.4 + 0.2 * i, rev=0.8)

# ================================================================ ريفيرب + ماستر
d = 2.2
ir_t = T(d)
irl = noise(d, 900) * np.exp(-ir_t * 3.2)
irr = noise(d, 901) * np.exp(-ir_t * 3.2)
irl, irr = filt(irl, 'lowpass', 5000) * 0.05, filt(irr, 'lowpass', 5000) * 0.05
L += ss.fftconvolve(SEND[0], irl)[:N]
R += ss.fftconvolve(SEND[1], irr)[:N]



def write_wav(path, l, r):
    data = (np.stack([l, r], axis=1) * 32000).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print('wrote', path)


def master(l, r):
    fade = np.ones(N)
    fade[: int(0.02 * SR)] = np.linspace(0, 1, int(0.02 * SR))
    fe = int(0.3 * SR)
    fade[-fe:] = np.linspace(1, 0, fe)
    l, r = l * fade, r * fade
    # حماية من التشبع (soft clip) قبل الـ loudnorm في ffmpeg
    peak = max(np.abs(l).max(), np.abs(r).max())
    l, r = l / peak * 0.9, r / peak * 0.9
    return np.tanh(l * 1.2) / np.tanh(1.2), np.tanh(r * 1.2) / np.tanh(1.2)


os.makedirs(os.path.dirname(OUT), exist_ok=True)
bed_peak = max(np.abs(L).max(), np.abs(R).max())
L, R = L / bed_peak, R / bed_peak

# 1) نسخة مؤثرات + موسيقى بس (من غير فويس أوفر)
write_wav(OUT.replace('audio.wav', 'audio-sfx.wav'), *master(L.copy(), R.copy()))

# 2) نسخة بالفويس أوفر: الملفات من audio/vo (بيولّدها voiceover.py)
VO_JSON = os.path.join(ROOT, 'audio', 'vo', 'lines.json')
VO = np.zeros(N)
for line in json.load(open(VO_JSON, encoding='utf-8')):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'audio', 'vo', line['id'] + '.mp3'),
                          '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, '<i2') / 32768
    i = int(line['start'] * SR)
    n = min(len(x), N - i)
    VO[i:i + n] += x[:n]
VO = filt(VO, 'highpass', 90)
# لمسة حضور خفيفة للصوت
VO = VO + filt(VO, 'bandpass', [2500, 5000]) * 0.25
VO = VO / (np.abs(VO).max() + 1e-9)

# ducking: الموسيقى والمؤثرات بتوطى تحت الكلام
e = filt(np.abs(VO), 'lowpass', 6, 1)
e = np.clip(e / (np.percentile(e[e > 1e-4], 60) + 1e-9), 0, 1)
e = filt(e, 'lowpass', 3, 1)
duck = 1 - 0.62 * np.clip(e, 0, 1)
VO_GAIN, BED_GAIN = 1.0, 0.6
LV = L * duck * BED_GAIN + VO * VO_GAIN
RV = R * duck * BED_GAIN + VO * VO_GAIN
write_wav(OUT, *master(LV, RV))
