;(() => {
'use strict'

/**
 * dsh-skin 浏览器半（手写 bundle，v1 不引入打包器）。
 *
 * 形态约束（由 scripts/verify-bundle.mjs 守住）：
 * - 最外层是 IIFE，末尾用 window.__ModuleLoader__.load({ id, factory }) 注册
 * - 工厂签名是 (require) => module，宿主模块通过 require 获取
 * - 不得出现 import / export 语句与 node: 内置模块
 * - 所有副作用必须能在停用时完全还原
 *
 * 两个 inject 千万不要混淆（阶段 1 真机踩到的坑）：
 * - package.json 的 `dsh.client.inject` 写的是**包名**，宿主用它把依赖行提前加载进模块图；
 * - 这里 `module.exports.inject` 写的是**客户端 ctx 的服务名**，客户端 Loader 会等这些服务
 *   全部就绪才激活本插件。写错成包名会让 fiber 永远 pending，apply 永不执行。
 *
 * ctx.effect 的真实契约（阶段 1 真机踩到的第二个坑）：
 * - `ctx.effect(fn, label)` 会**立刻执行** fn，并把 fn 的**返回值**登记为 disposer；
 * - fn 返回非函数（undefined / 字符串等）时宿主抛 `TypeError('Invalid effect')`；
 * - 所以「清理函数」必须写成 `ctx.effect(() => teardown, label)`，不能把 teardown 直接当回调传进去。
 *   传错的后果是：apply 刚挂出的标记在同一毫秒被自己的 teardown 撤掉，界面上什么都看不到。
 *
 * 阶段 1 的内容是「宿主契约探针」；阶段 2 起叠加**主题引擎**：
 * - 4 套自研蓝宝石主题，每套都提供 light / dark 两组种子色；
 * - 种子色经 deriveTokens() 派生为约 90 个 `--dsw-alias-*` / `--dsw-specific-*` 令牌；
 * - 通过 `ctx.theme.overrideTokens('dsh-skin', { 令牌: { light, dark } })` 叠在宿主当前主题之上，
 *   不改用户的亮 / 暗 / 系统偏好，宿主切换外观时皮肤自动跟随；
 * - 停用时整层撤销，界面回到官方外观。
 *
 * 主题层为什么不用 register() + setTheme()：
 * - 真实宿主里 `setTheme(id)` 只把**内置**偏好（light / dark / system）写进设置作用域，
 *   第三方主题 id 属于进程内扩展，写不进内置 schema，重启后会被宿主偏好覆盖；
 * - overrideTokens 是纯叠加层，随时可撤销，也不会和用户的偏好打架。
 */

const PROBE_ATTR = 'data-dsh-skin-probe'
const MARKER_ATTR = 'data-dsh-skin-probe-marker'
const PROBE_KEY = '__dshSkinProbe'
const API_KEY = '__dshSkin'
const VERSION = '0.1.0'
const TOKEN_NAME_LIMIT = 400
const STORAGE_KEY = 'dsh-skin:theme'
const DEFAULT_THEME_ID = 'sapphire-deep'
const LAYER_SOURCE = 'dsh-skin'
const PROBE_LAYER_SOURCE = 'dsh-skin:probe'

/**
 * 客户端服务依赖：写服务名，Loader 会等它们就绪再激活本插件。
 * 真机实测（dsh 0.2.2-rc.5）：主题服务在启动后约 1 秒才注册，
 * 不声明依赖会让插件抢先激活、拿不到 ctx.theme。
 */
const SERVICE_INJECT = ['theme']

/** 只用于探针报告：真实宿主里可能存在的服务名。 */
const SERVICE_CANDIDATES = [
  'theme',
  'slots',
  'configForms',
  'locale',
  'settings',
  'modules',
  'connection',
  'remote',
]

/* ------------------------------------------------------------------ *
 * 主题定义：4 套自研蓝宝石主题
 *
 * 每套主题给出 light / dark 两组种子色，派生函数把它们展开成完整令牌表。
 * 种子色刻意只保留「表面 / 文字 / 强调」三类，其余全部由派生规则算出，
 * 这样 4 套主题的观感一致，改一处即可全局跟随。
 *
 * accentFill 与 accentText 分开的原因：
 * - accentFill 用在实心按钮上，必须和 onAccent（白字）有 ≥ 4.5:1 的对比度；
 * - accentText 用在链接、焦点环、业务态上，必须和画布底色有足够对比度。
 * 两者共用一个蓝会让暗色主题的按钮文字发灰。
 * ------------------------------------------------------------------ */
const THEMES = [
  {
    id: 'sapphire-deep',
    label: { zh: '深海蓝宝', en: 'Sapphire Deep' },
    dark: {
      mode: 'dark',
      canvas: '#060E1F',
      surface1: '#0A1630',
      surface2: '#0F1F40',
      surface3: '#16294F',
      overlay: '#1B315C',
      sidebar: '#040A18',
      bubble: '#0D1B38',
      input: '#0B1830',
      text1: '#E9F1FF',
      text2: '#A8BDE6',
      text3: '#7A92BF',
      accentFill: '#2456D6',
      accentHover: '#2A5FE0',
      accentText: '#6BA0FF',
      codeBg: '#081226',
      tooltipBg: '#050C1C',
      toastBg: '#0F1F40',
      toastLabel: '#E9F1FF',
      onAccent: '#FFFFFF',
    },
    light: {
      mode: 'light',
      canvas: '#F3F7FD',
      surface1: '#FFFFFF',
      surface2: '#EDF3FC',
      surface3: '#E2EBF9',
      overlay: '#FFFFFF',
      sidebar: '#E7EFFA',
      bubble: '#E8F0FD',
      input: '#FFFFFF',
      text1: '#0A1730',
      text2: '#354A70',
      text3: '#63789E',
      accentFill: '#1F55E0',
      accentHover: '#1745BE',
      accentText: '#1F55E0',
      codeBg: '#F1F5FC',
      tooltipBg: '#0A1730',
      toastBg: '#0A1730',
      toastLabel: '#F3F7FD',
      onAccent: '#FFFFFF',
    },
  },
  {
    id: 'cobalt-midnight',
    label: { zh: '午夜钴蓝', en: 'Cobalt Midnight' },
    dark: {
      mode: 'dark',
      canvas: '#04070F',
      surface1: '#070C18',
      surface2: '#0B1222',
      surface3: '#101A30',
      overlay: '#141F38',
      sidebar: '#03060D',
      bubble: '#0A1120',
      input: '#080E1B',
      text1: '#E4EBF7',
      text2: '#9BAECA',
      text3: '#6F84A6',
      accentFill: '#1F47B8',
      accentHover: '#2456D6',
      accentText: '#5E8CF0',
      codeBg: '#060A14',
      tooltipBg: '#03060D',
      toastBg: '#0B1222',
      toastLabel: '#E4EBF7',
      onAccent: '#FFFFFF',
    },
    light: {
      mode: 'light',
      canvas: '#F4F6FA',
      surface1: '#FFFFFF',
      surface2: '#EEF1F7',
      surface3: '#E4E9F2',
      overlay: '#FFFFFF',
      sidebar: '#E9EDF5',
      bubble: '#E9EEF8',
      input: '#FFFFFF',
      text1: '#0B1320',
      text2: '#3A4760',
      text3: '#66758F',
      accentFill: '#2450C0',
      accentHover: '#1C3FA0',
      accentText: '#2450C0',
      codeBg: '#F2F4F9',
      tooltipBg: '#0B1320',
      toastBg: '#0B1320',
      toastLabel: '#F4F6FA',
      onAccent: '#FFFFFF',
    },
  },
  {
    id: 'dawn-facet',
    label: { zh: '晨曦刻面', en: 'Dawn Facet' },
    light: {
      mode: 'light',
      canvas: '#F6F9FE',
      surface1: '#FFFFFF',
      surface2: '#F0F5FD',
      surface3: '#E6EEFB',
      overlay: '#FFFFFF',
      sidebar: '#EAF1FB',
      bubble: '#EBF3FE',
      input: '#FFFFFF',
      text1: '#0B1A33',
      text2: '#3A4F73',
      text3: '#6880A6',
      accentFill: '#2563EB',
      accentHover: '#1D4ED8',
      accentText: '#2563EB',
      codeBg: '#F3F7FE',
      tooltipBg: '#0B1A33',
      toastBg: '#0B1A33',
      toastLabel: '#F6F9FE',
      onAccent: '#FFFFFF',
    },
    dark: {
      mode: 'dark',
      canvas: '#070F1E',
      surface1: '#0C1830',
      surface2: '#112140',
      surface3: '#172B52',
      overlay: '#1D3360',
      sidebar: '#050B19',
      bubble: '#0E1C39',
      input: '#0C1930',
      text1: '#EAF2FF',
      text2: '#A9C0E8',
      text3: '#7B93C0',
      accentFill: '#2456D6',
      accentHover: '#2A5FE0',
      accentText: '#7AA8FF',
      codeBg: '#091326',
      tooltipBg: '#050B19',
      toastBg: '#112140',
      toastLabel: '#EAF2FF',
      onAccent: '#FFFFFF',
    },
  },
  {
    id: 'glacier-mist',
    label: { zh: '冰川雾蓝', en: 'Glacier Mist' },
    light: {
      mode: 'light',
      canvas: '#F2F7FA',
      surface1: '#FFFFFF',
      surface2: '#EAF2F7',
      surface3: '#DFEAF2',
      overlay: '#FFFFFF',
      sidebar: '#E2EDF4',
      bubble: '#E6F1F8',
      input: '#FFFFFF',
      text1: '#0D1C28',
      text2: '#3D5468',
      text3: '#6B8396',
      accentFill: '#1B6E9E',
      accentHover: '#155A82',
      accentText: '#1B6E9E',
      codeBg: '#EFF5F9',
      tooltipBg: '#0D1C28',
      toastBg: '#0D1C28',
      toastLabel: '#F2F7FA',
      onAccent: '#FFFFFF',
    },
    dark: {
      mode: 'dark',
      canvas: '#050C12',
      surface1: '#08141C',
      surface2: '#0C1C26',
      surface3: '#112733',
      overlay: '#153040',
      sidebar: '#04090E',
      bubble: '#0A1820',
      input: '#08131B',
      text1: '#E5EFF5',
      text2: '#9DB6C6',
      text3: '#6F8A9B',
      accentFill: '#1F6E9C',
      accentHover: '#2780B4',
      accentText: '#5FB2DE',
      codeBg: '#060E15',
      tooltipBg: '#04090E',
      toastBg: '#0C1C26',
      toastLabel: '#E5EFF5',
      onAccent: '#FFFFFF',
    },
  },
]

function findTheme(id) {
  for (const theme of THEMES) {
    if (theme.id === id) return theme
  }
  return null
}

/** 把一个颜色按百分比混进另一个颜色（CSS color-mix，宿主自身也在用）。 */
function mix(color, percent, base) {
  return 'color-mix(in srgb, ' + color + ' ' + percent + '%, ' + base + ')'
}

/** 把一个颜色按百分比混进透明，得到半透明层。 */
function alpha(color, percent) {
  return 'color-mix(in srgb, ' + color + ' ' + percent + '%, transparent)'
}

/**
 * 种子色 → 完整令牌表（单套配色）。
 *
 * 覆盖分组：背景 / 遮罩 / 描边 / 品牌 / 按钮 / 交互 / 文字 / Markdown 与代码 /
 * 业务态 / 滚动条 / 开关 / 提示与吐司 / 轮次触发 / 设置卡片 / 引导 / 专用表面。
 * 语义色（error / success / warn）与 diff 配色保持宿主默认，避免改坏语义。
 */
function deriveTokens(seed) {
  const dark = seed.mode === 'dark'
  const text1 = seed.text1
  const t = {}

  // —— 背景层 ——
  t['--dsw-alias-bg-base'] = seed.canvas
  t['--dsw-alias-bg-layer-1'] = seed.surface1
  t['--dsw-alias-bg-layer-2'] = seed.surface2
  t['--dsw-alias-bg-layer-3'] = seed.surface3
  t['--dsw-alias-bg-overlay'] = seed.overlay
  t['--dsw-alias-bg-module-platform'] = seed.surface2
  t['--dsw-alias-bg-multi-select'] = seed.surface2
  t['--dsw-alias-bg-document-preview'] = seed.surface2
  t['--dsw-alias-bg-skeleton'] = alpha(text1, 5)
  t['--dsw-alias-bg-document-selection'] = alpha(seed.accentFill, 35)

  // —— 遮罩（保持「变暗」的语义，强度跟随明暗）——
  t['--dsw-alias-bg-mask-1'] = alpha('#000000', dark ? 50 : 24)
  t['--dsw-alias-bg-mask-2'] = alpha('#000000', dark ? 20 : 12)
  t['--dsw-alias-bg-mask-3'] = alpha('#000000', 48)
  t['--dsw-alias-bg-mask-photo'] = alpha('#000000', 88)
  t['--dsw-alias-bg-mask-drop'] = dark ? alpha(seed.canvas, 70) : alpha('#ffffff', 70)

  // —— 描边：统一用文字色按透明度派生，保证任何底色上都有发丝感 ——
  t['--dsw-alias-border-l1'] = alpha(text1, 6)
  t['--dsw-alias-border-l2'] = alpha(text1, 10)
  t['--dsw-alias-border-l2-darkmode-thin'] = alpha(text1, 6)
  t['--dsw-alias-border-l3'] = alpha(text1, 14)
  t['--dsw-alias-border-l4'] = alpha(text1, 18)
  t['--dsw-alias-border-inverted'] = alpha(text1, 6)
  t['--dsw-alias-border-inverted2'] = alpha(text1, 8)

  // —— 品牌 ——
  t['--dsw-alias-brand-primary'] = seed.accentFill
  t['--dsw-alias-brand-primary-invert'] = seed.canvas
  t['--dsw-alias-brand-text'] = text1
  t['--dsw-alias-brand-primary-new-colorprimary-new-color'] = seed.accentFill

  // —— 按钮 ——
  t['--dsw-alias-button-primary-fill'] = seed.accentFill
  t['--dsw-alias-button-primary-hover'] = seed.accentHover
  t['--dsw-alias-button-primary-dimmed'] = mix(seed.accentFill, 18, seed.surface1)
  t['--dsw-alias-button-info-fill'] = seed.accentFill
  t['--dsw-alias-button-info-hover'] = seed.accentHover
  t['--dsw-alias-button-contrast-fill'] = mix(text1, 85, seed.canvas)
  t['--dsw-alias-button-elevated-fill'] = seed.surface1
  t['--dsw-alias-button-floating-fill'] = seed.surface2
  t['--dsw-alias-button-floating-hover'] = seed.surface3
  t['--dsw-alias-button-ghost-active-border'] = seed.text3
  t['--dsw-alias-button-ghost-active-fill'] = seed.surface2
  t['--dsw-alias-button-ghost-active-hover'] = seed.surface3
  t['--dsw-alias-button-tool-bar-fill'] = alpha(text1, 32)
  t['--dsw-alias-button-tool-bar-fill-invisible'] = alpha(text1, 20)
  t['--dsw-alias-button-tool-bar-hover'] = alpha(text1, 44)

  // —— 交互态 ——
  t['--dsw-alias-interactive-bg-hover'] = alpha(text1, 6)
  t['--dsw-alias-interactive-bg-active'] = alpha(text1, 10)
  t['--dsw-alias-interactive-bg-hover-accent'] = alpha(seed.accentFill, 16)
  t['--dsw-alias-interactive-bg-hover-solid'] = seed.surface3
  t['--dsw-alias-interactive-bg-hover-danger'] = alpha('#ec1313', dark ? 15 : 5)

  // —— 文字 ——
  t['--dsw-alias-label-primary'] = text1
  t['--dsw-alias-label-secondary'] = seed.text2
  t['--dsw-alias-label-tertiary'] = seed.text3
  t['--dsw-alias-label-caption'] = mix(seed.text3, 82, seed.canvas)
  t['--dsw-alias-label-dimmed'] = mix(seed.text2, 30, seed.canvas)
  t['--dsw-alias-label-primary-bluish'] = mix(seed.accentText, 70, text1)
  t['--dsw-alias-label-primary-dimmed'] = text1
  t['--dsw-alias-label-primary-foreground'] = seed.onAccent
  t['--dsw-alias-label-primary-inverted'] = seed.canvas
  t['--dsw-alias-label-document-preview'] = seed.text2
  t['--dsw-alias-label-shimmer'] = alpha(dark ? '#ffffff' : '#000000', dark ? 45 : 30)
  t['--dsw-alias-label-deep-diving'] = seed.accentText
  t['--dsw-alias-label-deep-diving-shimmer'] = mix(seed.accentText, 55, text1)
  t['--dsw-alias-menu-icon'] = seed.text2
  t['--dsw-alias-link'] = seed.accentText

  // —— Markdown 与代码 ——
  t['--dsw-alias-markdown-code-block'] = seed.codeBg
  t['--dsw-alias-markdown-code-block-banner'] = seed.surface2
  t['--dsw-alias-markdown-inline-code'] = mix(seed.accentFill, 12, seed.surface1)
  t['--dsw-alias-markdown-citation'] = seed.surface2
  t['--dsw-alias-markdown-placeholder'] = seed.surface2
  t['--dsw-alias-markdown-tag'] = seed.surface3
  t['--dsw-alias-markdown-code-segment-selected'] = seed.surface3
  t['--dsw-alias-markdown-code-segment-unselected'] = seed.codeBg

  // —— 业务态（焦点环、链接高亮都走这里）——
  t['--dsw-alias-state-business-primary'] = seed.accentText
  t['--dsw-alias-state-business-tertiary'] = mix(seed.accentFill, 20, seed.canvas)

  // —— 滚动条 ——
  t['--dsw-alias-scrollbar-bg-l1'] = alpha(text1, 18)
  t['--dsw-alias-scrollbar-bg-l2'] = alpha(text1, 24)
  t['--dsw-alias-scrollbar-hover-l1'] = alpha(text1, 30)
  t['--dsw-alias-scrollbar-hover-l2'] = alpha(text1, 36)

  // —— 开关 / 提示 / 吐司 / 轮次触发 ——
  t['--dsw-alias-switch-thumb'] = dark ? mix(text1, 55, seed.canvas) : '#ffffff'
  t['--dsw-alias-toast-bg'] = seed.toastBg
  t['--dsw-alias-toast-label'] = seed.toastLabel
  t['--dsw-alias-tooltip-bg'] = seed.tooltipBg
  t['--dsw-alias-tooltip-key-bg'] = mix(seed.tooltipBg, 82, '#ffffff')
  t['--dsw-alias-turn-trigger-bg'] = seed.codeBg
  t['--dsw-alias-turn-trigger-bg-hover'] = alpha(text1, 8)

  // —— 设置卡片 / 引导 ——
  t['--dsw-alias-settings-card-fill'] = seed.surface1
  t['--dsw-alias-settings-card-stroke'] = alpha(text1, 8)
  t['--dsw-alias-onboarding-accent'] = seed.accentText
  t['--dsw-alias-onboarding-card-fill'] = seed.surface1
  t['--dsw-alias-onboarding-checkbox-border'] = alpha(text1, 14)
  t['--dsw-alias-onboarding-secondary-fill'] = seed.surface2

  // —— 专用表面 ——
  t['--dsw-specific-bubble'] = seed.bubble
  t['--dsw-specific-bubble-highlight'] = mix(seed.accentFill, 18, seed.bubble)
  t['--dsw-specific-input-major'] = seed.input
  t['--dsw-specific-login-input'] = seed.surface2
  t['--dsw-specific-selector'] = seed.surface2
  t['--dsw-specific-tip'] = seed.surface2
  t['--dsw-specific-sidebar-fill'] = seed.sidebar
  t['--dsw-specific-sidebar-nav-item-active'] = mix(seed.accentFill, 14, seed.sidebar)
  t['--dsw-specific-sidebar-nav-item-active-accent'] = mix(seed.accentFill, 26, seed.sidebar)
  t['--dsw-specific-sidebar-nav-item-hover'] = alpha(text1, 6)
  // 菜单保持半透明，毛玻璃由宿主自己的 backdrop-filter 提供
  t['--dsw-menu-surface-fill'] = alpha(seed.surface2, 78)
  t['--dsw-specific-menu'] = alpha(seed.surface2, 78)
  t['--dsw-alias-menu-group-header-fill'] = alpha(seed.surface3, 92)

  return t
}

/** 把一套主题展开成宿主需要的 `{ 令牌: { light, dark } }` 覆盖层。 */
function buildOverrides(theme) {
  const light = deriveTokens(theme.light)
  const dark = deriveTokens(theme.dark)
  const overrides = {}
  for (const name of Object.keys(light)) {
    overrides[name] = { light: light[name], dark: dark[name] }
  }
  return overrides
}

function makeFactory() {
  return (require) => {
    const module = { exports: {} }

    /** 上一次 apply 的清理函数；重复加载时先还原，保证不叠加。 */
    let activeTeardown = null
    /** 当前主题覆盖层的撤销函数（切换主题时先撤销旧的）。 */
    let layerDispose = null
    /** 当前使用的 ctx，供 setTheme 重新叠层。 */
    let currentCtx = null
    /** 当前主题 id。 */
    let currentThemeId = DEFAULT_THEME_ID
    /** 右下角标记元素，切换主题时更新文案。 */
    let markerEl = null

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
            } catch (error) {
              console.warn('[dsh-skin] cleanup failed', error)
            }
          }
        },
      }
    }

    function describe(error) {
      return error instanceof Error ? error.message : String(error)
    }

    function check(report, name, ok, detail) {
      report.checks.push({ name, ok: Boolean(ok), detail: detail === undefined ? '' : String(detail) })
    }

    /** 读服务：优先用 cordis 的 ctx.get，再退回属性访问；任何异常都当作"不存在"。 */
    function readService(ctx, name) {
      if (!ctx) return undefined
      try {
        if (typeof ctx.get === 'function') {
          const value = ctx.get(name)
          if (value !== undefined) return value
        }
      } catch (error) {
        /* 服务未注册时 ctx.get 可能抛错，按不存在处理 */
      }
      try {
        return ctx[name]
      } catch (error) {
        return undefined
      }
    }

    /** 列出 cordis 注册表里当前已知的全部服务名（只读，用于核对真实命名）。 */
    function listRegistry(ctx) {
      try {
        const store = ctx && ctx.reflect && ctx.reflect.store
        if (!store) return []
        return Reflect.ownKeys(store)
          .map((key) => String(key))
          .sort()
      } catch (error) {
        return []
      }
    }

    /** 记录主题服务的 API 形态、当前快照与令牌目录（阶段 2 直接依赖这些事实）。 */
    function describeTheme(theme, report) {
      const names = new Set()
      try {
        const proto = Object.getPrototypeOf(theme)
        // 真实宿主是 class（方法在原型上）；跳过 Object.prototype，避免把通用方法当成主题 API
        if (proto && proto !== Object.prototype) {
          for (const name of Object.getOwnPropertyNames(proto)) names.add(name)
        }
      } catch (error) {
        /* 读不到原型就只记录实例上的方法 */
      }
      try {
        for (const name of Object.keys(theme)) {
          if (typeof theme[name] === 'function') names.add(name)
        }
      } catch (error) {
        /* 忽略 */
      }
      report.themeApi = [...names].filter((name) => name !== 'constructor').sort()

      try {
        const snapshot = typeof theme.getTheme === 'function' ? theme.getTheme() : null
        if (snapshot) {
          report.themeSnapshot = {
            preference: snapshot.preference,
            fontSize: snapshot.fontSize,
            activeId: snapshot.active && snapshot.active.id,
            activeColorScheme: snapshot.active && snapshot.active.colorScheme,
            themeIds: Array.isArray(snapshot.themes) ? snapshot.themes.map((item) => item && item.id) : [],
            revision: snapshot.revision,
          }
        }
      } catch (error) {
        report.themeSnapshot = { error: describe(error) }
      }

      try {
        const tokens = typeof theme.exportInspectTokens === 'function' ? theme.exportInspectTokens() : null
        if (Array.isArray(tokens)) {
          report.themeTokens = tokens.length
          report.themeTokenNames = tokens.slice(0, TOKEN_NAME_LIMIT).map((token) => token && token.name)
        }
      } catch (error) {
        report.themeTokens = -1
      }
    }

    function probeTheme(ctx, report) {
      const theme = readService(ctx, 'theme')
      check(report, 'theme.service', Boolean(theme), theme ? 'ctx.theme present' : 'ctx.theme missing')
      if (!theme) return

      try {
        const snapshot = typeof theme.getTheme === 'function' ? theme.getTheme() : undefined
        check(report, 'theme.getTheme', Boolean(snapshot), snapshot ? 'snapshot ok' : 'no snapshot')
      } catch (error) {
        check(report, 'theme.getTheme', false, describe(error))
      }

      try {
        const tokens = typeof theme.exportInspectTokens === 'function' ? theme.exportInspectTokens() : undefined
        const count = Array.isArray(tokens) ? tokens.length : -1
        report.tokens = count
        check(report, 'theme.exportInspectTokens', count >= 0, 'tokens=' + count)
      } catch (error) {
        check(report, 'theme.exportInspectTokens', false, describe(error))
      }

      // 传空覆盖层：只验证 API 形态与 disposer，不产生任何外观改动
      try {
        const dispose =
          typeof theme.overrideTokens === 'function' ? theme.overrideTokens(PROBE_LAYER_SOURCE, {}) : undefined
        const ok = typeof dispose === 'function'
        if (ok) dispose()
        check(report, 'theme.overrideTokens', ok, ok ? 'empty layer applied and disposed' : 'no disposer returned')
      } catch (error) {
        check(report, 'theme.overrideTokens', false, describe(error))
      }

      check(report, 'theme.register', typeof theme.register === 'function', 'typeof register')
      check(report, 'theme.setTheme', typeof theme.setTheme === 'function', 'typeof setTheme')

      describeTheme(theme, report)
    }

    function probeServices(ctx, report) {
      const slots = readService(ctx, 'slots')
      check(report, 'slots.register', Boolean(slots) && typeof slots.register === 'function', 'ctx.slots.register')
      check(report, 'settings.configForms', Boolean(readService(ctx, 'configForms')), 'ctx.configForms')

      for (const name of SERVICE_CANDIDATES) {
        report.services[name] = Boolean(readService(ctx, name))
      }
      // locale 的上下文属性名尚未在真机确认，这里只做信息性记录，不作为失败项
      report.locale = Boolean(readService(ctx, 'locale') || readService(ctx, 'i18n'))
      report.registry = listRegistry(ctx)
    }

    function probeModules(require, report) {
      const ids = ['react', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives']
      for (const id of ids) {
        try {
          const mod = require(id)
          check(report, 'require:' + id, Boolean(mod), 'resolved')
        } catch (error) {
          check(report, 'require:' + id, false, describe(error))
        }
      }
    }

    /* ---------------- 主题引擎 ---------------- */

    function readStoredThemeId() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (raw && findTheme(raw)) return raw
      } catch (error) {
        /* 无 localStorage（隐私模式 / 非浏览器宿主）时退回默认主题 */
      }
      return DEFAULT_THEME_ID
    }

    function writeStoredThemeId(id) {
      try {
        window.localStorage.setItem(STORAGE_KEY, id)
      } catch (error) {
        /* 写不进去不影响本次会话生效 */
      }
    }

    function markerText(theme) {
      return 'dsh-skin · ' + theme.label.zh
    }

    /** 叠一层主题覆盖；旧的层先撤销，保证同一 source 只有一层。 */
    function applyLayer(ctx, theme) {
      const service = readService(ctx, 'theme')
      if (!service || typeof service.overrideTokens !== 'function') return false

      if (layerDispose) {
        try {
          layerDispose()
        } catch (error) {
          console.warn('[dsh-skin] previous layer dispose failed', error)
        }
        layerDispose = null
      }

      const overrides = buildOverrides(theme)
      let dispose
      try {
        dispose = service.overrideTokens(LAYER_SOURCE, overrides)
      } catch (error) {
        console.warn('[dsh-skin] overrideTokens failed', error)
        return false
      }
      layerDispose = typeof dispose === 'function' ? dispose : null
      return true
    }

    function setTheme(id) {
      const theme = findTheme(id)
      if (!theme) return false
      currentThemeId = theme.id
      writeStoredThemeId(theme.id)
      if (currentCtx) applyLayer(currentCtx, theme)
      if (markerEl) markerEl.textContent = markerText(theme)
      return true
    }

    function cycleTheme() {
      const index = THEMES.findIndex((theme) => theme.id === currentThemeId)
      const next = THEMES[(index + 1) % THEMES.length]
      return setTheme(next.id)
    }

    function mountMarker(ledger, theme) {
      const doc = typeof document === 'undefined' ? null : document
      if (!doc || !doc.body || typeof doc.createElement !== 'function') return false

      // 保险：先清掉任何历史标记，保证重复加载不叠加
      // 只匹配标记元素本身（用独立属性，避免误伤带状态属性的根元素）
      if (typeof doc.querySelectorAll === 'function') {
        const stale = doc.querySelectorAll('[' + MARKER_ATTR + ']')
        for (let i = 0; i < stale.length; i++) {
          if (stale[i] && typeof stale[i].remove === 'function') stale[i].remove()
        }
      }

      const el = doc.createElement('div')
      el.setAttribute(MARKER_ATTR, '1')
      el.textContent = markerText(theme)
      el.style.cssText =
        'position:fixed;right:12px;bottom:12px;z-index:2147483000;padding:6px 10px;' +
        'border-radius:999px;background:#0B2A6F;color:#E6F0FF;font:12px/1.4 system-ui,sans-serif;' +
        'box-shadow:0 0 0 1px rgba(120,170,255,.35),0 6px 18px rgba(3,10,30,.45);' +
        'cursor:pointer;user-select:none;opacity:.92'
      doc.body.appendChild(el)
      markerEl = el

      if (typeof el.addEventListener === 'function') {
        const onClick = () => {
          cycleTheme()
        }
        el.addEventListener('click', onClick)
        ledger.add(() => {
          if (typeof el.removeEventListener === 'function') el.removeEventListener('click', onClick)
        })
      }

      ledger.add(() => {
        if (typeof el.remove === 'function') el.remove()
        if (markerEl === el) markerEl = null
      })
      return true
    }

    function apply(ctx) {
      if (activeTeardown) {
        try {
          activeTeardown()
        } catch (error) {
          console.warn('[dsh-skin] previous teardown failed', error)
        }
      }

      const ledger = createLedger()
      const report = {
        version: VERSION,
        loadedAt: new Date().toISOString(),
        checks: [],
        services: {},
        registry: [],
        tokens: -1,
        locale: false,
        marker: false,
        themeApi: [],
        themeTokens: -1,
        themeTokenNames: [],
        themeSnapshot: null,
        theme: DEFAULT_THEME_ID,
        layer: false,
        layerTokens: 0,
      }

      const teardown = () => {
        ledger.run()
        if (activeTeardown === teardown) activeTeardown = null
      }
      activeTeardown = teardown
      currentCtx = ctx

      // 先登记回收，再做副作用：宿主的 effect 会立刻执行回调并把返回值登记为 disposer，
      // 这样即使后面的探测抛错，停用时也能把已经挂出去的东西全部还原。
      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(() => teardown, 'dsh-skin: teardown')
      }

      // 主题层只登记一个回收函数：切换主题时 layerDispose 会被替换成新层，
      // 停用时撤销的始终是当前这一层。
      ledger.add(() => {
        if (layerDispose) {
          try {
            layerDispose()
          } catch (error) {
            console.warn('[dsh-skin] layer dispose failed', error)
          }
          layerDispose = null
        }
      })

      const doc = typeof document === 'undefined' ? null : document
      const root = doc && doc.documentElement
      if (root && typeof root.setAttribute === 'function') {
        root.setAttribute(PROBE_ATTR, 'loaded')
        ledger.add(() => root.removeAttribute(PROBE_ATTR))
      }

      const theme = findTheme(readStoredThemeId()) || findTheme(DEFAULT_THEME_ID)
      currentThemeId = theme.id
      report.theme = theme.id

      report.marker = mountMarker(ledger, theme)

      probeTheme(ctx, report)
      probeServices(ctx, report)
      probeModules(require, report)

      report.layer = applyLayer(ctx, theme)
      report.layerTokens = Object.keys(buildOverrides(theme)).length
      check(report, 'theme.layer', report.layer, report.layer ? 'override layer applied' : 'override layer unavailable')

      window[PROBE_KEY] = report
      ledger.add(() => {
        if (window[PROBE_KEY] === report) delete window[PROBE_KEY]
      })

      // 调试 / 后续设置面板用的只读 + 切换接口
      window[API_KEY] = {
        version: VERSION,
        themes: THEMES.map((item) => ({ id: item.id, label: item.label })),
        getTheme: () => currentThemeId,
        setTheme,
        report: () => window[PROBE_KEY],
      }
      ledger.add(() => {
        delete window[API_KEY]
      })

      console.info('[dsh-skin] probe', report)

      return report
    }

    module.exports = { name: 'dsh-skin', inject: SERVICE_INJECT, apply }
    return module.exports
  }
}

window.__ModuleLoader__.load({
  id: 'dsh-skin',
  factory: makeFactory(),
})
})()
