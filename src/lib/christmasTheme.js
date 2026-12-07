const STORAGE_KEY = "berkat_christmas_theme_v1"

function readInitial() {
  if (typeof window === "undefined") return true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return true // Default ON for Christmas season
    return raw === "true"
  } catch {
    return true
  }
}

class ChristmasThemeStore {
  constructor() {
    this.enabled = readInitial()
    this.listeners = new Set()
    this._syncDom()
  }

  _syncDom() {
    if (typeof document === "undefined") return
    document.documentElement.classList.toggle("theme-christmas", this.enabled)
  }

  isEnabled() {
    return this.enabled
  }

  setEnabled(next) {
    const val = Boolean(next)
    if (this.enabled === val) return
    this.enabled = val
    try {
      window.localStorage.setItem(STORAGE_KEY, String(val))
    } catch {}
    this._syncDom()
    this.listeners.forEach((fn) => fn(val))
  }

  toggle() {
    this.setEnabled(!this.enabled)
    return this.enabled
  }

  subscribe(fn) {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }
}

export const christmasTheme = new ChristmasThemeStore()
