/**
 * DOM 协调层（零高频观察）：
 * - 管理宿主光学样式表与插件 UI 样式表；
 * - 读取并监听宿主明暗模式（仅监听 html / body 属性 + prefers-color-scheme）；
 * - 轻量布局避让（仅监听右侧栏状态与 ResizeObserver，teardown 完整清除 CSS 变量）；
 * - 精工字体栈改写（记录真实原始值，避免冲掉宿主新字号）。
 */

const FONT_STACK =
  '"Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
const MONO_STACK =
  '"Cascadia Mono", "JetBrains Mono", "SF Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, monospace'
const FAMILY_MARKERS = ['-apple-system', 'BlinkMacSystemFont', '"SF Mono"', '"Montserrat"', 'monospace', 'sans-serif']

/** 创建托管样式表，空内容时自动移除节点，销毁时彻底从 DOM 卸载。 */
function createManagedStyle(doc, id) {
  const host = doc && (doc.head || doc.documentElement)
  let el = doc && doc.getElementById ? doc.getElementById(id) : null
  if (!el && doc && doc.createElement) {
    el = doc.createElement('style')
    el.setAttribute('id', id)
    el.setAttribute('data-plugin', PLUGIN_ID)
    el.setAttribute('type', 'text/css')
  }
  const rm = () => {
    if (el && el.parentNode && el.parentNode.removeChild) el.parentNode.removeChild(el)
    else if (el && typeof el.remove === 'function') el.remove()
  }
  return {
    set(css) {
      if (!el || !host) return
      if (!css) {
        rm()
        el.textContent = ''
        return
      }
      if (typeof host.appendChild === 'function') host.appendChild(el)
      el.textContent = css
    },
    destroy: rm,
  }
}

function readScheme(doc) {
  try {
    const win = (doc && doc.defaultView) || (typeof window !== 'undefined' ? window : null)
    if (win && typeof win.getComputedStyle === 'function' && doc.documentElement) {
      const value = win.getComputedStyle(doc.documentElement).colorScheme
      if (value === 'dark' || value === 'light') return value
    }
  } catch (err) {
    /* ignore */
  }
  try {
    if (doc && doc.body && doc.body.getAttribute && doc.body.getAttribute('data-ds-dark-theme') === 'true') {
      return 'dark'
    }
  } catch (err) {
    /* ignore */
  }
  try {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch (err) {
    /* ignore */
  }
  return 'light'
}

function watchScheme(doc, onChange) {
  if (!doc || !doc.documentElement) return () => {}
  let last = readScheme(doc)
  const fire = () => {
    const now = readScheme(doc)
    if (now === last) return
    last = now
    onChange(now)
  }

  let observer = null
  if (typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(fire)
    observer.observe(doc.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'data-ds-theme-source', 'class'],
    })
    if (doc.body) {
      observer.observe(doc.body, {
        attributes: true,
        attributeFilter: ['style', 'data-ds-dark-theme', 'class'],
      })
    }
  }

  let mql = null
  const onMql = () => fire()
  if (typeof matchMedia === 'function') {
    try {
      mql = matchMedia('(prefers-color-scheme: dark)')
      onEv(mql, 'change', onMql)
    } catch (err) {
      mql = null
    }
  }

  return () => {
    if (observer) observer.disconnect()
    onEv(mql, 'change', onMql, 1)
  }
}

/** 根据主内容区右边界换算悬浮工作台右偏移，避开宿主右侧面板。 */
function syncRightOffset(doc) {
  const html = doc && doc.documentElement
  if (!html) return
  const rect = (el) => (el && typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : null)
  const mainRect = rect(qs(doc, '[data-dsh-center-col]'))
  const frameRect = rect(qs(doc, '[data-rightbar-collapsed]'))
  if (mainRect && frameRect) sp(html, '--dss-right-offset', Math.max(0, Math.round(frameRect.right - mainRect.right)) + 14 + 'px')
}

function clearRightOffset(doc) {
  rp(doc && doc.documentElement, '--dss-right-offset')
}

function watchRightOffset(doc, onChange) {
  if (!doc || !doc.documentElement) return () => {}
  let observer = null
  const frame = qs(doc, '[data-rightbar-collapsed]')
  if (typeof MutationObserver !== 'undefined' && frame) {
    observer = new MutationObserver(onChange)
    observer.observe(frame, { attributes: true, attributeFilter: ['data-rightbar-collapsed', 'style', 'class'] })
  }
  let ro = null
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(onChange)
    const main = qs(doc, '[data-dsh-center-col]')
    if (frame) ro.observe(frame)
    if (main) ro.observe(main)
  }
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  onEv(win, 'resize', onChange)

  return () => {
    if (observer) observer.disconnect()
    if (ro) ro.disconnect()
    onEv(win, 'resize', onChange, 1)
  }
}

function rewriteFontValue(value, stack, mono) {
  if (!value) return null
  if (value.indexOf('"Segoe UI Variable Text"') >= 0 || value.indexOf('"Cascadia Mono"') >= 0) return null
  let index = -1
  for (let i = 0; i < FAMILY_MARKERS.length; i++) {
    const at = value.indexOf(FAMILY_MARKERS[i])
    if (at >= 0 && (index < 0 || at < index)) index = at
  }
  if (index < 0) return null
  const head = value.slice(0, index)
  const tail = value.slice(index)
  if (/^\s*"Montserrat"/.test(tail)) return head + '"Montserrat", ' + stack
  const isMono = /SF Mono|JetBrains Mono|Courier|monospace/i.test(tail)
  return head + (isMono ? mono : stack)
}

/**
 * 精工字体管理器：
 * 维护每个字体令牌的最新原始值；宿主切字号覆盖 body.style 时，更新原始值后再重写，
 * 避免旧还原值把宿主新字号冲回旧值。
 */
function createFontManager(doc) {
  const originals = new Map()
  let active = false

  const applyNow = () => {
    const decl = doc && doc.body && doc.body.style
    if (!decl || typeof decl.getPropertyValue !== 'function') return
    const names = []
    for (let i = 0; i < decl.length; i++) names.push(decl[i])
    for (let i = 0; i < names.length; i++) {
      const name = names[i]
      if (!/^--(dsw-font|dsh-font-family|ds-font-family)/.test(name)) continue
      const raw = String(decl.getPropertyValue(name)).trim()
      const next = rewriteFontValue(raw, FONT_STACK, MONO_STACK)
      if (next && next !== raw) {
        originals.set(name, raw)
        decl.setProperty(name, next)
      }
    }
  }

  const restoreNow = () => {
    const decl = doc && doc.body && doc.body.style
    if (decl && typeof decl.setProperty === 'function') {
      originals.forEach((raw, name) => decl.setProperty(name, raw))
    }
    originals.clear()
  }

  let observer = null
  if (typeof MutationObserver !== 'undefined' && doc && doc.body) {
    observer = new MutationObserver(() => {
      if (!active) return
      applyNow()
    })
    observer.observe(doc.body, { attributes: true, attributeFilter: ['style'] })
  }

  return {
    setEnabled(enabled) {
      const next = Boolean(enabled)
      if (next) {
        active = true
        applyNow()
      } else {
        active = false
        restoreNow()
      }
    },
    destroy() {
      active = false
      if (observer) observer.disconnect()
      restoreNow()
    },
  }
}

/**
 * 60fps 鼠标跟随边缘折射光刃控制器（纯 GPU 自定义属性更新、零高频 DOM 观察）：
 * - 单一全局 pointermove + rAF 合并节流；
 * - 针对对话框、概览卡、悬浮抽屉 3 个核心光学载体，160px 磁吸半径内实时更新 --dss-mx / --dss-my / --dss-ma；
 * - 失焦/离开/关闭/停用时 100% 清理所有写入的 CSS 属性。
 */
function createPointerGlowManager(doc) {
  const win =
    typeof window !== 'undefined' && typeof window.addEventListener === 'function'
      ? window
      : doc && doc.defaultView
        ? doc.defaultView
        : null
  const touched = new Set()
  let enabled = false
  let rafId = 0
  let px = -9999
  let py = -9999

  const clearElement = (el) => {
    rp(el, '--dss-mx')
    rp(el, '--dss-my')
    rp(el, '--dss-ma')
  }

  const clearGlobal = () => {
    const html = doc && doc.documentElement
    rp(html, '--dss-gx')
    rp(html, '--dss-gy')
    rp(html, '--dss-ga')
  }

  const clearAll = () => {
    touched.forEach(clearElement)
    touched.clear()
    clearGlobal()
  }

  const distToRect = (x, y, r) => {
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0
    const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0
    return Math.sqrt(dx * dx + dy * dy)
  }

  const updateFrame = () => {
    rafId = 0
    if (!enabled || !doc || typeof doc.querySelectorAll !== 'function') return
    const html = doc.documentElement
    sp(html, '--dss-gx', Math.round(px) + 'px')
    sp(html, '--dss-gy', Math.round(py) + 'px')
    sp(html, '--dss-ga', '1')
    const radius = 165
    const targets = doc.querySelectorAll('[data-composer-card], .dss-dash, .dss-drawer')
    for (let i = 0; i < targets.length; i++) {
      const el = targets[i]
      if (!el || typeof el.getBoundingClientRect !== 'function' || !el.style) continue
      const r = el.getBoundingClientRect()
      if (r.width <= 0 || r.height <= 0) continue
      const dist = distToRect(px, py, r)
      if (dist <= radius) {
        sp(el, '--dss-mx', Math.round(px - r.left) + 'px')
        sp(el, '--dss-my', Math.round(py - r.top) + 'px')
        sp(el, '--dss-ma', Math.max(0.12, 1 - dist / radius).toFixed(3))
        touched.add(el)
      } else if (touched.has(el)) {
        sp(el, '--dss-ma', '0')
      }
    }
  }

  const onMove = (event) => {
    if (!enabled || !event) return
    px = event.clientX
    py = event.clientY
    if (!rafId) {
      rafId = rAF(updateFrame)
      if (!rafId) updateFrame()
    }
  }

  const onLeave = () => {
    px = -9999
    py = -9999
    sp(doc && doc.documentElement, '--dss-ga', '0')
    touched.forEach((el) => sp(el, '--dss-ma', '0'))
  }

  onEv(win, 'pointermove', onMove, 0, { passive: true })
  onEv(win, 'pointerleave', onLeave)
  onEv(win, 'blur', onLeave)

  return {
    setEnabled(next) {
      enabled = Boolean(next)
      if (!enabled) clearAll()
    },
    destroy() {
      enabled = false
      cAF(rafId)
      rafId = 0
      onEv(win, 'pointermove', onMove, 1)
      onEv(win, 'pointerleave', onLeave, 1)
      onEv(win, 'blur', onLeave, 1)
      clearAll()
    },
  }
}

// Only observe public status flags and the event type, never the draft text.
function readPhase(doc) {
  return qs(doc, '[data-dsh-center-col] [data-streaming="true"]') ? 'out' :
    qs(doc, '[data-composer-card][aria-busy="true"],[data-dsh-center-col][aria-busy="true"]') ? 'in' : ''
}

function watchComposer(doc, fn) {
  const input = (e) => {
    const el = e.target
    if (!el.closest) return
    const card = el.closest('[data-composer-card]') || (e.type === 'submit' && qs(el, '[data-composer-card]'))
    if (!card) return
    if (e.type === 'input') fn(card, false)
    else if (e.type === 'submit' || (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !el.closest('button')) ||
      (e.type === 'click' && el.closest('button:is([type="submit"],[aria-label*="发送"],[aria-label*="send" i],[aria-label*="submit" i]):not(:disabled)'))) fn(card, true)
  }
  const bind = rm => {
    for (const e of ['input', 'submit', 'keydown', 'click']) onEv(doc, e, input, rm, true)
  }
  bind(0)
  return () => bind(1)
}
