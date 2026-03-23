const STORAGE_KEY = "dinhkhoi:audio-enabled";

function getStoredPreference() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === null ? true : value === "1";
  } catch (error) {
    return true;
  }
}

function setStoredPreference(enabled) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
  } catch (error) {
    // Ignore storage failures.
  }
}

export function createSoundManager() {
  let enabled = getStoredPreference();
  let context = null;
  let masterGain = null;

  function ensureAudio() {
    if (!enabled) {
      return null;
    }
    if (!context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return null;
      }
      context = new AudioContextClass();
      masterGain = context.createGain();
      masterGain.gain.value = 0.16;
      masterGain.connect(context.destination);
    }
    if (context.state === "suspended") {
      context.resume().catch(() => {});
    }
    return context;
  }

  function pulse({ type = "sine", frequency = 440, duration = 0.12, volume = 0.12, detune = 0, fade = 0.02, when = 0 }) {
    const audio = ensureAudio();
    if (!audio || !masterGain) {
      return;
    }

    const start = audio.currentTime + when;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.detune.setValueAtTime(detune, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + fade);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.04);
  }

  function play(name, intensity = 1) {
    if (!enabled) {
      return;
    }

    const patterns = {
      tap() {
        pulse({ type: "triangle", frequency: 540, duration: 0.08, volume: 0.08 * intensity });
      },
      flip() {
        pulse({ type: "triangle", frequency: 420, duration: 0.07, volume: 0.07 * intensity });
        pulse({ type: "triangle", frequency: 660, duration: 0.08, volume: 0.06 * intensity, when: 0.035 });
      },
      launch() {
        pulse({ type: "sawtooth", frequency: 320, duration: 0.1, volume: 0.08 * intensity });
        pulse({ type: "triangle", frequency: 520, duration: 0.14, volume: 0.08 * intensity, when: 0.04 });
        pulse({ type: "triangle", frequency: 760, duration: 0.16, volume: 0.06 * intensity, when: 0.09 });
      },
      score() {
        pulse({ type: "triangle", frequency: 660, duration: 0.08, volume: 0.07 * intensity });
        pulse({ type: "triangle", frequency: 880, duration: 0.1, volume: 0.06 * intensity, when: 0.04 });
      },
      success() {
        pulse({ type: "triangle", frequency: 520, duration: 0.1, volume: 0.08 * intensity });
        pulse({ type: "triangle", frequency: 780, duration: 0.12, volume: 0.07 * intensity, when: 0.05 });
        pulse({ type: "triangle", frequency: 1040, duration: 0.16, volume: 0.06 * intensity, when: 0.12 });
      },
      error() {
        pulse({ type: "sawtooth", frequency: 300, duration: 0.11, volume: 0.08 * intensity });
        pulse({ type: "sawtooth", frequency: 220, duration: 0.16, volume: 0.06 * intensity, when: 0.05 });
      },
      hype() {
        pulse({ type: "triangle", frequency: 480, duration: 0.12, volume: 0.08 * intensity });
        pulse({ type: "triangle", frequency: 720, duration: 0.12, volume: 0.07 * intensity, when: 0.05 });
        pulse({ type: "triangle", frequency: 960, duration: 0.18, volume: 0.08 * intensity, when: 0.11 });
      }
    };

    (patterns[name] || patterns.tap)();
  }

  function setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    setStoredPreference(enabled);
    if (!enabled && context && context.state !== "closed") {
      context.suspend().catch(() => {});
    }
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function isEnabled() {
    return enabled;
  }

  return {
    play,
    toggle,
    setEnabled,
    isEnabled
  };
}
