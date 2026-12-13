/**
 * 装配与生命周期入口（v0.3）：
 * - 智能明暗联动：通过 ctx.theme.setTheme 同步用户选择的深海暗夜 / 晨晶浅色 / 跟随系统，
 *   一键还原或卸载时自动恢复进入前的宿主偏好；
 * - 所有副作用统一进入 ledger，由 ctx.effect(() => teardown) 托管回收；
 * - 快捷键 Alt+Shift+S 切换右上角控制中心。
 */

const warn = (m, e) => console.warn('[dsh-sapphire-skin] ' + m, e)

function createLedger() {
  const cleanups = []
  return {
    add(fn) {
      if (typeof fn === 'function') cleanups.push(fn)
    },
    run() {
      while (cleanups.length) {
        const fn = cleanups.pop()
        try {
          fn()
        } catch (err) {
          warn('cleanup failed', err)
        }
      }
    },
  }
}

/** 轻量读取输入框几何坐标，用于定位首页概览卡与像素伴侣（零全树 DOM 观察）。 */
/**
 * 从计算样式的 transform 矩阵里读出浏览器当前真实生效的垂直位移（px），
 * 用于防抖：绝不假设位移已生效，彻底消灭状态震荡闪烁。
 */
function readComputedTranslateY(doc, el) {
  if (!el) return 0
  try {
    const win = (doc && doc.defaultView) || (typeof window !== 'undefined' ? window : null)
    if (!win || typeof win.getComputedStyle !== 'function') return 0
    const tr = win.getComputedStyle(el).transform
    if (!tr || tr === 'none') return 0
    const m2d = tr.match(/^matrix\(([^)]+)\)$/)
    if (m2d) {
      const parts = m2d[1].split(',')
      const ty = parseFloat(parts[5])
      return isFinite(ty) ? ty : 0
    }
    const m3d = tr.match(/^matrix3d\(([^)]+)\)$/)
    if (m3d) {
      const parts = m3d[1].split(',')
      const ty = parseFloat(parts[13])
      return isFinite(ty) ? ty : 0
    }
  } catch (err) {
    /* ignore */
  }
  return 0
}

/**
 * 找到空会话页包裹「工作区选择 + 输入框」的局部容器（宽度贴近输入框且高度不超过 360px）。
 * 绝不触碰 #root 或 [data-dsh-center-col] 等大布局容器。
 */
function findComposerBlock(doc, composer, compRect) {
  if (!composer || !compRect) return null
  const center = qs(doc, '[data-dsh-center-col]')
  let node = composer.parentElement
  let candidate = composer
  for (let depth = 0; depth < 3 && node && node !== center && node !== doc.body; depth++) {
    const r = typeof node.getBoundingClientRect === 'function' ? node.getBoundingClientRect() : null
    if (!r || r.height > 360 || r.width > compRect.width + 80) break
    candidate = node
    node = node.parentElement
  }
  return candidate
}

/** 轻量读取输入框真实几何坐标，并通过 CSS 变量安全管理空会话下沉（零闪烁、卸载归零）。 */
function createHomeLayoutAnchor(doc) {
  let shiftedEl = null

  const resetShift = () => {
    if (shiftedEl && typeof shiftedEl.removeAttribute === 'function') shiftedEl.removeAttribute(HOME_SHIFT_ATTR)
    shiftedEl = null
    const html = doc && doc.documentElement
    if (html) {
      if (typeof html.removeAttribute === 'function') html.removeAttribute(HOME_ACTIVE_ATTR)
      rp(html, '--dss-home-shift')
    }
  }

  return {
    measure(shouldDockDashboard) {
      const empty = {
        hasComposer: false,
        isEmptyHome: false,
        centerX: 0,
        dashBottom: 0,
        dashMaxHeight: 280,
        companionsLeft: 0,
        companionsTop: 0,
      }
      const composer = qs(doc, '[data-composer-card]')
      if (!composer || typeof composer.getBoundingClientRect !== 'function') {
        resetShift()
        return empty
      }
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const vh = (win && win.innerHeight) || 820
      const r0 = composer.getBoundingClientRect()
      if (!r0 || r0.width < 120 || r0.height < 40) {
        resetShift()
        return empty
      }

      // 读取真实生效的垂直偏移（未生效时为 0），反推出宿主原始坐标，彻底杜绝震荡闪烁
      const actualTy = shiftedEl ? readComputedTranslateY(doc, shiftedEl) : 0
      const rawTop = r0.top - actualTy
      const rawBottom = r0.bottom - actualTy
      const rawSpaceBelow = vh - rawBottom
      const isEmptyHome = rawTop >= 200 && rawSpaceBelow >= 90

      const html = doc.documentElement
      if (isEmptyHome && shouldDockDashboard && html) {
        const desiredShift = Math.max(0, Math.min(175, Math.round(vh - 96 - rawBottom)))
        const block = findComposerBlock(doc, composer, r0)
        if (shiftedEl && shiftedEl !== block && typeof shiftedEl.removeAttribute === 'function') {
          shiftedEl.removeAttribute(HOME_SHIFT_ATTR)
        }
        if (block && desiredShift > 16) {
          if (typeof block.setAttribute === 'function') block.setAttribute(HOME_SHIFT_ATTR, '1')
          if (typeof html.setAttribute === 'function') html.setAttribute(HOME_ACTIVE_ATTR, '1')
          sp(html, '--dss-home-shift', desiredShift + 'px')
          shiftedEl = block
        } else {
          resetShift()
        }
      } else {
        resetShift()
      }

      // 始终按输入框当下真实的 DOM 像素位置定位卡片、光学双翼与小鲸鱼——物理上绝不遮挡输入框、绝不分家
      const actualRect = composer.getBoundingClientRect()
      const centerEl = qs(doc, '[data-dsh-center-col]')
      const cr = centerEl && typeof centerEl.getBoundingClientRect === 'function' ? centerEl.getBoundingClientRect() : null
      const sbEl = qs(doc, '[data-sidebar-scrollport]')
      const sb = sbEl && typeof sbEl.getBoundingClientRect === 'function' ? sbEl.getBoundingClientRect() : null
      const sbRight = sb && sb.width > 0 && sb.right < actualRect.left + 40 ? Math.round(sb.right) : 0
      const vw = (win && win.innerWidth) || 1280
      const leftEdge = cr ? Math.max(Math.round(cr.left), sbRight) : sbRight
      const centerRect = cr
        ? { x: leftEdge, y: Math.round(cr.top), w: Math.max(0, Math.round(cr.right) - leftEdge), h: Math.round(cr.height) }
        : sbRight > 0
          ? { x: sbRight, y: 0, w: Math.max(0, vw - sbRight), h: vh }
          : null
      const wingSpaceLeft = centerRect ? Math.round(actualRect.left - centerRect.x) : Math.round(actualRect.left)
      const wingSpaceRight = cr ? Math.round(cr.right - actualRect.right) : Math.round(vw - actualRect.right)
      let composerFocused = false
      try {
        const ae = doc.activeElement
        if (ae && typeof composer.contains === 'function' && composer.contains(ae)) composerFocused = true
      } catch (err) {
        /* ignore */
      }
      const clearanceAboveComposer = 88
      const dashMaxHeight = Math.max(150, Math.round(actualRect.top - clearanceAboveComposer - 72))
      return {
        hasComposer: true,
        isEmptyHome,
        centerX: Math.round(actualRect.left + actualRect.width / 2),
        dashBottom: Math.round(vh - actualRect.top + clearanceAboveComposer),
        dashMaxHeight,
        composerLeft: Math.round(actualRect.left),
        composerRight: Math.round(actualRect.right),
        composerWidth: Math.round(actualRect.width),
        composerTop: Math.round(actualRect.top),
        composerHeight: Math.round(actualRect.height),
        below: M_F(M_N(vh, cr ? cr.bottom : vh) - actualRect.bottom),
        wingSpaceLeft,
        wingSpaceRight,
        composerFocused,
        centerRect,
        companionsLeft: Math.round(actualRect.right - 102),
        companionsTop: Math.round(actualRect.top - 102),
      }
    },
    destroy: resetShift,
  }
}

function makeFactory() {
  return (requireFn) => {
    const module = { exports: {} }
    let activeTeardown = null
    let layerDispose = null
    let currentCtx = null

    function disposeLayer() {
      if (!layerDispose) return
      try {
        layerDispose()
      } catch (err) {
        warn('layer dispose failed', err)
      }
      layerDispose = null
    }

    function applyLayer(overrides) {
      const service = readService(currentCtx, 'theme')
      if (!service || typeof service.overrideTokens !== 'function') return false
      disposeLayer()
      try {
        const dispose = service.overrideTokens(LAYER_SOURCE, overrides)
        layerDispose = typeof dispose === 'function' ? dispose : null
        return true
      } catch (err) {
        warn('overrideTokens failed', err)
        return false
      }
    }

    function syncHostColorMode(themeService, mode) {
      if (!themeService || typeof themeService.setTheme !== 'function') return
      if (mode !== 'dark' && mode !== 'light' && mode !== 'system') return
      try {
        const snap = typeof themeService.getTheme === 'function' ? themeService.getTheme() : null
        const curPref = snap && snap.preference
        const curActive = snap && snap.active && snap.active.id
        if (mode === 'system' && curPref === 'system') return
        if (mode !== 'system' && curPref === mode && curActive === mode) return
        themeService.setTheme(mode)
      } catch (err) {
        /* 忽略宿主拒绝切换的情况 */
      }
    }

    function mountSlots(ctx, deps, ledger) {
      let react = null
      try {
        react = requireFn('react')
      } catch (err) {
        warn('react unavailable:', describeError(err))
        return false
      }
      if (!react || typeof react.createElement !== 'function' || typeof react.useState !== 'function') {
        return false
      }

      const slots = readService(ctx, 'slots')
      if (!slots || typeof slots.inject !== 'function' || typeof slots.register !== 'function') {
        return false
      }

      let ui = null
      try {
        ui = createUi({
          createElement: react.createElement,
          useState: react.useState,
          useEffect: react.useEffect,
          useRef: react.useRef,
          store: deps.store,
          media: deps.media,
          getDiagnostics: deps.getDiagnostics,
          getStats: deps.getStats,
          getComposerGeo: deps.getComposerGeo,
          getLang: deps.getLang,
          triggerWhale: deps.triggerWhale,
        })
      } catch (err) {
        warn('createUi failed:', describeError(err))
        return false
      }

      try {
        const d1 = slots.inject('shell.overlay', function* () {
          yield slots.register(
            { name: 'shell.overlay', id: PLUGIN_ID + '-studio', order: 1100 },
            ui.StudioOverlay
          )
        })
        if (typeof d1 === 'function') ledger.add(d1)

        const d2 = slots.inject('settings.section', function* () {
          yield slots.register(
            {
              name: 'settings.section',
              id: PLUGIN_ID + '-settings',
              order: 40,
              label: () => createTranslator(deps.getLang())('pluginTitle'),
              inject: () => ({}),
            },
            ui.SettingsSection
          )
        })
        if (typeof d2 === 'function') ledger.add(d2)
      } catch (err) {
        warn('slots registration failed:', describeError(err))
        return false
      }
      return true
    }

    function apply(ctx) {
      if (activeTeardown) {
        try {
          activeTeardown()
        } catch (err) {
          warn('previous teardown failed', err)
        }
      }

      const ledger = createLedger()
      const report = {
        id: PLUGIN_ID,
        version: VERSION,
        loadedAt: new Date().toISOString(),
        checks: [],
        services: {},
        registry: [],
        tokens: -1,
        locale: false,
        themeApi: [],
        themeTokens: -1,
        themeTokenNames: [],
        themeSnapshot: null,
        theme: DEFAULT_PREFS.theme,
        colorMode: DEFAULT_PREFS.colorMode,
        accent: DEFAULT_PREFS.accent,
        corners: DEFAULT_PREFS.corners,
        enabled: DEFAULT_PREFS.enabled,
        layer: false,
        layerTokens: 0,
        scheme: 'dark',
        ui: false,
        prefs: null,
        drift: null,
        conflict: null,
      }

      const teardown = () => {
        ledger.run()
        if (activeTeardown === teardown) activeTeardown = null
      }
      activeTeardown = teardown
      currentCtx = ctx

      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(() => teardown, PLUGIN_ID + ': teardown')
      }

      const doc = typeof document === 'undefined' ? null : document
      const win = typeof window !== 'undefined' ? window : null
      const storage = win && win.localStorage ? win.localStorage : null
      const configForms = readService(ctx, 'configForms')
      const themeService = readService(ctx, 'theme')
      const initialHostPref = (() => {
        try {
          const snap = themeService && typeof themeService.getTheme === 'function' ? themeService.getTheme() : null
          return (snap && snap.preference) || null
        } catch (err) {
          return null
        }
      })()

      const store = createStore(storage, configForms)
      const media = createMediaManager()
      const skinStyle = doc ? createManagedStyle(doc, STYLE_ID) : null
      const uiStyle = doc ? createManagedStyle(doc, UI_STYLE_ID) : null
      const fontManager = doc ? createFontManager(doc) : null
      const pointerGlow = doc ? createPointerGlowManager(doc) : null
      const homeAnchor = createHomeLayoutAnchor(doc)
      const root = doc && doc.documentElement

      let wallpaperDispose = null
      let sceneKey
      const wallpaperHooks = { triggerWhale: null }
      const triggerWhale = () => {
        if (isFn(wallpaperHooks.triggerWhale)) {
          wallpaperHooks.triggerWhale()
          return true
        }
        return false
      }
      let scheme = doc ? readScheme(doc) : 'dark'
      let reducedMotion = false
      try {
        reducedMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
      } catch (err) {
        reducedMotion = false
      }

      ledger.add(() => {
        if (initialHostPref && themeService && typeof themeService.setTheme === 'function') {
          try {
            themeService.setTheme(initialHostPref)
          } catch (err) {
            /* ignore */
          }
        }
      })
      ledger.add(() => disposeLayer())
      ledger.add(() => {
        if (wallpaperDispose) {
          wallpaperDispose()
          wallpaperDispose = null
        }
      })
      ledger.add(() => media.destroy())
      ledger.add(() => {
        if (fontManager) fontManager.destroy()
      })
      ledger.add(() => {
        if (pointerGlow) pointerGlow.destroy()
      })
      ledger.add(() => homeAnchor.destroy())
      ledger.add(() => {
        if (skinStyle) skinStyle.destroy()
        if (uiStyle) uiStyle.destroy()
      })
      ledger.add(() => {
        if (doc) clearRightOffset(doc)
      })
      const clearRootAttrs = () => {
        if (root && typeof root.removeAttribute === 'function') {
          ;[ROOT_ATTR, SCHEME_ATTR, CORNERS_ATTR, MOTION_ATTR, WALLPAPER_ACTIVE_ATTR, CAUSTIC_ATTR, POINTER_GLOW_ATTR].forEach((a) => root.removeAttribute(a))
        }
      }
      ledger.add(clearRootAttrs)

      const render = () => {
        const prefs = store.get()
        const theme = findTheme(prefs.theme) || THEMES[0]

        if (prefs.enabled) {
          syncHostColorMode(themeService, prefs.colorMode)
        } else if (initialHostPref) {
          syncHostColorMode(themeService, initialHostPref)
        }

        const effectiveScheme =
          prefs.enabled && (prefs.colorMode === 'dark' || prefs.colorMode === 'light') ? prefs.colorMode : scheme
        const wpActive = prefs.enabled && prefs.wallpaper !== 'none'
        const overrides = buildOverrides(theme, {
          accent: prefs.accent,
          wallpaperActive: wpActive,
          scrim: prefs.wallpaperScrim,
        })

        report.enabled = prefs.enabled
        report.theme = theme.id
        report.colorMode = prefs.colorMode
        report.accent = prefs.accent
        report.corners = prefs.corners
        report.scheme = effectiveScheme
        report.prefs = Object.assign({}, prefs)
        report.layerTokens = Object.keys(overrides).length

        if (uiStyle) {
          uiStyle.set(buildUiCss({ theme, scheme: effectiveScheme, prefs, reducedMotion }))
        }

        if (!prefs.enabled) {
          disposeLayer()
          report.layer = false
          if (skinStyle) skinStyle.set('')
          if (wallpaperDispose) {
            wallpaperDispose()
            wallpaperDispose = null
          }
          if (fontManager) fontManager.setEnabled(false)
          if (pointerGlow) pointerGlow.setEnabled(false)
          homeAnchor.destroy()
          clearRootAttrs()
          return
        }

        if (root && typeof root.setAttribute === 'function') {
          const sa = (k, v) => {
            if (v) root.setAttribute(k, v)
            else if (typeof root.removeAttribute === 'function') root.removeAttribute(k)
          }
          sa(ROOT_ATTR, VERSION)
          sa(SCHEME_ATTR, effectiveScheme)
          sa(CORNERS_ATTR, prefs.corners)
          sa(MOTION_ATTR, reducedMotion ? 'off' : prefs.motion)
          sa(WALLPAPER_ACTIVE_ATTR, wpActive ? prefs.wallpaper : null)
          sa(CAUSTIC_ATTR, prefs.causticEdge ? 'on' : null)
          sa(POINTER_GLOW_ATTR, prefs.surface && prefs.pointerGlow && !reducedMotion ? 'on' : null)
        }

        report.layer = applyLayer(overrides)

        if (skinStyle) {
          skinStyle.set(buildSkinCss({ theme, scheme: effectiveScheme, prefs, reducedMotion }))
        }

        const animated = !reducedMotion && prefs.motion === 'full'
        const key = [prefs.wallpaper, prefs.theme, prefs.accent, effectiveScheme, animated, prefs.whaleBreach].join('/')
        if (!wpActive || prefs.wallpaper === 'custom' || !wallpaperDispose || sceneKey !== key) {
          if (wallpaperDispose) wallpaperDispose()
          wallpaperDispose = null
          sceneKey = key
          if (doc && wpActive) {
            const seed = resolveSeed(theme, effectiveScheme, prefs.accent)
            wallpaperDispose = mountWallpaper(doc, prefs.wallpaper, media.getInfo(), seed, effectiveScheme === 'dark', animated, prefs.whaleBreach, wallpaperHooks)
          }
        }

        if (fontManager) fontManager.setEnabled(Boolean(prefs.font))
        if (pointerGlow) pointerGlow.setEnabled(Boolean(prefs.surface && prefs.pointerGlow && !reducedMotion))
        if (doc) syncRightOffset(doc)
      }

      const rerender = () => {
        try {
          render()
        } catch (err) {
          warn('render failed', err)
        }
      }

      ledger.add(store.subscribe(rerender))
      ledger.add(media.subscribe(rerender))
      if (doc) {
        ledger.add(
          watchScheme(doc, (next) => {
            scheme = next
            rerender()
          })
        )
        ledger.add(watchRightOffset(doc, () => syncRightOffset(doc)))
      }

      if (win) {
        const onKeyDown = (event) => {
          if (!event || !event.altKey || !event.shiftKey) return
          if (String(event.key || '').toLowerCase() !== 's') return
          if (typeof event.preventDefault === 'function') event.preventDefault()
          const cur = store.get()
          store.set({ dockVisible: true, dockOpen: !cur.dockOpen })
        }
        onEv(win, 'keydown', onKeyDown)
        ledger.add(() => onEv(win, 'keydown', onKeyDown, 1))
      }

      media.load().then(() => {
        if (store.get().wallpaper === 'custom') rerender()
      })

      rerender()

      const probeOverrides = buildOverrides(THEMES[0], { accent: 'auto', wallpaperActive: false, scrim: 0.82 })
      runHostProbe(ctx, requireFn, doc, Object.keys(probeOverrides), report)

      report.ui = mountSlots(
        ctx,
        {
          store,
          media,
          getDiagnostics: () => ({ drift: report.drift, conflict: report.conflict }),
          getStats: () => collectWorkspaceStats(ctx, doc),
          getComposerGeo: () => {
            const p = store.get()
            return homeAnchor.measure(Boolean(p.enabled && p.dashboard && !p.dashboardCollapsed))
          },
          getLang: () => detectLocale(ctx, doc),
          triggerWhale,
        },
        ledger
      )
      addCheck(report, 'ui.slots', report.ui, report.ui ? 'studio + settings registered' : 'ui unavailable')

      if (win) {
        win[PROBE_KEY] = report
        ledger.add(() => {
          if (win[PROBE_KEY] === report) delete win[PROBE_KEY]
        })

        win[API_KEY] = {
          id: PLUGIN_ID,
          version: VERSION,
          themes: THEMES.map((item) => ({ id: item.id, tone: item.tone, label: item.label })),
          accents: ACCENTS.map((item) => ({ id: item.id, label: item.label, swatch: item.swatch })),
          corners: VALID_CORNERS.slice(),
          prefs: () => store.get(),
          setPrefs: store.set,
          reset: store.reset,
          restoreOfficial: () => store.set({ enabled: false }),
          enable: () => store.set({ enabled: true }),
          getTheme: () => store.get().theme,
          setTheme: (id) => {
            const t = findTheme(id)
            if (!t) return false
            store.set({ theme: id, colorMode: t.tone, enabled: true })
            return true
          },
          exportPreset: () => store.exportJson(),
          importPreset: (raw) => store.importJson(raw),
          stats: () => collectWorkspaceStats(ctx, doc),
          contrastRatio,
          resolveSeed,
          rerender,
          triggerWhale,
          oceanStats: () => wallpaperHooks.stats || null,
          report: () => win[PROBE_KEY],
        }
        ledger.add(() => {
          delete win[API_KEY]
        })
      }

      return report
    }

    module.exports = { name: PLUGIN_ID, inject: SERVICE_INJECT, apply }
    return module.exports
  }
}

window.__ModuleLoader__.load({
  id: 'dsh-sapphire-skin',
  factory: makeFactory(),
})
