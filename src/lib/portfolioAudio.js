// Synthesized sci-fi UI & atmospheric audio via Web Audio API (no external audio assets required)

const STORAGE_KEY = "berkat_portfolio_sfx"

function readInitialEnabled() {
  if (typeof window === "undefined") return true
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === null ? true : saved === "true"
  } catch {
    return true
  }
}

class PortfolioSoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = readInitialEnabled()
    this.listeners = new Set()
    this.lastHoverAt = 0
    this.lastGlitchAt = 0
    this.lastWhooshAt = 0
    this._unlockBound = false
    this._bindAutoUnlock()
  }

  _bindAutoUnlock() {
    if (this._unlockBound || typeof window === "undefined") return
    this._unlockBound = true

    const handleGesture = () => {
      this.unlock()
    }

    window.addEventListener("pointerdown", handleGesture, { passive: true })
    window.addEventListener("keydown", handleGesture, { passive: true })
  }

  unlock() {
    if (typeof window === "undefined" || !this.enabled) return false
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      try {
        this.ctx = new AudioCtx()
      } catch {
        return false
      }
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx.state === "running"
  }

  isEnabled() {
    return this.enabled
  }

  setEnabled(next) {
    this.enabled = Boolean(next)
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(this.enabled))
      } catch {
        // Ignore storage restrictions
      }
    }
    if (this.enabled) {
      this.unlock()
      this.click()
    }
    this._notify()
  }

  toggle() {
    this.setEnabled(!this.enabled)
    return this.enabled
  }

  subscribe(fn) {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  _notify() {
    for (const fn of this.listeners) {
      fn(this.enabled)
    }
  }

  _canPlay() {
    if (!this.enabled || typeof window === "undefined") return false
    this._bindAutoUnlock()
    if (!this.ctx || this.ctx.state !== "running") return false
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false
    return true
  }

  _tone({
    freq,
    slideTo = null,
    type = "sine",
    duration = 0.08,
    volume = 0.05,
    delay = 0,
  }) {
    if (!this._canPlay()) return
    try {
      const now = this.ctx.currentTime + delay
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freq, now)
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration)
      }

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.008, duration * 0.2))
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + duration + 0.015)
    } catch {
      // Safe fallback if audio context is interrupted
    }
  }

  hover() {
    const now = performance.now()
    if (now - this.lastHoverAt < 55) return
    this.lastHoverAt = now
    this._tone({
      freq: 980,
      slideTo: 1360,
      type: "sine",
      duration: 0.045,
      volume: 0.022,
    })
  }

  click() {
    this.unlock()
    if (!this._canPlay()) return
    // Punchy cyber low-end thud + crisp high transient
    this._tone({
      freq: 170,
      slideTo: 52,
      type: "triangle",
      duration: 0.09,
      volume: 0.085,
    })
    this._tone({
      freq: 1450,
      slideTo: 620,
      type: "sine",
      duration: 0.04,
      volume: 0.035,
    })
  }

  shockwave() {
    if (!this._canPlay()) return
    this._tone({
      freq: 120,
      slideTo: 38,
      type: "sine",
      duration: 0.16,
      volume: 0.06,
    })
    this._tone({
      freq: 640,
      slideTo: 220,
      type: "sine",
      duration: 0.09,
      volume: 0.02,
    })
  }

  glitchTick() {
    const now = performance.now()
    if (now - this.lastGlitchAt < 45) return
    this.lastGlitchAt = now
    const randomFreq = 850 + Math.random() * 900
    this._tone({
      freq: randomFreq,
      slideTo: randomFreq * 0.82,
      type: "square",
      duration: 0.025,
      volume: 0.009,
    })
  }

  laserSweep() {
    const now = performance.now()
    if (now - this.lastWhooshAt < 350) return
    this.lastWhooshAt = now
    this._tone({
      freq: 220,
      slideTo: 880,
      type: "sine",
      duration: 0.22,
      volume: 0.022,
    })
  }

  powerUp() {
    this.unlock()
    if (!this._canPlay()) return
    const notes = [440, 554.37, 659.25, 880, 1108.73]
    notes.forEach((freq, idx) => {
      this._tone({
        freq,
        slideTo: freq * 1.03,
        type: "triangle",
        duration: 0.22,
        volume: 0.045,
        delay: idx * 0.055,
      })
    })
  }

  christmasChime() {
    this.unlock()
    if (!this._canPlay()) return
    // Jingle-bell sparkle motif (E5, E5, E5, E5, G5, C5, D5, E5)
    const motif = [
      { freq: 659.25, delay: 0, dur: 0.14 },
      { freq: 659.25, delay: 0.14, dur: 0.14 },
      { freq: 659.25, delay: 0.28, dur: 0.26 },
      { freq: 783.99, delay: 0.54, dur: 0.16 },
      { freq: 523.25, delay: 0.70, dur: 0.18 },
      { freq: 587.33, delay: 0.88, dur: 0.16 },
      { freq: 659.25, delay: 1.04, dur: 0.42 },
    ]
    motif.forEach(({ freq, delay, dur }) => {
      this._tone({
        freq,
        type: "sine",
        duration: dur,
        volume: 0.038,
        delay,
      })
      // Shimmer octave harmonic
      this._tone({
        freq: freq * 2,
        type: "triangle",
        duration: dur * 0.75,
        volume: 0.014,
        delay,
      })
    })
  }
}

export const portfolioAudio = new PortfolioSoundEngine()
