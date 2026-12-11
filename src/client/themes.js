/**
 * 蓝宝石原创主题引擎：
 * - 4 套蓝宝石系主题（2 深 2 浅，每套自带完整 light / dark 双值种子）；
 * - 5 档强调色预设（每个预设同时区分实心填充 accentFill 与正文链接 accentText）；
 * - 3 档圆角几何尺度；
 * - 107+ 宿主官方别名令牌与专用表面令牌纯函数派生器；
 * - 内置 sRGB 合成与 WCAG 2.1 对比度计算函数，供测试门禁直接校验。
 */

const SEED_KEYS = [
  'canvas', 'surface1', 'surface2', 'surface3', 'overlay', 'sidebar', 'bubble', 'input',
  'text1', 'text2', 'text3', 'accentFill', 'accentHover', 'accentText',
  'codeBg', 'tooltipBg', 'toastBg', 'toastLabel', 'onAccent',
]

function mkSeed(mode, vals) {
  const out = { mode }
  for (let i = 0; i < SEED_KEYS.length; i++) out[SEED_KEYS[i]] = vals[i]
  return out
}

const THEMES = [
  {
    id: 'sapphire-abyss',
    tone: 'dark',
    label: { zh: '深海蓝宝', en: 'Sapphire Abyss' },
    dark: mkSeed('dark', [
      '#060C1A', '#0A1328', '#0F1C38', '#16274C', '#192C54', '#040915', '#0D1933', '#0B162E',
      '#EAF1FF', '#A6BCE6', '#809AC9', '#2356D8', '#2C63EB', '#72A6FF',
      '#081022', '#050B18', '#112042', '#EAF1FF', '#FFFFFF',
    ]),
    light: mkSeed('light', [
      '#F2F6FC', '#FFFFFF', '#EBF2FB', '#DFE9F7', '#FFFFFF', '#E5EEF9', '#E7F0FC', '#FFFFFF',
      '#0A162D', '#33486E', '#4E658C', '#1D51D8', '#1642B8', '#1D51D8',
      '#EEF4FC', '#0A162D', '#0A162D', '#F2F6FC', '#FFFFFF',
    ]),
  },
  {
    id: 'cobalt-slate',
    tone: 'dark',
    label: { zh: '午夜钴蓝', en: 'Cobalt Slate' },
    dark: mkSeed('dark', [
      '#070B13', '#0C121F', '#121A2C', '#19243B', '#1C2842', '#050810', '#0F1727', '#0D1422',
      '#E6ECF7', '#9FB2CF', '#7E93B5', '#214CC4', '#2B5AD6', '#6F9CF5',
      '#090E18', '#050810', '#131D30', '#E6ECF7', '#FFFFFF',
    ]),
    light: mkSeed('light', [
      '#F4F6FA', '#FFFFFF', '#ECEFF6', '#E1E6F0', '#FFFFFF', '#E7ECF4', '#E9EEF7', '#FFFFFF',
      '#0C1422', '#394761', '#52627E', '#214BC2', '#193CA1', '#214BC2',
      '#F0F3F9', '#0C1422', '#0C1422', '#F4F6FA', '#FFFFFF',
    ]),
  },
  {
    id: 'crystal-porcelain',
    tone: 'light',
    label: { zh: '晨晶蓝瓷', en: 'Crystal Porcelain' },
    light: mkSeed('light', [
      '#E3EEFC', '#F7FBFF', '#E7F1FD', '#D7E6FC', '#F9FCFF', '#DCE9FA', '#E0ECFD', '#F8FBFF',
      '#081733', '#26416E', '#3E5B8A', '#1B52DE', '#1341BC', '#164AD1',
      '#EBF3FE', '#081733', '#081733', '#F4F8FF', '#FFFFFF',
    ]),
    dark: mkSeed('dark', [
      '#071021', '#0C1830', '#122242', '#192E57', '#1D3461', '#050B18', '#0F1E3A', '#0C1932',
      '#ECF3FF', '#AAC1E8', '#829CC9', '#2458DD', '#2E66F0', '#7BAEFF',
      '#091428', '#050B18', '#122242', '#ECF3FF', '#FFFFFF',
    ]),
  },
  {
    id: 'glacier-mist',
    tone: 'light',
    label: { zh: '冰川雾蓝', en: 'Glacier Mist' },
    light: mkSeed('light', [
      '#DCF0F5', '#F3FBFC', '#E1F2F7', '#CEE8F0', '#F6FCFD', '#D3EAF1', '#DBEFF5', '#F5FCFD',
      '#071D29', '#20495E', '#356075', '#0B688A', '#08526E', '#0A6282',
      '#E6F4F8', '#071D29', '#071D29', '#F1F9FB', '#FFFFFF',
    ]),
    dark: mkSeed('dark', [
      '#050D14', '#091520', '#0F202E', '#162D40', '#1A344A', '#040A10', '#0C1B27', '#091622',
      '#E6F1F7', '#9EB8C9', '#7C99AD', '#176A99', '#1E7CB0', '#62BBE6',
      '#061019', '#040A10', '#0F202E', '#E6F1F7', '#FFFFFF',
    ]),
  },
]

const mkA = (accentFill, accentHover, accentText) => ({ accentFill, accentHover, accentText, onAccent: '#FFFFFF' })

const ACCENTS = [
  { id: 'auto', label: { zh: '主题原色', en: 'Theme Auto' }, swatch: '#2356D8', light: null, dark: null },
  { id: 'royal', label: { zh: '皇家蓝宝', en: 'Royal Sapphire' }, swatch: '#2563EB', light: mkA('#1E50D8', '#163FB8', '#1E50D8'), dark: mkA('#2458DF', '#2E66F0', '#75A9FF') },
  { id: 'cyan', label: { zh: '冰川青晶', en: 'Glacier Cyan' }, swatch: '#0EA5E9', light: mkA('#0D6A8A', '#095570', '#0D6A8A'), dark: mkA('#0E7094', '#1382AB', '#5CCAEF') },
  { id: 'indigo', label: { zh: '紫晶深靛', en: 'Amethyst Indigo' }, swatch: '#6366F1', light: mkA('#4740D6', '#3832B5', '#4740D6'), dark: mkA('#514ADF', '#615AEB', '#A39EFF') },
  { id: 'titanium', label: { zh: '钛银极简', en: 'Titanium Mono' }, swatch: '#64748B', light: mkA('#33445E', '#26344A', '#33445E'), dark: mkA('#475B7A', '#556B8F', '#B7CBE8') },
]

const CORNERS = {
  sharp: { sm: '4px', md: '6px', lg: '9px', xl: '12px', pill: '7px' },
  balanced: { sm: '6px', md: '10px', lg: '14px', xl: '18px', pill: '999px' },
  soft: { sm: '8px', md: '14px', lg: '18px', xl: '24px', pill: '999px' },
}

function findTheme(id) {
  for (let i = 0; i < THEMES.length; i++) {
    if (THEMES[i].id === id) return THEMES[i]
  }
  return null
}

function findAccent(id) {
  for (let i = 0; i < ACCENTS.length; i++) {
    if (ACCENTS[i].id === id) return ACCENTS[i]
  }
  return ACCENTS[0]
}

function resolveSeed(theme, scheme, accentId) {
  const base = scheme === 'dark' ? theme.dark : theme.light
  const accent = findAccent(accentId)
  const override = accent && (scheme === 'dark' ? accent.dark : accent.light)
  if (!override) return Object.assign({}, base)
  return Object.assign({}, base, override)
}

function mix(color, percent, base) {
  return 'color-mix(in srgb, ' + color + ' ' + percent + '%, ' + base + ')'
}

function alpha(color, percent) {
  return 'color-mix(in srgb, ' + color + ' ' + percent + '%, transparent)'
}

/**
 * 解析 #RRGGBB 为 [r, g, b]，用于 WCAG 对比度与半透明合成校验。
 */
function parseHex(hex) {
  const clean = String(hex).replace('#', '').trim()
  if (clean.length !== 6) return [0, 0, 0]
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ]
}

function compositeRgb(fg, bg, opacity) {
  const a = Math.max(0, Math.min(1, opacity))
  return [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
  ]
}

function relativeLuminance(rgb) {
  const chan = rgb.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2]
}

function contrastRatio(hexA, hexB, overlayOpacity) {
  const fg = parseHex(hexA)
  const bg = parseHex(hexB)
  const effectiveFg = overlayOpacity !== undefined ? compositeRgb(fg, bg, overlayOpacity) : fg
  const l1 = relativeLuminance(effectiveFg)
  const l2 = relativeLuminance(bg)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * 壁纸启用时按 scrim 护眼遮罩计算表面不透明度（%）；
 * 壁纸关闭时保持纯净实色，确保最高锐度与零对比度损失。
 */
function surfaceOpacity(wallpaperActive, scrim, layer) {
  if (!wallpaperActive) return 100
  const s = Math.max(0.15, Math.min(0.95, typeof scrim === 'number' ? scrim : 0.64))
  const basePct = Math.round(18 + s * 62)
  const map = {
    base: Math.max(16, Math.min(72, basePct - 24)),
    sidebar: Math.max(58, Math.min(92, basePct + 12)),
    layer1: Math.min(95, Math.max(76, basePct + 24)),
    layer2: Math.min(96, Math.max(80, basePct + 28)),
    layer3: Math.min(97, Math.max(84, basePct + 32)),
    overlay: Math.min(98, Math.max(90, basePct + 36)),
  }
  return map[layer]
}

/**
 * 种子色 → 宿主官方令牌完整覆盖表（单明暗分支）。
 * 语义色（error / success / warn）与 diff 主色保持官方语义直觉，仅做微调融合。
 */
function deriveTokens(seed, opts) {
  const dark = seed.mode === 'dark'
  const t1 = seed.text1
  const af = seed.accentFill
  const ah = seed.accentHover
  const at = seed.accentText
  const wpActive = Boolean(opts && opts.wallpaperActive)
  const scrim = opts && typeof opts.scrim === 'number' ? opts.scrim : 0.76
  const surf = (color, layer) => {
    const pct = surfaceOpacity(wpActive, scrim, layer)
    return pct >= 100 ? color : alpha(color, pct)
  }
  const s1 = surf(seed.surface1, 'layer1')
  const s2 = surf(seed.surface2, 'layer2')
  const s3 = surf(seed.surface3, 'layer3')
  const sb = surf(seed.sidebar, 'sidebar')
  const t1a = (p) => alpha(t1, p)
  const afa = (p) => alpha(af, p)
  const mnu = alpha(seed.overlay, dark ? 84 : 88)
  const t = {}
  const add = (pfx, obj) => {
    for (const k of Object.keys(obj)) t[pfx + k] = obj[k]
  }

  add('--dsw-alias-', {
    'bg-base': surf(seed.canvas, 'base'),
    'bg-layer-1': s1,
    'bg-layer-2': s2,
    'bg-layer-3': s3,
    'bg-overlay': surf(seed.overlay, 'overlay'),
    'bg-module-platform': s2,
    'bg-multi-select': s2,
    'bg-document-preview': s2,
    'bg-skeleton': t1a(6),
    'bg-document-selection': afa(32),
    'bg-mask-1': alpha('#000000', dark ? 52 : 24),
    'bg-mask-2': alpha('#000000', dark ? 24 : 12),
    'bg-mask-3': alpha('#000000', 48),
    'bg-mask-photo': alpha('#000000', 88),
    'bg-mask-drop': dark ? alpha(seed.canvas, 72) : alpha('#ffffff', 72),
    'border-l1': t1a(dark ? 7 : 6),
    'border-l2': t1a(dark ? 11 : 10),
    'border-l2-darkmode-thin': t1a(7),
    'border-l3': t1a(dark ? 16 : 14),
    'border-l4': t1a(dark ? 22 : 18),
    'border-inverted': t1a(7),
    'border-inverted2': t1a(9),
    'brand-primary': af,
    'brand-primary-invert': seed.canvas,
    'brand-text': t1,
    'brand-primary-new-colorprimary-new-color': af,
    'button-primary-fill': af,
    'button-primary-hover': ah,
    'button-primary-dimmed': mix(af, 18, seed.surface1),
    'button-info-fill': af,
    'button-info-hover': ah,
    'button-contrast-fill': mix(t1, 86, seed.canvas),
    'button-elevated-fill': s1,
    'button-floating-fill': s2,
    'button-floating-hover': s3,
    'button-ghost-active-border': seed.text3,
    'button-ghost-active-fill': s2,
    'button-ghost-active-hover': s3,
    'button-tool-bar-fill': t1a(30),
    'button-tool-bar-fill-invisible': t1a(18),
    'button-tool-bar-hover': t1a(44),
    'interactive-bg-hover': t1a(6),
    'interactive-bg-active': t1a(10),
    'interactive-bg-hover-accent': afa(16),
    'interactive-bg-hover-solid': s3,
    'interactive-bg-hover-danger': alpha('#ec1313', dark ? 16 : 6),
    'label-primary': t1,
    'label-secondary': seed.text2,
    'label-tertiary': seed.text3,
    'label-caption': mix(seed.text3, 86, seed.canvas),
    'label-dimmed': mix(seed.text2, 42, seed.canvas),
    'label-primary-bluish': mix(at, 68, t1),
    'label-primary-dimmed': t1,
    'label-primary-foreground': seed.onAccent,
    'label-primary-inverted': seed.canvas,
    'label-document-preview': seed.text2,
    'label-shimmer': alpha(dark ? '#ffffff' : '#000000', dark ? 42 : 28),
    'label-deep-diving': at,
    'label-deep-diving-shimmer': mix(at, 55, t1),
    'menu-icon': seed.text2,
    link: at,
    'markdown-code-block': seed.codeBg,
    'markdown-code-block-banner': s2,
    'markdown-inline-code': mix(af, 12, seed.surface1),
    'markdown-citation': s2,
    'markdown-placeholder': s2,
    'markdown-tag': s3,
    'markdown-code-segment-selected': s3,
    'markdown-code-segment-unselected': seed.codeBg,
    'state-business-primary': at,
    'state-business-tertiary': mix(af, 18, seed.canvas),
    'scrollbar-bg-l1': t1a(16),
    'scrollbar-bg-l2': t1a(22),
    'scrollbar-hover-l1': t1a(30),
    'scrollbar-hover-l2': t1a(38),
    'switch-thumb': dark ? mix(t1, 60, seed.canvas) : '#ffffff',
    'toast-bg': seed.toastBg,
    'toast-label': seed.toastLabel,
    'tooltip-bg': seed.tooltipBg,
    'tooltip-key-bg': mix(seed.tooltipBg, 82, '#ffffff'),
    'turn-trigger-bg': seed.codeBg,
    'turn-trigger-bg-hover': t1a(8),
    'settings-card-fill': s1,
    'settings-card-stroke': t1a(9),
    'onboarding-accent': at,
    'onboarding-card-fill': s1,
    'onboarding-checkbox-border': t1a(14),
    'onboarding-secondary-fill': s2,
    'menu-group-header-fill': alpha(seed.surface3, 92),
  })

  add('--dsw-specific-', {
    bubble: surf(seed.bubble, 'layer2'),
    'bubble-highlight': mix(af, 16, seed.bubble),
    'input-major': surf(seed.input, 'layer1'),
    'login-input': s2,
    selector: s2,
    tip: s2,
    'sidebar-fill': sb,
    'sidebar-nav-item-active': mix(af, 14, seed.sidebar),
    'sidebar-nav-item-active-accent': mix(af, 24, seed.sidebar),
    'sidebar-nav-item-hover': t1a(6),
    'sidebar-glass-fill': sb,
    'sidebar-glass-collapsed-fill': sb,
    'sidebar-tint': afa(10),
    'sidebar-wash-top': afa(11),
    'sidebar-wash-top-clear': afa(0),
    'sidebar-wash-bottom': afa(9),
    'sidebar-wash-bottom-clear': afa(0),
    menu: mnu,
  })

  t['--dsw-menu-surface-fill'] = mnu
  t['--dsw-elevation-prominent'] = dark
    ? '0 22px 54px rgba(2, 8, 24, 0.52), 0 2px 10px rgba(2, 8, 24, 0.36)'
    : '0 18px 44px rgba(15, 42, 105, 0.14), 0 2px 8px rgba(15, 42, 105, 0.08)'

  return t
}

/** 把一套主题 + 强调色展开为 `{ tokenName: { light, dark } }` 覆盖对象。 */
function buildOverrides(theme, opts) {
  const accentId = opts && opts.accent ? opts.accent : 'auto'
  const lightSeed = resolveSeed(theme, 'light', accentId)
  const darkSeed = resolveSeed(theme, 'dark', accentId)
  const light = deriveTokens(lightSeed, opts)
  const dark = deriveTokens(darkSeed, opts)
  const overrides = {}
  const names = Object.keys(light)
  for (let i = 0; i < names.length; i++) {
    const name = names[i]
    overrides[name] = { light: light[name], dark: dark[name] }
  }
  return overrides
}
