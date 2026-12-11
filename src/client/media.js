/**
 * 氛围背景与壁纸工作室引擎：
 * - matrix-mist（深海微晶矩阵）：低对比度极克制科技暗纹，支持限帧与页面隐藏 0fps 休眠；
 * - starfield（星海微尘）：缓慢漂浮的蓝宝石微光星尘粒子（失焦 0fps 休眠）；
 * - aurora / frost-caustic：纯 CSS 蓝宝石流体光晕；
 * - custom：本地图片 / MP4 / WebM 视频壁纸（IndexedDB 本地持久 + ObjectURL 回收）。
 */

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

/**
 * 原创蓝宝石微晶矩阵 / 星海微尘 Canvas 渲染器：
 * - 极克制低对比度（绝不干扰正文阅读）；
 * - 失焦/隐藏自动暂停至 0fps；
 * - reducedMotion 或 motion=off 时只渲染静态首帧。
 */
function startAmbientCanvas(doc, canvas, mode, seed, dark, animated) {
  if (!canvas || typeof canvas.getContext !== 'function') return () => {}
  const g = canvas.getContext('2d')
  if (!g) return () => {}

  const win = (doc && doc.defaultView) || (typeof window !== 'undefined' ? window : null)
  let width = 1280
  let height = 800
  let rafId = 0
  let lastDraw = 0
  let stopped = false

  const rgbAccent = parseHex(seed.accentText)
  const rgbFill = parseHex(seed.accentFill)
  const rgbText = parseHex(seed.text1)
  const rgbCyan = dark ? [56, 189, 248] : rgbFill
  const rgbHi = dark ? [224, 242, 254] : rgbAccent
  const rgbIndigo = dark ? [129, 140, 248] : [79, 70, 229]
  const PI2 = Math.PI * 2
  const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'
  const glyphs = '0123456789ABCDEFabcdef.:+*/=-<>[]'

  const resize = () => {
    width = (win && win.innerWidth) || 1280
    height = (win && win.innerHeight) || 800
    canvas.width = width
    canvas.height = height
  }
  resize()

  const stars = []
  if (mode === 'starfield' || mode === 'liquid-sapphire') {
    const count = mode === 'liquid-sapphire' ? 24 : 64
    for (let i = 0; i < count; i++) {
      stars.push({
        x: ((i * 197.3 + 0.13) % 1) * width,
        y: ((i * 353.7 + 0.27) % 1) * height,
        r: mode === 'liquid-sapphire' ? 0.85 + (i % 3) * 0.5 : 0.8 + (i % 3) * 0.65,
        vy: -0.09 - (i % 5) * 0.04,
        vx: ((i % 7) - 3) * 0.025,
        phase: i * 0.7,
      })
    }
  }

  // 蓝宝石光子数据脉（严格沿 32px 精密网格滑行，经过 128px 主节点随机 90° 路由并触发拐点星闪）
  const GRID = 32
  const MAJOR = 128
  const pulses = []
  const flashes = []
  const pulsePalette = [rgbCyan, rgbAccent, rgbIndigo]
  const spawnPulse = (i, rnd) => {
    const hz = i % 2 === 0
    const dir = hz ? (i % 4 === 0 ? 0 : 1) : i % 4 === 1 ? 2 : 3
    const cg = Math.max(4, Math.floor(width / GRID))
    const rg = Math.max(4, Math.floor(height / GRID))
    const gx = Math.max(1, (((i * 7 + (rnd ? 3 : Math.floor(Math.random() * cg))) % (cg - 1)) + 1)) * GRID
    const gy = Math.max(1, (((i * 5 + (rnd ? 2 : Math.floor(Math.random() * rg))) % (rg - 1)) + 1)) * GRID
    return {
      x: hz ? (rnd ? ((i * 211) % Math.max(120, width)) : dir === 0 ? -40 : width + 40) : gx,
      y: hz ? gy : rnd ? ((i * 157) % Math.max(120, height)) : dir === 2 ? -40 : height + 40,
      dir,
      spd: 1.5 + (i % 4) * 0.32,
      len: 68 + (i % 3) * 24,
      col: pulsePalette[i % 3],
      cd: 0,
    }
  }
  if (mode === 'liquid-sapphire') {
    for (let i = 0; i < 7; i++) pulses.push(spawnPulse(i, true))
  }

  const drawTelemetryArc = (cx, cy, r1, r2, ang, ab) => {
    const hd = typeof g.setLineDash === 'function'
    if (typeof g.save === 'function') g.save()
    g.strokeStyle = rgba(rgbCyan, ab)
    g.lineWidth = 0.9
    if (hd) g.setLineDash([28, 16, 6, 16])
    g.beginPath()
    g.arc(cx, cy, r1, ang, ang + Math.PI * 1.45)
    g.stroke()
    g.strokeStyle = rgba(rgbIndigo, ab * 0.85)
    g.lineWidth = 0.75
    if (hd) g.setLineDash([6, 14])
    g.beginPath()
    g.arc(cx, cy, r2, -ang * 1.35, -ang * 1.35 + Math.PI * 1.25)
    g.stroke()
    if (hd) g.setLineDash([])
    g.strokeStyle = rgba(rgbCyan, ab * 0.85)
    g.lineWidth = 0.7
    g.beginPath()
    for (let k = 0; k < 12; k++) {
      const a = ang * 0.5 + (k * Math.PI) / 6
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      const ln = k % 3 === 0 ? 7 : 3.5
      g.moveTo(cx + ca * (r1 - ln), cy + sa * (r1 - ln))
      g.lineTo(cx + ca * (r1 + 1.5), cy + sa * (r1 + 1.5))
    }
    g.stroke()
    g.fillStyle = rgba(rgbHi, ab * 4.2)
    g.beginPath()
    g.arc(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, 1.9, 0, PI2)
    g.fill()
    if (typeof g.restore === 'function') g.restore()
  }

  const cols = Math.max(24, Math.floor(width / 26))
  const rows = Math.max(18, Math.floor(height / 20))

  const drawFrame = (ts) => {
    g.clearRect(0, 0, width, height)
    if (mode === 'liquid-sapphire') {
      const t = ts * 0.00042
      const bands = [
        [0.24, 32, 1.5, 1, rgbAccent, 26, dark ? 0.068 : 0.06],
        [0.45, 40, 1.2, -0.78, rgbFill, 34, dark ? 0.075 : 0.056],
        [0.69, 34, 1.75, 0.65, rgbIndigo, 30, dark ? 0.06 : 0.048],
        [0.85, 26, 1.35, -0.92, rgbCyan, 20, dark ? 0.065 : 0.052],
      ]
      for (let b = 0; b < 4; b++) {
        const bd = bands[b]
        const baseY = height * bd[0]
        const grad = g.createLinearGradient(0, 0, width, 0)
        grad.addColorStop(0, rgba(bd[4], 0))
        grad.addColorStop(0.22, rgba(bd[4], bd[6]))
        grad.addColorStop(0.55, rgba(bd[4], bd[6] * 1.45))
        grad.addColorStop(0.82, rgba(bd[4], bd[6]))
        grad.addColorStop(1, rgba(bd[4], 0))

        g.beginPath()
        for (let x = 0; x <= width; x += 48) {
          const nx = x / Math.max(1, width)
          const py = baseY + Math.sin(nx * PI2 * bd[2] + t * bd[3] + b * 1.4) * bd[1] + Math.cos(nx * Math.PI * 3.1 - t * bd[3] * 0.7 + b) * (bd[1] * 0.42)
          if (x === 0) g.moveTo(x, py)
          else g.lineTo(x, py)
        }
        g.strokeStyle = grad
        g.lineWidth = bd[5]
        g.lineCap = 'round'
        g.stroke()
        g.strokeStyle = rgba(bd[4], bd[6] * 2)
        g.lineWidth = 1.05
        g.stroke()
      }

      // 128px 主坐标交点「+」光学十字准星
      const midX = width * 0.52
      const midY = height * 0.48
      const maxD = Math.hypot(midX, midY) || 1
      g.lineWidth = 0.85
      for (let gx = MAJOR; gx < width; gx += MAJOR) {
        for (let gy = MAJOR; gy < height; gy += MAJOR) {
          const ra = (dark ? 0.08 : 0.09) + (Math.hypot(gx - midX, gy - midY) / maxD) * (dark ? 0.14 : 0.12)
          g.strokeStyle = rgba(rgbCyan, ra)
          g.beginPath()
          g.moveTo(gx - 3.5, gy)
          g.lineTo(gx + 3.5, gy)
          g.moveTo(gx, gy - 3.5)
          g.lineTo(gx, gy + 3.5)
          g.stroke()
        }
      }

      // 远景双环异步光学星盘刻度弧
      const arcBase = dark ? 0.11 : 0.095
      const ang = animated ? ts * 0.000048 : 0.35
      drawTelemetryArc(width * 0.87, height * 0.22, 224, 178, ang, arcBase)
      drawTelemetryArc(width * 0.13, height * 0.84, 166, 126, -ang * 1.15 + 1.1, arcBase * 0.88)

      // 沿 32px 网格滑行的蓝宝石光子数据脉 + 拐点脉冲波
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i]
        const dx = p.dir === 0 ? 1 : p.dir === 1 ? -1 : 0
        const dy = p.dir === 2 ? 1 : p.dir === 3 ? -1 : 0
        if (animated) {
          p.x += dx * p.spd
          p.y += dy * p.spd
          if (p.cd > 0) p.cd--
          const nx = Math.round(p.x / MAJOR) * MAJOR
          const ny = Math.round(p.y / MAJOR) * MAJOR
          if (p.cd === 0 && Math.abs(p.x - nx) < p.spd * 0.65 && Math.abs(p.y - ny) < p.spd * 0.65 && p.x > 64 && p.x < width - 64 && p.y > 64 && p.y < height - 64) {
            if (Math.random() < 0.38) {
              p.x = nx
              p.y = ny
              p.dir = p.dir < 2 ? (Math.random() < 0.5 ? 2 : 3) : Math.random() < 0.5 ? 0 : 1
              p.cd = 28
              if (flashes.length < 12) flashes.push({ x: nx, y: ny, age: 0, max: 24, col: p.col })
            } else {
              p.cd = 16
            }
          }
          if (p.x < -120 || p.x > width + 120 || p.y < -120 || p.y > height + 120) {
            pulses[i] = spawnPulse(i, false)
            continue
          }
        }
        const tx = p.x - dx * p.len
        const ty = p.y - dy * p.len
        const pg = g.createLinearGradient(p.x, p.y, tx, ty)
        pg.addColorStop(0, rgba(rgbHi, dark ? 0.82 : 0.68))
        pg.addColorStop(0.28, rgba(p.col, dark ? 0.48 : 0.38))
        pg.addColorStop(1, rgba(p.col, 0))
        g.strokeStyle = pg
        g.lineWidth = 1.4
        g.lineCap = 'round'
        g.beginPath()
        g.moveTo(p.x, p.y)
        g.lineTo(tx, ty)
        g.stroke()
        g.fillStyle = rgba(rgbHi, dark ? 0.9 : 0.72)
        g.beginPath()
        g.arc(p.x, p.y, 1.75, 0, PI2)
        g.fill()
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i]
        const k = f.age / f.max
        g.strokeStyle = rgba(f.col, (1 - k) * (dark ? 0.52 : 0.42))
        g.lineWidth = 0.9
        g.beginPath()
        g.arc(f.x, f.y, 2.5 + k * 13, 0, PI2)
        g.stroke()
        if (++f.age >= f.max) flashes.splice(i, 1)
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (animated) {
          s.y += s.vy
          s.x += s.vx
          if (s.y < -6) s.y = height + 6
          if (s.x < -6) s.x = width + 6
          if (s.x > width + 6) s.x = -6
        }
        g.fillStyle = rgba(i % 2 === 0 ? rgbCyan : rgbFill, (dark ? 0.26 : 0.22) * (0.35 + 0.65 * Math.sin(ts * 0.0014 + s.phase)))
        g.beginPath()
        g.arc(s.x, s.y, s.r, 0, PI2)
        g.fill()
      }
      return
    }
    if (mode === 'matrix-mist') {
      g.font = '11px "Cascadia Mono", Consolas, monospace'
      const tick = Math.floor(ts / 900)
      const baseAlpha = dark ? 0.11 : 0.085
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hash = Math.sin((r * 73 + c * 37 + tick * 0.4) * 12.9898) * 43758.5453
          const frac = hash - Math.floor(hash)
          if (frac < 0.36) continue
          const hi = frac > 0.92
          g.fillStyle = rgba(hi ? rgbAccent : rgbText, hi ? baseAlpha * 2.2 : baseAlpha * (0.48 + frac * 0.65))
          g.fillText(glyphs[Math.floor(frac * glyphs.length) % glyphs.length], c * 26 + 8, r * 20 + 14)
        }
      }
      return
    }

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i]
      if (animated) {
        s.y += s.vy
        if (s.y < -4) s.y = height + 4
      }
      g.fillStyle = rgba(i % 3 === 0 ? rgbAccent : rgbText, (dark ? 0.28 : 0.22) * (0.45 + 0.55 * Math.sin(ts * 0.0012 + s.phase)))
      g.beginPath()
      g.arc(s.x, s.y, s.r, 0, PI2)
      g.fill()
    }
  }

  drawFrame(0)

  const loop = (ts) => {
    if (stopped) return
    if (doc && doc.hidden) {
      rafId = 0
      return
    }
    const interval = mode === 'matrix-mist' ? 700 : mode === 'liquid-sapphire' ? 40 : 55
    if (ts - lastDraw >= interval) {
      lastDraw = ts
      drawFrame(ts)
    }
    if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(loop)
  }

  const onVis = () => {
    if (stopped || !animated) return
    if (!doc.hidden && !rafId && typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(loop)
    }
  }

  if (animated && typeof requestAnimationFrame === 'function') {
    rafId = requestAnimationFrame(loop)
  }
  if (win && typeof win.addEventListener === 'function') win.addEventListener('resize', resize)
  if (doc && typeof doc.addEventListener === 'function') doc.addEventListener('visibilitychange', onVis)

  return () => {
    stopped = true
    if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId)
    if (win && typeof win.removeEventListener === 'function') win.removeEventListener('resize', resize)
    if (doc && typeof doc.removeEventListener === 'function') doc.removeEventListener('visibilitychange', onVis)
  }
}

/** 挂载氛围背景/壁纸层，返回完整清理函数。 */
function mountWallpaper(doc, mode, mediaInfo, seed, dark, animated) {
  if (!doc || !doc.body || !doc.createElement || mode === 'none') return () => {}
  const stale = doc.querySelectorAll ? doc.querySelectorAll('[' + WALLPAPER_ATTR + ']') : []
  for (let i = 0; i < stale.length; i++) {
    if (stale[i] && typeof stale[i].remove === 'function') stale[i].remove()
  }

  const container = doc.createElement('div')
  container.setAttribute(WALLPAPER_ATTR, mode)
  container.setAttribute('aria-hidden', 'true')

  if (mode === 'liquid-sapphire' || mode === 'aurora' || mode === 'frost-caustic') {
    const flow = doc.createElement('div')
    flow.setAttribute('class', 'dss-wp-flow')
    const orbs = ['dss-flow-a', 'dss-flow-b', 'dss-flow-c']
    for (let i = 0; i < orbs.length; i++) {
      const orb = doc.createElement('div')
      orb.setAttribute('class', 'dss-flow-orb ' + orbs[i])
      flow.appendChild(orb)
    }
    container.appendChild(flow)
  }

  let stopCanvas = null
  if (mode === 'liquid-sapphire' || mode === 'matrix-mist' || mode === 'starfield') {
    const canvas = doc.createElement('canvas')
    canvas.setAttribute('class', 'dss-wp-canvas')
    container.appendChild(canvas)
    stopCanvas = startAmbientCanvas(doc, canvas, mode, seed, dark, animated)
  } else if (mode === 'custom' && mediaInfo && mediaInfo.hasMedia && mediaInfo.url) {
    const isVideo = String(mediaInfo.type || '').toLowerCase().startsWith('video/')
    if (isVideo) {
      const video = doc.createElement('video')
      video.setAttribute('class', 'dss-wp-media')
      video.setAttribute('src', mediaInfo.url)
      video.setAttribute('autoplay', '')
      video.setAttribute('loop', '')
      video.setAttribute('muted', '')
      video.setAttribute('playsinline', '')
      video.muted = true
      container.appendChild(video)
    } else {
      const img = doc.createElement('img')
      img.setAttribute('class', 'dss-wp-media')
      img.setAttribute('src', mediaInfo.url)
      img.setAttribute('alt', '')
      container.appendChild(img)
    }
  }

  const scrim = doc.createElement('div')
  scrim.setAttribute('class', 'dss-wp-scrim')
  container.appendChild(scrim)

  if (mode === 'liquid-sapphire' || mode === 'matrix-mist' || mode === 'frost-caustic') {
    const addLayer = (cls) => {
      const el = doc.createElement('div')
      el.setAttribute('class', cls)
      container.appendChild(el)
    }
    addLayer('dss-wp-grid')
    addLayer('dss-wp-probe')
    if (mode === 'liquid-sapphire' || mode === 'frost-caustic') addLayer('dss-wp-sweep')
  }

  if (doc.body.firstChild) doc.body.insertBefore(container, doc.body.firstChild)
  else doc.body.appendChild(container)

  return () => {
    if (stopCanvas) stopCanvas()
    if (container.parentNode && container.parentNode.removeChild) container.parentNode.removeChild(container)
    else if (typeof container.remove === 'function') container.remove()
  }
}
