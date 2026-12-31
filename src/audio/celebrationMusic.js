/**
 * Rich Web Audio API New Year 2027 Celebration Music Engine.
 * Includes 3 full, joyful, offline-safe instrumental tracks with
 * stereo warmth, soft master compression, harp arpeggios, bass, bells,
 * and optional upbeat celebration percussion.
 */

const NOTE_FREQ = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.0,
};

export const TRACKS = [
  {
    id: 'auld-lang-syne',
    title: 'Auld Lang Syne',
    subtitle: 'Classic Happy New Year',
    bpm: 100,
    hasBeat: false,
    melody: [
      ['C4', 1], ['F4', 1.5], ['F4', 0.5], ['F4', 1], ['A4', 1],
      ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['A4', 1],
      ['F4', 1.5], ['F4', 0.5], ['A4', 1], ['C5', 1],
      ['D5', 3], ['D5', 1],

      ['C5', 1.5], ['A4', 0.5], ['A4', 1], ['F4', 1],
      ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['A4', 1],
      ['F4', 1.5], ['D4', 0.5], ['D4', 1], ['C4', 1],
      ['F4', 3], ['C5', 1],

      ['D5', 1.5], ['C5', 0.5], ['A4', 1], ['F4', 1],
      ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['C5', 1],
      ['D5', 1.5], ['C5', 0.5], ['A4', 1], ['C5', 1],
      ['F5', 3], ['D5', 1],

      ['C5', 1.5], ['A4', 0.5], ['A4', 1], ['F4', 1],
      ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['A4', 1],
      ['F4', 1.5], ['D4', 0.5], ['D4', 1], ['C4', 1],
      ['F4', 3.5], [null, 0.5],
    ],
    chords: [
      [0, 4, 'F2', ['F3', 'A3', 'C4']],
      [4, 4, 'C2', ['C3', 'G3', 'B3', 'E4']],
      [8, 4, 'F2', ['F3', 'A3', 'C4']],
      [12, 4, 'D2', ['D3', 'F3', 'A3', 'D4']],
      [16, 4, 'F2', ['F3', 'A3', 'C4']],
      [20, 4, 'C2', ['C3', 'G3', 'C4', 'E4']],
      [24, 4, 'D2', ['D3', 'F3', 'A3', 'C4']],
      [28, 4, 'F2', ['F3', 'A3', 'C4']],
      [32, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
      [36, 4, 'C2', ['C3', 'G3', 'C4', 'E4']],
      [40, 4, 'D2', ['D3', 'F3', 'A3', 'C4']],
      [44, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
      [48, 4, 'F2', ['F3', 'A3', 'C4']],
      [52, 4, 'C2', ['C3', 'G3', 'C4', 'E4']],
      [56, 4, 'D2', ['D3', 'F3', 'A3', 'C4']],
      [60, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
    ],
    arpeggio: ['F4', 'A4', 'C5', 'F5', 'C5', 'A4'],
  },
  {
    id: 'midnight-chimes',
    title: 'Midnight Chimes',
    subtitle: 'New Year Clock & Bells',
    bpm: 98,
    hasBeat: false,
    melody: [
      // Classic Westminster New Year midnight quarters
      ['E5', 1], ['C5', 1], ['D5', 1], ['G4', 2], [null, 0.5],
      ['G4', 1], ['D5', 1], ['E5', 1], ['C5', 2], [null, 0.5],
      ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 2], [null, 0.5],
      ['G4', 1], ['D5', 1], ['E5', 1], ['C5', 2.5], [null, 0.5],
      // Joyful celebratory golden chorus
      ['G5', 1], ['G5', 0.5], ['A5', 0.5], ['G5', 1], ['E5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['G5', 1],
      ['A5', 1.5], ['G5', 0.5], ['F5', 1], ['D5', 1],
      ['E5', 1], ['D5', 1], ['C5', 2],
    ],
    chords: [
      [0, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [4, 4, 'G2', ['G3', 'B3', 'D4']],
      [8, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [12, 4, 'G2', ['G3', 'B3', 'D4']],
      [16, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [20, 4, 'G2', ['G3', 'B3', 'D4']],
      [24, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [28, 4, 'G2', ['G3', 'B3', 'D4']],
      [32, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [36, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
      [40, 4, 'G2', ['G3', 'B3', 'D4', 'G4']],
    ],
    arpeggio: ['C5', 'E5', 'G5', 'C6', 'G5', 'E5'],
  },
  {
    id: 'happy-new-year-party',
    title: 'Happy New Year Party',
    subtitle: 'Upbeat Celebration Beat',
    bpm: 120,
    hasBeat: true,
    melody: [
      ['E5', 0.5], ['E5', 0.5], ['G5', 1], ['E5', 0.5], ['C5', 0.5], ['D5', 1],
      ['E5', 1], ['G5', 1], ['A5', 1], ['G5', 1],
      ['F5', 0.5], ['F5', 0.5], ['A5', 1], ['G5', 0.5], ['F5', 0.5], ['E5', 1],
      ['D5', 1], ['E5', 0.5], ['D5', 0.5], ['C5', 2],

      ['C5', 0.5], ['E5', 0.5], ['G5', 1], ['C6', 1], ['B5', 0.5], ['A5', 0.5],
      ['G5', 1], ['E5', 1], ['D5', 1], ['G5', 1],
      ['A5', 0.5], ['A5', 0.5], ['G5', 1], ['F5', 0.5], ['E5', 0.5], ['D5', 1],
      ['E5', 1], ['D5', 1], ['C5', 2],
    ],
    chords: [
      [0, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [4, 4, 'A2', ['A3', 'C4', 'E4']],
      [8, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
      [12, 4, 'G2', ['G3', 'B3', 'D4', 'G4']],
      [16, 4, 'C2', ['C3', 'E3', 'G3', 'C4']],
      [20, 4, 'E2', ['E3', 'G3', 'B3', 'E4']],
      [24, 4, 'F2', ['F3', 'A3', 'C4', 'F4']],
      [28, 4, 'G2', ['G3', 'B3', 'D4', 'G4']],
    ],
    arpeggio: ['C5', 'E5', 'G5', 'C6'],
  },
];

class CelebrationMusicEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.volume = 0.78;
    this.loopTimer = null;
    this.schedulerToken = 0;
  }

  get currentTrack() {
    return TRACKS[this.trackIndex];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      // Gentle master compressor keeps bells, bass & chimes rich and balanced
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -16;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.01;
      this.compressor.release.value = 0.18;

      const highShelf = this.ctx.createBiquadFilter();
      highShelf.type = 'highshelf';
      highShelf.frequency.value = 2600;
      highShelf.gain.value = 2.5;

      this.master.connect(highShelf);
      highShelf.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      // Prebuild tiny white noise buffer for shimmer shaker / sparkle bursts
      const sampleRate = this.ctx.sampleRate;
      const len = Math.floor(sampleRate * 0.25);
      this.noiseBuffer = this.ctx.createBuffer(1, len, sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playBellNote(freq, startTime, duration, volume = 0.22) {
    if (!this.ctx || !this.master) return;

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, startTime);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.45);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(volume * 0.34, startTime + 0.012);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.85);

    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.0001, startTime);
    g3.gain.linearRampToValueAtTime(volume * 0.12, startTime + 0.008);
    g3.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.45);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(this.master);
    g2.connect(this.master);
    g3.connect(this.master);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(startTime + duration * 1.55);
    osc2.stop(startTime + duration * 0.95);
    osc3.stop(startTime + duration * 0.55);
  }

  playBassNote(freq, startTime, duration, volume = 0.16) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(volume, startTime + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.05);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    osc.start(startTime);
    osc.stop(startTime + duration * 1.15);
  }

  playPadChord(notes, startTime, duration) {
    if (!this.ctx || !this.master) return;
    notes.forEach((n, idx) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -5 : 5, startTime);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(0.055, startTime + 0.35);
      g.gain.setValueAtTime(0.042, startTime + Math.max(0.4, duration - 0.45));
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.35);

      osc.connect(g);
      g.connect(this.master);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.45);
    });
  }

  playKick(startTime) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, startTime);
    osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.14);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

    osc.connect(g);
    g.connect(this.master);
    osc.start(startTime);
    osc.stop(startTime + 0.22);
  }

  playShaker(startTime, volume = 0.045) {
    if (!this.ctx || !this.master || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6800;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);

    src.connect(hp);
    hp.connect(g);
    g.connect(this.master);
    src.start(startTime);
    src.stop(startTime + 0.09);
  }

  scheduleLoop(token) {
    if (!this.isPlaying || !this.ctx || token !== this.schedulerToken) return;

    const track = this.currentTrack;
    const beatSec = 60 / track.bpm;
    const baseTime = this.ctx.currentTime + 0.06;

    let beatCursor = 0;
    track.melody.forEach(([note, beats]) => {
      if (note && NOTE_FREQ[note]) {
        const dur = beats * beatSec;
        this.playBellNote(NOTE_FREQ[note], baseTime + beatCursor * beatSec, dur, 0.22);
        if (beats >= 1 && NOTE_FREQ[note] * 2 < 2400) {
          this.playBellNote(NOTE_FREQ[note] * 2, baseTime + beatCursor * beatSec + 0.02, dur * 0.8, 0.055);
        }
      }
      beatCursor += beats;
    });

    track.chords.forEach(([startBeat, durBeats, bassNote, notes]) => {
      const start = baseTime + startBeat * beatSec;
      const dur = durBeats * beatSec;
      this.playPadChord(notes, start, dur);
      if (bassNote && NOTE_FREQ[bassNote]) {
        this.playBassNote(NOTE_FREQ[bassNote], start, dur * 0.9, 0.16);
      }
    });

    // Sparkling harp arpeggio shimmer across the phrase
    const arp = track.arpeggio;
    const stepBeats = track.hasBeat ? 0.5 : 1;
    for (let b = 0; b < beatCursor; b += stepBeats) {
      const n = arp[Math.floor(b / stepBeats) % arp.length];
      if (n && NOTE_FREQ[n]) {
        this.playBellNote(NOTE_FREQ[n], baseTime + b * beatSec, beatSec * 0.9, 0.048);
      }
      if (track.hasBeat) {
        if (Math.round(b * 2) % 2 === 0) {
          this.playKick(baseTime + b * beatSec);
        } else {
          this.playShaker(baseTime + b * beatSec, 0.05);
        }
      }
    }

    const totalMs = beatCursor * beatSec * 1000;
    this.loopTimer = window.setTimeout(() => this.scheduleLoop(token), Math.max(250, totalMs - 100));
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    }

    this.isPlaying = true;
    this.schedulerToken += 1;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
    this.master.gain.exponentialRampToValueAtTime(Math.max(0.0001, this.volume), now + 0.45);

    this.scheduleLoop(this.schedulerToken);
    return true;
  }

  pause() {
    this.isPlaying = false;
    this.schedulerToken += 1;
    if (this.loopTimer) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  setVolume(val) {
    const clamped = Math.min(1, Math.max(0, Number(val)));
    this.volume = clamped;
    if (this.ctx && this.master && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, clamped), now);
    }
  }

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    if (this.isPlaying) {
      this.pause();
      this.start();
    }
    return this.currentTrack;
  }

  playCelebrationChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.isPlaying) return;
    const now = ctx.currentTime;
    const fanfare = ['C5', 'E5', 'G5', 'C6', 'E6', 'G6'];
    fanfare.forEach((n, i) => {
      const freq = NOTE_FREQ[n];
      if (freq) this.playBellNote(freq, now + i * 0.055, 1.35, 0.14);
    });
  }

  playSparklePop() {
    if (!this.isPlaying || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1900 + Math.random() * 1400;
    bp.Q.value = 2.4;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + 0.18);
  }

  dispose() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.master = null;
    }
  }
}

export const musicEngine = new CelebrationMusicEngine();
