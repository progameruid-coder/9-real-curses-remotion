import fs from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 44100;
const OUT_DIR = path.join(process.cwd(), "public", "audio");

fs.mkdirSync(OUT_DIR, { recursive: true });

// Generator angka acak deterministik agar hasil audio konsisten
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Memastikan frekuensi punya jumlah siklus bulat agar loop BGM mulus tanpa bunyi "klik"
function loopFreq(targetHz, durationSec) {
  return Math.max(1, Math.round(targetHz * durationSec)) / durationSec;
}

function writeStereoWav(filename, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4; // 2 channel x 16-bit (2 byte)
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, Math.tanh(left[i])));
    const r = Math.max(-1, Math.min(1, Math.tanh(right[i])));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(path.join(OUT_DIR, filename), buffer);
}

// 1. BGM Dokumenter Gelap (16 detik loop mulus: drone D minor + detak halus + hujan)
function generateBgm() {
  const duration = 16;
  const n = duration * SAMPLE_RATE;
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  const rng = createRng(1337);

  // Nada dasar D minor sinematik yang dikuantisasi ke durasi loop
  const fSub = loopFreq(36.71, duration); // D1
  const fD2 = loopFreq(73.42, duration); // D2
  const fA2 = loopFreq(110.0, duration); // A2
  const fF3 = loopFreq(174.61, duration); // F3
  const fC4 = loopFreq(261.63, duration); // C4
  const fE4 = loopFreq(329.63, duration); // E4

  // Buat tekstur hujan halus (low-pass noise) yang bisa loop mulus
  const overlap = Math.floor(SAMPLE_RATE * 0.6);
  const rainRawL = new Float32Array(n + overlap);
  const rainRawR = new Float32Array(n + overlap);
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < n + overlap; i++) {
    const wL = rng() * 2 - 1;
    const wR = rng() * 2 - 1;
    lpL += 0.08 * (wL - lpL);
    lpR += 0.08 * (wR - lpR);
    rainRawL[i] = lpL;
    rainRawR[i] = lpR;
  }

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const twoPiT = 2 * Math.PI * t;

    // Modulasi napas lambat (siklus bulat selama 16 detik)
    const swell1 = 0.65 + 0.35 * Math.sin((twoPiT * 1) / duration);
    const swell2 = 0.6 + 0.4 * Math.sin((twoPiT * 2) / duration + 1.2);
    const shimmer = 0.5 + 0.5 * Math.sin((twoPiT * 3) / duration + 0.5);

    // Drone bass & pad misterius (sedikit beda fase L/R agar terasa lebar)
    const sub = Math.sin(twoPiT * fSub) * 0.24;
    const d2L = Math.sin(twoPiT * fD2) * 0.16;
    const d2R = Math.sin(twoPiT * fD2 + 0.35) * 0.16;

    const a2L = Math.sin(twoPiT * fA2 + 0.2) * 0.11 * swell1;
    const a2R = Math.sin(twoPiT * fA2 + 0.8) * 0.11 * swell1;

    const f3L = Math.sin(twoPiT * fF3) * 0.085 * swell2;
    const f3R = Math.sin(twoPiT * fF3 + 1.1) * 0.085 * swell2;

    const eerieL =
      (Math.sin(twoPiT * fC4) * 0.045 + Math.sin(twoPiT * fE4 + 0.4) * 0.025) *
      shimmer;
    const eerieR =
      (Math.sin(twoPiT * fC4 + 0.9) * 0.045 +
        Math.sin(twoPiT * fE4 + 1.4) * 0.025) *
      shimmer;

    // Detak jantung medis pelan (12 detak per 16 detik = 45 BPM)
    const beatCycle = ((t * 12) / duration) % 1;
    const beatSec = beatCycle * (duration / 12);
    let heart = 0;
    if (beatSec < 0.22) {
      const env = Math.sin((beatSec / 0.22) * Math.PI) * Math.exp(-beatSec * 12);
      heart += Math.sin(2 * Math.PI * (52 - beatSec * 45) * beatSec) * env * 0.22;
    }
    if (beatSec > 0.24 && beatSec < 0.44) {
      const b2 = beatSec - 0.24;
      const env = Math.sin((b2 / 0.2) * Math.PI) * Math.exp(-b2 * 14);
      heart += Math.sin(2 * Math.PI * (46 - b2 * 35) * b2) * env * 0.13;
    }

    // Crossfade hujan di awal agar ujung loop menyatu halus
    let rL = rainRawL[i];
    let rR = rainRawR[i];
    if (i < overlap) {
      const mix = i / overlap;
      rL = rL * mix + rainRawL[n + i] * (1 - mix);
      rR = rR * mix + rainRawR[n + i] * (1 - mix);
    }

    left[i] = sub + d2L + a2L + f3L + eerieL + heart + rL * 0.14;
    right[i] = sub + d2R + a2R + f3R + eerieR + heart + rR * 0.14;
  }

  writeStereoWav("bgm.wav", left, right);
}

// 2. SFX Whoosh Transisi Whip-Pan (0.75 detik, panning kiri ke kanan)
function generateWhoosh() {
  const duration = 0.75;
  const n = Math.floor(duration * SAMPLE_RATE);
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  const rng = createRng(404);

  let lp = 0;
  let hp = 0;
  let prev = 0;

  for (let i = 0; i < n; i++) {
    const p = i / n; // 0..1
    const env = Math.pow(Math.sin(p * Math.PI), 1.7);
    const noise = rng() * 2 - 1;

    // Sapuan filter naik ke tengah lalu turun kembali
    const cutoff = 0.03 + Math.sin(p * Math.PI) * 0.24;
    lp += cutoff * (noise - lp);
    hp = 0.88 * (hp + lp - prev);
    prev = lp;

    // Sedikit dorongan angin rendah
    const airLow = Math.sin(2 * Math.PI * (90 + p * 70) * (i / SAMPLE_RATE)) * 0.16;
    const sig = (hp * 1.45 + airLow) * env * 0.75;

    // Panning stereo dari kiri ke kanan
    const panR = 0.25 + 0.75 * p;
    const panL = 1 - 0.75 * p;
    left[i] = sig * panL;
    right[i] = sig * panR;
  }

  writeStereoWav("whoosh.wav", left, right);
}

// 3. SFX Sub-Bass Boom untuk Reveal Judul & Kondisi Baru (1.6 detik)
function generateBoom() {
  const duration = 1.6;
  const n = Math.floor(duration * SAMPLE_RATE);
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  const rng = createRng(909);

  let phase = 0;
  let lpNoise = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.015);
    const decay = Math.exp(-t * 2.5);
    const tailFade = t > duration - 0.15 ? (duration - t) / 0.15 : 1;

    // Pitch drop sinematik 110Hz -> 34Hz
    const freq = 34 + 76 * Math.exp(-t * 9.5);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    const sub = Math.sin(phase) * 0.72 + Math.sin(phase * 2) * 0.14;

    // Hentakan awal singkat
    const w = rng() * 2 - 1;
    lpNoise += 0.12 * (w - lpNoise);
    const punch = lpNoise * Math.exp(-t * 26) * 0.55;

    const val = (sub + punch) * attack * decay * tailFade;
    left[i] = val;
    right[i] = val * 0.98;
  }

  writeStereoWav("boom.wav", left, right);
}

// 4. SFX Pulse Halus saat Masuk Babak 2 Analisis Medis (0.35 detik)
function generateTick() {
  const duration = 0.35;
  const n = Math.floor(duration * SAMPLE_RATE);
  const left = new Float32Array(n);
  const right = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.008);
    const env = Math.exp(-t * 13) * attack;
    const tone =
      Math.sin(2 * Math.PI * 587.33 * t) * 0.38 + // D5
      Math.sin(2 * Math.PI * 880.0 * t) * 0.18; // A5
    left[i] = tone * env;
    right[i] = tone * env;
  }

  writeStereoWav("tick.wav", left, right);
}

generateBgm();
generateWhoosh();
generateBoom();
generateTick();
console.log("Audio berhasil dibuat di public/audio/");
