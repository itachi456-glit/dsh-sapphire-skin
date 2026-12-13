/** 本地媒体存储与壁纸挂载。 */

function openMediaDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    try {
      const req = indexedDB.open(MEDIA_DB_NAME, 1)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) db.createObjectStore(MEDIA_STORE_NAME)
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error || new Error('IndexedDB open failed'))
    } catch (err) {
      reject(err)
    }
  })
}

function createMediaManager() {
  let currentRecord = null
  let currentUrl = null
  const listeners = []

  const notify = () => {
    for (let i = 0; i < listeners.length; i++) {
      try {
        listeners[i](getInfo())
      } catch (err) {
        /* ignore */
      }
    }
  }

  const revokeCurrent = () => {
    if (currentUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try {
        URL.revokeObjectURL(currentUrl)
      } catch (err) {
        /* ignore */
      }
    }
    currentUrl = null
  }

  const getInfo = () => ({
    hasMedia: Boolean(currentRecord && currentUrl),
    name: currentRecord ? currentRecord.name : '',
    type: currentRecord ? currentRecord.type : '',
    url: currentUrl,
  })

  const setRecord = (record) => {
    revokeCurrent()
    currentRecord = record || null
    if (currentRecord && currentRecord.blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      try {
        currentUrl = URL.createObjectURL(currentRecord.blob)
      } catch (err) {
        currentUrl = null
      }
    }
    notify()
  }

  return {
    getInfo,
    subscribe(fn) {
      if (typeof fn !== 'function') return () => {}
      listeners.push(fn)
      return () => {
        const idx = listeners.indexOf(fn)
        if (idx >= 0) listeners.splice(idx, 1)
      }
    },
    async load() {
      try {
        const db = await openMediaDb()
        await new Promise((resolve) => {
          const req = db.transaction(MEDIA_STORE_NAME, 'readonly').objectStore(MEDIA_STORE_NAME).get(MEDIA_KEY)
          req.onsuccess = () => {
            if (req.result && req.result.blob) setRecord(req.result)
            resolve()
          }
          req.onerror = () => resolve()
        })
      } catch (err) {
        /* ignore */
      }
      return getInfo()
    },
    async saveFile(file) {
      if (!file) throw new Error('No file provided')
      const record = { blob: file, name: file.name || 'wallpaper', type: file.type || '' }
      setRecord(record)
      try {
        const db = await openMediaDb()
        await new Promise((resolve) => {
          const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite')
          tx.objectStore(MEDIA_STORE_NAME).put(record, MEDIA_KEY)
          tx.oncomplete = tx.onerror = () => resolve()
        })
      } catch (err) {
        /* ignore */
      }
      return getInfo()
    },
    async clear() {
      setRecord(null)
      try {
        const db = await openMediaDb()
        await new Promise((resolve) => {
          const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite')
          tx.objectStore(MEDIA_STORE_NAME).delete(MEDIA_KEY)
          tx.oncomplete = tx.onerror = () => resolve()
        })
      } catch (err) {
        /* ignore */
      }
      return getInfo()
    },
    destroy() {
      revokeCurrent()
      currentRecord = null
      listeners.length = 0
    },
  }
}

/** 挂载氛围背景/壁纸层，返回完整清理函数。 */
function mountWallpaper(doc, mode, mediaInfo, seed, dark, animated, whaleOn, hooks) {
  if (!doc || !doc.body || !doc.createElement || mode === 'none') return () => {}
  const stale = doc.querySelectorAll ? doc.querySelectorAll('[' + WALLPAPER_ATTR + ']') : []
  for (let i = 0; i < stale.length; i++) if (stale[i] && isFn(stale[i].remove)) stale[i].remove()

  const mk = (tag, cls, p) => {
    const el = doc.createElement(tag)
    if (cls) el.setAttribute('class', cls)
    if (p) p.appendChild(el)
    return el
  }
  const container = mk('div')
  container.setAttribute(WALLPAPER_ATTR, mode)
  container.setAttribute('aria-hidden', 'true')

  const isScene = mode !== 'custom'
  let stopCanvas = null
  if (isScene) {
    if (mode === 'liquid-sapphire') {
      const flow = mk('div', 'dss-wp-flow', container)
      ;['a', 'b', 'c'].forEach((k) => mk('div', 'dss-flow-orb dss-flow-' + k, flow))
    }
    stopCanvas = startAmbientCanvas(doc, mk('canvas', 'dss-wp-canvas', container), mode, seed, dark, animated, whaleOn !== false, hooks)
  } else if (mode === 'custom' && mediaInfo && mediaInfo.hasMedia && mediaInfo.url) {
    const isVideo = String(mediaInfo.type || '').toLowerCase().startsWith('video/')
    const el = mk(isVideo ? 'video' : 'img', 'dss-wp-media', container)
    el.setAttribute('src', mediaInfo.url)
    if (isVideo) {
      ;['autoplay', 'loop', 'muted', 'playsinline'].forEach((a) => el.setAttribute(a, ''))
      el.muted = true
    } else el.setAttribute('alt', '')
  }

  mk('div', 'dss-wp-scrim', container)
  if (mode === 'liquid-sapphire') {
    mk('div', 'dss-wp-grid', container)
    mk('div', 'dss-wp-probe', container)
    mk('div', 'dss-wp-sweep', container)
  }

  if (doc.body.firstChild) doc.body.insertBefore(container, doc.body.firstChild)
  else doc.body.appendChild(container)

  return () => {
    if (stopCanvas) stopCanvas()
    if (container.parentNode && container.parentNode.removeChild) container.parentNode.removeChild(container)
    else if (isFn(container.remove)) container.remove()
  }
}
