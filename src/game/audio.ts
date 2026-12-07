let audioCtx: AudioContext | null = null;
let bgmPlaying = false;
let bgmTimer: number | null = null;
let bgmMuted = (() => {
  try {
    return localStorage.getItem("cty_muted") === "1";
  } catch {
    return false;
  }
})();

export type SfxType = "dice" | "step" | "teleport" | "chat" | "buy" | "build" | "hotel" | "pay" | "jail" | "card";

export function isMuted(): boolean {
  return bgmMuted;
}

export function initAudio(): void {
  if (!audioCtx) {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new Ctx();
    } catch {
      return;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function cleanupNodes(osc: OscillatorNode, gain: GainNode): void {
  osc.onended = () => {
    try {
      osc.disconnect();
      gain.disconnect();
    } catch {
      // ignore
    }
  };
}

function playBgmNote(freq: number, duration: number, vol: number, type: OscillatorType = "triangle"): void {
  if (!audioCtx || audioCtx.state !== "running") return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(vol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  cleanupNodes(osc, gain);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

export function startBgm(): void {
  if (!audioCtx || bgmPlaying || bgmMuted) return;
  bgmPlaying = true;

  const chords = [
    [261.63, 329.63, 392.0, 523.25],
    [220.0, 261.63, 329.63, 440.0],
    [174.61, 220.0, 261.63, 349.23],
    [196.0, 246.94, 293.66, 392.0],
  ];

  let step = 0;
  const noteDur = 0.28;

  const tick = () => {
    if (!bgmPlaying || bgmMuted || !audioCtx) return;
    if (typeof document !== "undefined" && document.hidden) return;
    if (audioCtx.state !== "running") return;
    const bar = Math.floor(step / 4) % 4;
    const noteInBar = step % 4;
    const chord = chords[bar];

    playBgmNote(chord[noteInBar], noteDur, 0.038, "triangle");
    if (noteInBar === 0) {
      playBgmNote(chord[0] / 2, noteDur * 3.6, 0.028, "sine");
    }
    if (noteInBar === 2) {
      playBgmNote(chord[2], noteDur, 0.026, "sine");
    }
    step++;
  };

  tick();
  bgmTimer = window.setInterval(tick, noteDur * 1000);
}

export function stopBgm(): void {
  bgmPlaying = false;
  if (bgmTimer !== null) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function toggleMute(): boolean {
  bgmMuted = !bgmMuted;
  try {
    localStorage.setItem("cty_muted", bgmMuted ? "1" : "0");
  } catch {
    // ignore storage errors
  }
  if (bgmMuted) {
    stopBgm();
  } else {
    initAudio();
    startBgm();
  }
  return bgmMuted;
}

export function playSfx(type: SfxType, stepIndex = 0): void {
  if (!audioCtx || bgmMuted) return;
  if (typeof document !== "undefined" && document.hidden) return;
  if (audioCtx.state !== "running") {
    audioCtx.resume().catch(() => {});
    return;
  }
  const now = audioCtx.currentTime;

  if (type === "step") {
    const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 587.33, 523.25];
    const baseFreq = scale[Math.abs(stepIndex) % scale.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq * 0.85, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    cleanupNodes(osc, gain);
    osc.start(now);
    osc.stop(now + 0.095);
    return;
  }

  if (type === "teleport") {
    [440.0, 587.33, 880.0].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      const st = now + i * 0.045;
      osc.frequency.setValueAtTime(freq, st);
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.065, st + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, st + 0.14);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.16);
    });
    return;
  }

  if (type === "chat") {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    cleanupNodes(osc, gain);
    osc.start(now);
    osc.stop(now + 0.1);
    return;
  }

  if (type === "dice") {
    for (let i = 0; i < 4; i++) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      const freq = 520 + Math.random() * 260 - i * 35;
      const st = now + i * 0.032;
      osc.frequency.setValueAtTime(freq, st);
      gain.gain.setValueAtTime(0.052, st);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.042);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.055);
    }
  } else if (type === "buy") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const st = now + i * 0.07;
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.085, st + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.35);
    });
  } else if (type === "build") {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    cleanupNodes(osc, gain);
    osc.start(now);
    osc.stop(now + 0.2);
  } else if (type === "hotel") {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const st = now + i * 0.05;
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.085, st + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.4);
    });
  } else if (type === "pay") {
    [440, 349.23].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const st = now + i * 0.08;
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.075, st + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.25);
    });
  } else if (type === "jail") {
    [220, 164.81].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      const st = now + i * 0.11;
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.055, st + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.26);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.28);
    });
  } else if (type === "card") {
    [587.33, 783.99].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const st = now + i * 0.06;
      gain.gain.setValueAtTime(0.0001, st);
      gain.gain.linearRampToValueAtTime(0.07, st + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      cleanupNodes(osc, gain);
      osc.start(st);
      osc.stop(st + 0.25);
    });
  }
}
