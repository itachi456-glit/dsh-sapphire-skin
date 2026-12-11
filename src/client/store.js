/**
 * 偏好状态管理与双通道持久化（ctx.configForms + localStorage）。
 */

function clampNum(value, min, max, fallback) {
  if (typeof value !== 'number' || !isFinite(value)) return fallback
  if (value < min || value > max) return fallback
  return value
}

function sanitizePrefs(raw) {
  const prefs = Object.assign({}, DEFAULT_PREFS)
  if (raw && typeof raw === 'object') {
    const keys = Object.keys(DEFAULT_PREFS)
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]
      const value = raw[key]
      if (typeof value === typeof DEFAULT_PREFS[key]) prefs[key] = value
    }
  }
  if (!findTheme(prefs.theme)) prefs.theme = DEFAULT_PREFS.theme
  if (VALID_COLOR_MODES.indexOf(prefs.colorMode) < 0) prefs.colorMode = DEFAULT_PREFS.colorMode
  if (!ACCENTS.some((a) => a.id === prefs.accent)) prefs.accent = DEFAULT_PREFS.accent
  if (VALID_CORNERS.indexOf(prefs.corners) < 0) prefs.corners = DEFAULT_PREFS.corners
  if (VALID_MOTIONS.indexOf(prefs.motion) < 0) prefs.motion = DEFAULT_PREFS.motion
  if (VALID_WALLPAPERS.indexOf(prefs.wallpaper) < 0) prefs.wallpaper = DEFAULT_PREFS.wallpaper
  prefs.surfaceIntensity = clampNum(prefs.surfaceIntensity, 0, 1, DEFAULT_PREFS.surfaceIntensity)
  prefs.wallpaperBlur = clampNum(prefs.wallpaperBlur, 0, 36, DEFAULT_PREFS.wallpaperBlur)
  prefs.wallpaperBrightness = clampNum(prefs.wallpaperBrightness, 0.35, 1.25, DEFAULT_PREFS.wallpaperBrightness)
  prefs.wallpaperScrim = clampNum(prefs.wallpaperScrim, 0.15, 0.95, DEFAULT_PREFS.wallpaperScrim)
  return prefs
}

function readHostConfig(configForms) {
  try {
    if (!configForms || typeof configForms.get !== 'function') return null
    const form = configForms.get(PLUGIN_ID)
    if (!form || form.status === 'unavailable') return null
    const val = typeof form.getValue === 'function' ? form.getValue() : form.value
    return val && typeof val === 'object' ? val : null
  } catch (err) {
    return null
  }
}

function writeHostConfig(configForms, prefs) {
  try {
    if (!configForms || typeof configForms.get !== 'function') return false
    const form = configForms.get(PLUGIN_ID)
    if (!form || form.status === 'unavailable') return false
    if (typeof form.setValue === 'function') {
      form.setValue(prefs)
      return true
    }
    if (typeof form.save === 'function') {
      form.save(prefs)
      return true
    }
    return false
  } catch (err) {
    return false
  }
}

function createStore(storage, configForms) {
  let prefs = sanitizePrefs(null)
  let storageChannel = 'memory'
  const listeners = []

  const read = () => {
    const hostData = readHostConfig(configForms)
    if (hostData) {
      prefs = sanitizePrefs(hostData)
      storageChannel = 'configForms'
      return
    }
    try {
      const raw = storage && typeof storage.getItem === 'function' ? storage.getItem(STORAGE_KEY) : null
      if (raw) {
        prefs = sanitizePrefs(JSON.parse(raw))
        storageChannel = 'localStorage'
      } else if (storage && typeof storage.setItem === 'function') {
        storageChannel = 'localStorage'
      }
    } catch (err) {
      prefs = sanitizePrefs(null)
    }
  }

  const write = () => {
    const hostSaved = writeHostConfig(configForms, prefs)
    if (hostSaved) storageChannel = 'configForms'
    try {
      if (storage && typeof storage.setItem === 'function') {
        storage.setItem(STORAGE_KEY, JSON.stringify(prefs))
        if (!hostSaved) storageChannel = 'localStorage'
      }
    } catch (err) {
      /* ignore */
    }
  }

  const notify = () => {
    for (let i = 0; i < listeners.length; i++) {
      try {
        listeners[i](prefs)
      } catch (err) {
        /* ignore */
      }
    }
  }

  read()

  return {
    get() {
      return prefs
    },
    channel() {
      return storageChannel
    },
    set(patch) {
      if (!patch || typeof patch !== 'object') return
      const next = Object.assign({}, prefs)
      let changed = false
      const keys = Object.keys(patch)
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i]
        if (!(key in DEFAULT_PREFS)) continue
        const value = patch[key]
        if (typeof value !== typeof DEFAULT_PREFS[key]) continue
        if (next[key] === value) continue
        next[key] = value
        changed = true
      }
      if (!changed) return
      prefs = sanitizePrefs(next)
      write()
      notify()
    },
    reset() {
      prefs = sanitizePrefs(null)
      write()
      notify()
    },
    exportJson() {
      return JSON.stringify({ schema: PLUGIN_ID, version: VERSION, prefs }, null, 2)
    },
    importJson(rawText) {
      try {
        const parsed = typeof rawText === 'string' ? JSON.parse(rawText) : rawText
        if (!parsed || typeof parsed !== 'object') return false
        const candidate = parsed.prefs && typeof parsed.prefs === 'object' ? parsed.prefs : parsed
        if (typeof candidate !== 'object') return false
        const hasValidKey = Object.keys(candidate).some((k) => k in DEFAULT_PREFS)
        if (!hasValidKey) return false
        prefs = sanitizePrefs(candidate)
        write()
        notify()
        return true
      } catch (err) {
        return false
      }
    },
    subscribe(listener) {
      if (typeof listener !== 'function') return () => {}
      listeners.push(listener)
      return () => {
        const idx = listeners.indexOf(listener)
        if (idx >= 0) listeners.splice(idx, 1)
      }
    },
  }
}
