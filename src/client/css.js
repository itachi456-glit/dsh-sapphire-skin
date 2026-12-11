/**
 * 样式表生成器（v0.4 蓝宝石剔透琉璃 + 鼠标边缘光刃 + 科技晶格 + 光学双翼）：
 * 纪律：零 !important、零 :has()、零宿主哈希类名、绝不给宿主大布局容器强加 backdrop-filter。
 */

const EASE = 'cubic-bezier(.22,1,.36,1)'
const af = (s, p) => alpha(s.accentFill, p)
const at = (s, p) => alpha(s.accentText, p)
const bf = (v) => '-webkit-backdrop-filter:' + v + ';backdrop-filter:' + v + ';'
const B = 'border:1px solid var(--u-r);'
const C = 'background:var(--u-c);' + B
const TR = 'background:transparent;'
const EL = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'
const FX = 'display:flex;align-items:center;'
const PN = 'pointer-events:none;'
const CSS_TOK = {
  0: 'background-image:',
  1: 'background-size:',
  2: 'background:',
  3: 'border-radius:',
  4: 'border-color:',
  5: 'transparent',
  6: 'transform:',
  7: 'box-shadow:',
  8: 'transition:',
  9: 'radial-gradient(',
  a: 'linear-gradient(',
  b: 'position:absolute;inset:0;',
  c: 'position:',
  d: 'opacity:',
  e: 'font-size:',
  f: 'pointer-events:none',
  g: 'var(--u-',
  h: 'var(--dss-',
  i: 'display:',
  j: 'padding:',
  k: 'color:',
  l: 'height:',
  m: 'width:',
  n: 'justify-content:',
  o: 'translate3d(',
  p: 'font-weight:',
  q: 'border:1px solid ',
  r: 'border:',
  s: 'animation:',
  t: 'filter:',
  u: 'margin-bottom:',
  v: 'rgba(',
  w: 'mask-image:',
  x: 'cursor:pointer;',
  y: 'drop-shadow(0 0 ',
  z: 'inset 0 1px 0 ',
  A: 'align-items:center;',
  B: 'display:grid;',
  C: 'display:flex;',
  D: 'text-align:center;',
  E: 'flex-wrap:wrap;',
  F: 'overflow:',
  G: 'z-index:',
  H: 'white-space:nowrap;',
  I: 'letter-spacing:',
  J: 'line-height:',
  K: 'max-height:',
  L: 'max-width:',
  M: 'border-radius:999px;',
  N: 'cubic-bezier(',
  O: 'ease-in-out infinite',
  P: 'will-change:transform;',
  Q: '[data-active="true"]',
  R: '[data-focused="true"]',
  S: '[data-composer-card]',
  T: '[data-sidebar-scrollport]',
  U: '.dss-',
  V: 'px;',
  W: 'px ',
  X: 'center',
  Y: 'solid ',
  Z: 'ease',
  '!': 'color-mix(in srgb,',
  '@': 'rgba(255,255,255,',
  '#': 'justify-content:space-between;',
  $: 'position:fixed;',
  '%': 'pointer-events:auto;',
  '^': 'grid-template-columns:',
  '&': 'display:inline-flex;',
  '*': 'overflow-y:auto;',
}
const finCss = (arr, sep) => arr.join(sep === undefined ? '\n' : sep).replace(/~([0-9a-zA-Z!@#$%^&*])/g, (_, k) => CSS_TOK[k])

function motionTiming(motion, reducedMotion) {
  if (reducedMotion || motion === 'off') {
    return { micro: '0ms', panel: '0ms', overlay: '0ms', animated: false }
  }
  if (motion === 'subtle') {
    return { micro: '120ms', panel: '180ms', overlay: '200ms', animated: false }
  }
  return { micro: '180ms', panel: '260ms', overlay: '300ms', animated: true }
}

/** 蓝宝石背景基底渐变（浅色呈现清透琉璃蓝瓷光晕，深色呈现深邃蓝晶纵深）。 */
function presetWallpaperBackground(preset, seed, dark) {
  const rg = (pos, col, end) => 'radial-gradient(' + pos + ',' + col + ' 0%,transparent ' + end + ')'
  const lin = (deg, mid) => 'linear-gradient(' + deg + 'deg,' + seed.canvas + ' 0%,' + seed.surface2 + (mid ? ' ' + mid + ',' + seed.surface3 : '') + ' 100%)'
  const s3 = (p) => alpha(seed.surface3, p)
  const cfgs = {
    'liquid-sapphire': [[rg('92% 72% at 16% 12%', af(seed, dark ? 34 : 22), '62%'), rg('76% 64% at 86% 24%', at(seed, dark ? 24 : 20), '60%'), rg('84% 72% at 54% 96%', s3(dark ? 52 : 54), '68%'), lin(156, '52%')]],
    'matrix-mist': [[rg('88% 72% at 50% 0%', af(seed, dark ? 26 : 18), '66%'), rg('66% 58% at 86% 90%', at(seed, dark ? 20 : 16), '68%'), rg('58% 54% at 14% 84%', s3(dark ? 40 : 48), '72%'), lin(168, '54%')]],
    starfield: [[rg('76% 64% at 22% 16%', af(seed, dark ? 30 : 20), '64%'), rg('62% 55% at 78% 82%', at(seed, dark ? 24 : 18), '65%'), lin(165)]],
    'frost-caustic': [[rg('80% 64% at 18% 10%', at(seed, dark ? 32 : 26), '62%'), rg('68% 58% at 84% 22%', af(seed, dark ? 28 : 22), '60%'), rg('84% 68% at 48% 96%', s3(dark ? 50 : 54), '68%'), lin(142, '50%')]],
  }
  const hit = cfgs[preset]
  return (hit ? hit[0] : [rg('96% 74% at 14% 6%', af(seed, dark ? 40 : 28), '60%'), rg('80% 70% at 88% 14%', at(seed, dark ? 28 : 22), '58%'), rg('90% 80% at 50% 104%', s3(dark ? 54 : 52), '64%'), lin(160, '52%')]).join(',')
}

/** 构造三层切面宝石剔透玻璃的背景表达式（叠加鼠标内反光微晕）。 */
function gemSurfaceBackground(baseColor, seed, dark, opacityPct) {
  const facetHi = dark ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.72)'
  const facetLo = alpha(seed.accentText, dark ? 8 : 12)
  const sheen = dark ? alpha(seed.accentText, 12) : 'rgba(255,255,255,0.58)'
  return [
    'radial-gradient(280px circle at var(--dss-mx, -400px) var(--dss-my, -400px), ' + sheen + ' 0%, transparent 70%)',
    'linear-gradient(135deg, ' + facetHi + ' 0%, transparent 48%, ' + facetLo + ' 100%)',
    alpha(baseColor, opacityPct),
  ].join(', ')
}

/** 构造鼠标跟随 1.5px 边缘折射光刃规则。 */
function pushPointerBorderRules(push, selector, seed, dark) {
  const core = dark ? '#E0F2FE' : '#FFFFFF'
  const mid = dark ? '#38BDF8' : seed.accentFill
  const edge = alpha(seed.accentText, dark ? 75 : 58)
  push(selector + '::after {')
  push('  content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1.5px; pointer-events: none; z-index: 2;')
  push('  background: radial-gradient(240px circle at var(--dss-mx, -400px) var(--dss-my, -400px), ' + core + ' 0%, ' + mid + ' 26%, ' + edge + ' 50%, transparent 74%);')
  push('  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);')
  push('  -webkit-mask-composite: xor;')
  push('  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);')
  push('  mask-composite: exclude;')
  push('  opacity: var(--dss-ma, 0);')
  push('  transition: opacity 220ms ease;')
  push('}')
}

/**
 * 样式表 A：宿主蓝宝石光学层（一键还原官方时整张移除）。
 */
function buildSkinCss(model) {
  const prefs = model.prefs
  if (!prefs.enabled) return ''

  const dark = model.scheme === 'dark'
  const seed = resolveSeed(model.theme, model.scheme, prefs.accent)
  const corners = CORNERS[prefs.corners] || CORNERS.balanced
  const timing = motionTiming(prefs.motion, model.reducedMotion)
  const intensity = Math.max(0, Math.min(1, typeof prefs.surfaceIntensity === 'number' ? prefs.surfaceIntensity : 0.82))
  const wpActive = prefs.wallpaper !== 'none'

  const rimAlpha = Math.round((dark ? 11 : 18) + intensity * (dark ? 9 : 12))
  const specAlpha = dark ? (0.07 + intensity * 0.12).toFixed(3) : (0.76 + intensity * 0.22).toFixed(3)
  const glowAlpha = Math.round((dark ? 20 : 16) + intensity * (dark ? 20 : 14))
  const blurPx = Math.round(16 + intensity * 12)

  const root = 'html[' + ROOT_ATTR + ']'
  const S = root + ' '
  const wpRoot = 'html[' + WALLPAPER_ACTIVE_ATTR + ']'
  const causticRoot = 'html[' + CAUSTIC_ATTR + ']'
  const ptrRoot = 'html[' + POINTER_GLOW_ATTR + '="on"]'
  const out = []
  const push = (...s) => out.push(...s)
  const W = '[' + WALLPAPER_ATTR + ']'

  push(root + ' {')
  push('  --dr-s: ' + corners.sm + '; --dr-m: ' + corners.md + '; --dr-l: ' + corners.lg + '; --dss-r-xl: ' + corners.xl + '; --dr-p: ' + corners.pill + ';')
  push('  --de: ' + EASE + '; --dss-dur-micro: ' + timing.micro + '; --dd-p: ' + timing.panel + '; --dd-o: ' + timing.overlay + ';')
  push('  --dss-rim: ' + alpha(dark ? seed.accentText : seed.accentFill, rimAlpha) + ';')
  push('  --dss-rim-s: ' + alpha(dark ? seed.accentText : seed.accentFill, rimAlpha + 12) + ';')
  push('  --dss-spec: rgba(255, 255, 255, ' + specAlpha + ');')
  push('  --dss-spec-lo: ' + alpha(seed.accentFill, dark ? 14 : 10) + ';')
  push('  --dss-glow: ' + alpha(seed.accentFill, glowAlpha) + ';')
  push('  --dss-ring: ' + alpha(seed.accentText, dark ? 56 : 48) + ';')
  push('  --dss-blur: ' + blurPx + 'px; --dss-sat: ' + (dark ? '160%' : '182%') + ';')
  push('  --dss-sh: ' + (dark ? '0 14px 36px rgba(1, 5, 18, 0.54), 0 1px 3px rgba(1, 5, 18, 0.4)' : '0 10px 28px rgba(14, 52, 130, 0.11), 0 2px 6px rgba(14, 52, 130, 0.06)') + ';')
  push('  --dss-sh-f: ' + (dark ? '0 24px 56px rgba(1, 5, 18, 0.66), 0 3px 12px rgba(1, 5, 18, 0.46)' : '0 20px 46px rgba(14, 52, 130, 0.16), 0 3px 10px rgba(14, 52, 130, 0.08)') + ';')
  push('  --dss-wp-blur: ' + Math.round(prefs.wallpaperBlur) + 'px; --dss-wp-bright: ' + Number(prefs.wallpaperBrightness).toFixed(2) + ';')
  push('}')

  push(S + '::selection { background: ' + alpha(seed.accentFill, 34) + '; color: inherit; }')
  push(S + '::-webkit-scrollbar { width: 8px; height: 8px; }')
  push(S + '::-webkit-scrollbar-track { background: transparent; }')
  push(S + '::-webkit-scrollbar-thumb { background: ' + alpha(seed.text1, 18) + '; border: 2px solid transparent; border-radius: 999px; background-clip: content-box; }')
  push(S + '::-webkit-scrollbar-thumb:hover { background: ' + alpha(seed.text1, 36) + '; background-clip: content-box; }')

  if (prefs.surface) {
    // 输入框：三层切割蓝宝石剔透玻璃（浅色呈冰晶琉璃，深色呈深海暗晶）
    push(S + '[data-composer-card] {')
    push('  position: relative; border-radius: var(--dss-r-xl); border: 1px solid var(--dss-rim);')
    push('  background: ' + gemSurfaceBackground(seed.input, seed, dark, dark ? 76 : 68) + ';')
    push('  box-shadow: var(--dss-sh), inset 0 1px 0 var(--dss-spec), inset 0 -1px 0 var(--dss-spec-lo);' + bf('blur(var(--dss-blur)) saturate(var(--dss-sat))'))
    push('  transition: border-color var(--dss-dur-micro) var(--de), box-shadow var(--dd-p) var(--de);')
    push('}')
    push(S + '[data-composer-card]:focus-within {')
    push('  border-color: var(--dss-ring);')
    push('  box-shadow: var(--dss-sh-f), inset 0 1px 0 var(--dss-spec), inset 0 -1px 0 var(--dss-spec-lo), 0 0 0 1px ' + alpha(seed.accentText, dark ? 28 : 22) + ';')
    push('}')

    if (prefs.causticEdge) {
      push(causticRoot + ' [data-composer-card]::before {')
      push('  content: ""; position: absolute; left: 10%; right: 10%; top: -1px; height: 1.5px; pointer-events: none; border-radius: 999px; z-index: 1;')
      push('  background: linear-gradient(90deg, transparent 0%, ' + alpha(seed.accentFill, 82) + ' 22%, #38BDF8 50%, ' + alpha('#818CF8', 90) + ' 78%, transparent 100%);')
      push('  opacity: ' + (dark ? '0.92' : '0.82') + '; transition: opacity var(--dd-p) var(--de), left var(--dd-p) var(--de), right var(--dd-p) var(--de);')
      push('}')
      push(causticRoot + ' [data-composer-card]:focus-within::before { left: 3%; right: 3%; opacity: 1; }')
    }

    if (prefs.pointerGlow) {
      pushPointerBorderRules(push, ptrRoot + ' [data-composer-card]', seed, dark)
    }

    const sendSel = ['发送', 'Send', 'send', 'Submit'].map((k) => S + '[data-composer-card] button[aria-label*="' + k + '"]').join(', ')
    const sendActive = ['发送', 'Send', 'send', 'Submit'].map((k) => S + '[data-composer-card] button[aria-label*="' + k + '"]:not(:disabled)').join(', ')
    push(sendSel + ' { border-radius: var(--dr-p); transition: transform var(--dss-dur-micro) var(--de), box-shadow var(--dss-dur-micro) var(--de), filter var(--dss-dur-micro) ease; }')
    push(sendActive + ' { background: linear-gradient(180deg, ' + seed.accentHover + ' 0%, ' + seed.accentFill + ' 100%); color: ' + seed.onAccent + '; box-shadow: 0 4px 14px var(--dss-glow), inset 0 1px 0 rgba(255, 255, 255, 0.36); }')
    push(sendActive + ':hover { transform: translateY(-1px) scale(1.04); filter: brightness(1.08); }')
    push(sendActive + ':active { transform: translateY(0) scale(0.95); }')

    push(S + '[data-sidebar-scrollport] nav button, ' + S + '[data-sidebar-scrollport] [role="treeitem"] { border-radius: var(--dr-m); position: relative; transition: background-color var(--dss-dur-micro) var(--de), color var(--dss-dur-micro) var(--de); }')
    push(S + '[data-sidebar-scrollport] nav button:hover, ' + S + '[data-sidebar-scrollport] [role="treeitem"]:hover { background-color: var(--dsw-alias-interactive-bg-hover); }')
    push(S + '[data-sidebar-scrollport] [aria-selected="true"], ' + S + '[data-sidebar-scrollport] [aria-current="page"], ' + S + '[data-sidebar-scrollport] [data-active="true"] { box-shadow: inset 2.5px 0 0 ' + seed.accentText + '; }')

    push(S + '[data-slot="sidebar.session.action"] button { border-radius: var(--dr-m); border: 1px solid var(--dss-rim); background: ' + alpha(seed.surface1, dark ? 72 : 66) + '; box-shadow: inset 0 1px 0 var(--dss-spec); transition: background-color var(--dss-dur-micro) var(--de), border-color var(--dss-dur-micro) var(--de); }')
    push(S + '[data-slot="sidebar.session.action"] button:hover { border-color: var(--dss-ring); }')

    push(S + '[data-dsh-panel-host], ' + S + '[data-sidebar-right-panel], ' + S + '[data-dsh-bottom-panel] { border-color: var(--dss-rim); }')

    push(S + 'pre { border-radius: var(--dr-l); border: 1px solid var(--dss-rim); box-shadow: inset 0 1px 0 var(--dss-spec); }')
    push(S + ':not(pre) > code { border-radius: var(--dr-s); border: 1px solid ' + alpha(seed.accentText, dark ? 24 : 20) + '; padding: 0.1em 0.36em; }')
    push(S + 'kbd { border-radius: var(--dr-s); border: 1px solid var(--dss-rim-s); background: linear-gradient(180deg, ' + seed.surface1 + ' 0%, ' + seed.surface2 + ' 100%); box-shadow: 0 1.5px 0 var(--dss-rim-s), inset 0 1px 0 var(--dss-spec); padding: 0.12em 0.44em; font-size: 0.84em; }')
    push(S + 'blockquote { border-left: 2.5px solid ' + seed.accentText + '; background: ' + alpha(seed.accentFill, dark ? 9 : 7) + '; border-radius: 0 var(--dr-m) var(--dr-m) 0; }')

    push(S + '[role="menu"], ' + S + '[role="listbox"], ' + S + '[role="dialog"] { border-radius: var(--dr-l); border: 1px solid var(--dss-rim); box-shadow: var(--dss-sh-f), inset 0 1px 0 var(--dss-spec);' + bf('blur(var(--dss-blur)) saturate(var(--dss-sat))') + ' }')
  }

  // —— 氛围背景与精密科技光学晶格 ——
  if (wpActive) {
    push(wpRoot + ' body, ' + wpRoot + ' #root, ' + wpRoot + ' [data-rightbar-collapsed], ' + wpRoot + ' [data-dsh-center-col] { background: transparent; }')
    push(W + ' { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; background: ' + presetWallpaperBackground(prefs.wallpaper, seed, dark) + '; }')
    push(W + ' .dss-wp-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }')
    push(W + ' .dss-wp-media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(var(--dss-wp-blur)) brightness(var(--dss-wp-bright)); transform: scale(1.06); }')
    push(W + ' .dss-wp-scrim { position: absolute; inset: 0; background: ' + (prefs.wallpaper === 'custom' ? alpha(seed.canvas, Math.round(prefs.wallpaperScrim * 68)) : 'radial-gradient(85% 75% at 50% 45%, transparent 0%, ' + alpha(seed.canvas, dark ? 42 : 24) + ' 100%)') + '; }')

    // 三层异步 GPU 液态蓝宝石流光云（丝绒极光缓慢漂移，居中护眼不抢文字）
    push(W + ' .dss-wp-flow { position: absolute; inset: -18%; pointer-events: none; filter: blur(56px); }')
    push(W + ' .dss-flow-orb { position: absolute; border-radius: 999px; will-change: transform; }')
    push(W + ' .dss-flow-a { left: 4%; top: 4%; width: 58%; height: 54%; background: radial-gradient(closest-side, ' + af(seed, dark ? 38 : 26) + ' 0%, ' + at(seed, dark ? 14 : 10) + ' 56%, transparent 100%); }')
    push(W + ' .dss-flow-b { right: 2%; top: 18%; width: 52%; height: 56%; background: radial-gradient(closest-side, ' + at(seed, dark ? 30 : 24) + ' 0%, ' + alpha('#38BDF8', dark ? 14 : 10) + ' 54%, transparent 100%); }')
    push(W + ' .dss-flow-c { left: 24%; bottom: 2%; width: 56%; height: 48%; background: radial-gradient(closest-side, ' + alpha('#6366F1', dark ? 28 : 18) + ' 0%, ' + af(seed, dark ? 14 : 10) + ' 58%, transparent 100%); }')
    if (timing.animated) {
      push('@keyframes dss-flow-1 { 0% { transform: translate3d(-4%, -3%, 0) rotate(0deg) scale(1); } 50% { transform: translate3d(14%, 9%, 0) rotate(16deg) scale(1.12); } 100% { transform: translate3d(3%, 14%, 0) rotate(-10deg) scale(0.96); } }')
      push('@keyframes dss-flow-2 { 0% { transform: translate3d(5%, -5%, 0) rotate(0deg) scale(1.04); } 50% { transform: translate3d(-14%, 10%, 0) rotate(-18deg) scale(0.94); } 100% { transform: translate3d(-4%, -10%, 0) rotate(12deg) scale(1.1); } }')
      push('@keyframes dss-flow-3 { 0% { transform: translate3d(-6%, 4%, 0) scale(1); } 50% { transform: translate3d(12%, -11%, 0) scale(1.14); } 100% { transform: translate3d(-10%, -4%, 0) scale(0.95); } }')
      push(W + ' .dss-flow-a { animation: dss-flow-1 19s ease-in-out infinite alternate; }')
      push(W + ' .dss-flow-b { animation: dss-flow-2 25s ease-in-out infinite alternate; }')
      push(W + ' .dss-flow-c { animation: dss-flow-3 31s ease-in-out infinite alternate; }')
    }

    // 双阶精密光学坐标晶格（32px 次格 + 128px 主格，外围清晰、中心阅读区轻柔衰减）
    const gSub = alpha(dark ? seed.accentText : seed.accentFill, dark ? 5 : 6)
    const gMaj = alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 11 : 12)
    push(W + ' .dss-wp-grid {')
    push('  position: absolute; inset: 0; pointer-events: none;')
    push('  background-image: linear-gradient(' + gSub + ' 1px, transparent 1px), linear-gradient(90deg, ' + gSub + ' 1px, transparent 1px), linear-gradient(' + gMaj + ' 1px, transparent 1px), linear-gradient(90deg, ' + gMaj + ' 1px, transparent 1px);')
    push('  background-size: 32px 32px, 32px 32px, 128px 128px, 128px 128px;')
    push('  -webkit-mask-image: radial-gradient(88% 82% at 52% 48%, rgba(0,0,0,0.45) 0%, #000 58%, rgba(0,0,0,0.22) 100%);')
    push('  mask-image: radial-gradient(88% 82% at 52% 48%, rgba(0,0,0,0.45) 0%, #000 58%, rgba(0,0,0,0.22) 100%);')
    push('}')

    // 鼠标「光学探针」：光标划过画布时局部照亮 32px/128px 蓝宝石光学基板晶格
    if (prefs.pointerGlow && !model.reducedMotion) {
      const pSub = alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 24 : 20)
      const pMaj = alpha(dark ? '#E0F2FE' : seed.accentFill, dark ? 36 : 30)
      const pHalo = alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 14 : 9)
      const pMask = 'radial-gradient(250px circle at var(--dss-gx, -400px) var(--dss-gy, -400px), #000 0%, rgba(0,0,0,0.5) 44%, transparent 100%)'
      push(W + ' .dss-wp-probe {')
      push('  position: absolute; inset: 0; pointer-events: none; opacity: var(--dss-ga, 0); transition: opacity 280ms ease;')
      push('  background-image: radial-gradient(220px circle at var(--dss-gx, -400px) var(--dss-gy, -400px), ' + pHalo + ' 0%, transparent 72%), linear-gradient(' + pSub + ' 1px, transparent 1px), linear-gradient(90deg, ' + pSub + ' 1px, transparent 1px), linear-gradient(' + pMaj + ' 1px, transparent 1px), linear-gradient(90deg, ' + pMaj + ' 1px, transparent 1px);')
      push('  background-size: 100% 100%, 32px 32px, 32px 32px, 128px 128px, 128px 128px;')
      push('  -webkit-mask-image: ' + pMask + '; mask-image: ' + pMask + ';')
      push('}')
    }

    // 周期性极淡斜向蓝宝石光学扫描光带（仅全动效态启用）
    if (timing.animated) {
      push('@keyframes dss-optic-sweep { 0% { transform: translate3d(-120%, -18%, 0) skewX(-24deg); opacity: 0; } 12% { opacity: 1; } 52% { opacity: 0.7; } 68%, 100% { transform: translate3d(220%, 18%, 0) skewX(-24deg); opacity: 0; } }')
      push(W + ' .dss-wp-sweep {')
      push('  position: absolute; inset: -10% 0; width: 34%; pointer-events: none; will-change: transform;')
      push('  background: linear-gradient(90deg, transparent 0%, ' + alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 5 : 4) + ' 42%, ' + alpha(dark ? '#E0F2FE' : seed.accentText, dark ? 9 : 7) + ' 50%, ' + alpha(dark ? '#818CF8' : seed.accentFill, dark ? 5 : 4) + ' 58%, transparent 100%);')
      push('  animation: dss-optic-sweep 15s ease-in-out infinite;')
      push('}')
    }
  }

  return finCss(out)
}

/**
 * 样式表 B：插件自有 UI（顶栏按钮 + 多标签控制抽屉 + 首页概览卡 + 像素伴侣 + 光学双翼与取景角标 + 设置页）。
 */
function buildUiCss(model) {
  const dark = model.scheme === 'dark'
  const seed = resolveSeed(model.theme, model.scheme, model.prefs.accent)
  const timing = motionTiming(model.prefs.motion, model.reducedMotion)
  const ptrRoot = 'html[' + POINTER_GLOW_ATTR + '="on"]'
  const panelBg = gemSurfaceBackground(seed.surface1, seed, dark, dark ? 80 : 66)
  const cardBg = alpha(seed.surface2, dark ? 68 : 62)
  const rim = alpha(dark ? seed.accentText : seed.accentFill, dark ? 22 : 24)
  const hi = dark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.92)'
  const hiLo = alpha(seed.accentFill, dark ? 16 : 12)
  const hover = alpha(seed.accentFill, dark ? 14 : 9)
  const shadow = dark
    ? '0 24px 56px rgba(1, 5, 18, 0.66), 0 2px 10px rgba(1, 5, 18, 0.45)'
    : '0 18px 44px rgba(14, 52, 130, 0.14), 0 2px 8px rgba(14, 52, 130, 0.08)'

  const out = []
  const push = (...s) => out.push(...s)

  push('.dss-ui {')
  push('  --u-bg: ' + alpha(seed.surface1, dark ? 82 : 70) + ';')
  push('  --u-c: ' + cardBg + ';')
  push('  --u-r: ' + rim + ';')
  push('  --u-hi: ' + hi + ';')
  push('  --u-hl: ' + hiLo + ';')
  push('  --u-h: ' + hover + ';')
  push('  --u-t: ' + seed.text1 + ';')
  push('  --u-t2: ' + seed.text2 + ';')
  push('  --u-t3: ' + seed.text3 + ';')
  push('  --u-a: ' + seed.accentFill + ';')
  push('  --u-at: ' + seed.accentText + ';')
  push('  --u-oa: ' + seed.onAccent + ';')
  push('  --u-sh: ' + shadow + ';')
  push('  color: var(--u-t); font-family: ' + FONT_STACK + '; font-size: 13px; line-height: 1.5; box-sizing: border-box;')
  push('}')
  push('.dss-ui * { box-sizing: border-box; }')

  // 右上角顶栏融合微按钮
  push('.dss-launcher {')
  push('  position: fixed; top: 51px; right: calc(var(--dss-right-offset, 14px) + 74px); z-index: 1200;')
  push('  width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--u-r);')
  push('  background: ' + panelBg + '; color: var(--u-at);')
  push('  box-shadow: 0 4px 12px rgba(2, 12, 36, 0.18), inset 0 1px 0 var(--u-hi);' + bf('blur(18px) saturate(180%)'))
  push('  display: grid; place-items: center; cursor: pointer; pointer-events: auto; padding: 0;')
  push('  transition: transform ' + timing.micro + ' ' + EASE + ', border-color ' + timing.micro + ' ease;')
  push('}')
  push('.dss-launcher:hover { transform: scale(1.07); border-color: var(--u-at); }')
  push('.dss-launcher:active { transform: scale(0.94); }')
  push('.dss-launcher[data-enabled="false"] { opacity: 0.65; filter: grayscale(0.6); }')

  // 右上角多标签精工琉璃控制抽屉
  push('.dss-drawer {')
  push('  position: fixed; top: 86px; right: var(--dss-right-offset, 14px); z-index: 1200;')
  push('  width: 332px; max-height: calc(100vh - 110px); overflow-y: auto; pointer-events: auto;')
  push('  padding: 14px; border-radius: 16px; border: 1px solid var(--u-r);')
  push('  background: ' + panelBg + '; box-shadow: var(--u-sh), inset 0 1px 0 var(--u-hi), inset 0 -1px 0 var(--u-hl);' + bf('blur(28px) saturate(185%)'))
  push('  animation: dss-drawer-in ' + timing.overlay + ' ' + EASE + ' both;')
  push('}')
  push('@keyframes dss-drawer-in { from { opacity: 0; transform: translateY(-8px) scale(0.98); } to { opacity: 1; transform: none; } }')
  if (model.prefs.pointerGlow) {
    pushPointerBorderRules(push, ptrRoot + ' .dss-drawer', seed, dark)
    pushPointerBorderRules(push, ptrRoot + ' .dss-dash', seed, dark)
  }

  push('.dss-head { ' + FX + 'justify-content: space-between; gap: 8px; margin-bottom: 10px; }')
  push('.dss-brand { ' + FX + 'gap: 8px; }')
  push('.dss-brand-title { font-weight: 600; font-size: 13.5px; }')
  push('.dss-brand-sub { font-size: 11px; color: var(--u-t3); }')
  push('.dss-icon-btn { ' + B + 'background: var(--u-h); color: var(--u-t2); width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; cursor: pointer; padding: 0; font-size: 14px; }')
  push('.dss-icon-btn:hover, .dss-dash-mini:hover, .dss-stat-click:hover, .dss-prompt-chip:hover, .dss-ws-item:hover, .dss-btn:hover { border-color: var(--u-at); }')
  push('.dss-icon-btn:hover, .dss-dash-mini:hover, .dss-ws-item:hover { color: var(--u-t); }')

  push('.dss-tabs { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; padding: 3px; border-radius: 10px; ' + C + 'margin-bottom: 10px; }')
  push('.dss-tab { cursor: pointer; border: none; border-radius: 7px; padding: 5px 2px; font-size: 11.5px; ' + TR + 'color: var(--u-t2); text-align: center; }')
  push('.dss-tab:hover { color: var(--u-t); }')
  push('.dss-tab[data-active="true"] { background: var(--u-a); color: var(--u-oa); font-weight: 600; }')

  // 空会话首页输入框优雅下沉
  push('html[' + HOME_ACTIVE_ATTR + '="1"] [' + HOME_SHIFT_ATTR + '="1"] { transform: translateY(var(--dss-home-shift, 0px)); transition: transform ' + timing.panel + ' ' + EASE + '; }')

  // 首页蓝宝石数据概览卡（三层剔透琉璃 + 科技在线晶点 + 鼠标边缘光刃）
  push('.dss-dash-wrap { position: fixed; z-index: 900; pointer-events: auto; transform: translateX(-50%); transition: opacity ' + timing.panel + ' ease; }')
  push('.dss-dash {')
  push('  position: relative; width: 520px; max-width: calc(100vw - 340px); overflow-y: auto; padding: 10px 13px; border-radius: 15px;')
  push('  background: ' + panelBg + '; ' + B)
  push('  box-shadow: var(--u-sh), inset 0 1px 0 var(--u-hi), inset 0 -1px 0 var(--u-hl);' + bf('blur(26px) saturate(185%)'))
  push('}')
  push('.dss-dash-top { ' + FX + 'justify-content: space-between; gap: 6px; margin-bottom: 8px; }')
  push('.dss-dash-right { ' + FX + 'gap: 8px; }')
  push('.dss-tech-badge { display: inline-flex; align-items: center; gap: 5px; font: 600 9.5px/1 ' + MONO_STACK + '; letter-spacing: 0.08em; color: var(--u-t3); padding: 4px 7px; border-radius: 999px; ' + C + ' }')
  push('.dss-live-dot { width: 6px; height: 6px; border-radius: 999px; background: var(--u-at); box-shadow: 0 0 8px var(--u-at); }')
  push('.dss-dash-pills { display: flex; gap: 3px; padding: 2px; border-radius: 8px; background: var(--u-h); ' + B + ' }')
  push('.dss-dash-pill { cursor: pointer; border: none; ' + TR + 'color: var(--u-t2); padding: 3px 9px; border-radius: 6px; font-size: 11.5px; }')
  push('.dss-dash-pill[data-active="true"] { background: ' + alpha(seed.surface1, dark ? 92 : 95) + '; color: var(--u-t); font-weight: 600; box-shadow: inset 0 1px 0 var(--u-hi); }')
  push('.dss-dash-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 9px; }')
  push('.dss-stat { padding: 7px 10px; border-radius: 10px; ' + C + 'box-shadow: inset 0 1px 0 var(--u-hi); }')
  push('.dss-stat-click { cursor: pointer; transition: border-color 180ms ease; }')
  push('.dss-stat-label { font-size: 10.5px; color: var(--u-t3); margin-bottom: 2px; }')
  push('.dss-stat-val { font-size: 16px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: var(--u-t); }')
  push('.dss-stat-val-sm { font-size: 12.5px; font-weight: 600; line-height: 1.3; color: var(--u-at); margin-top: 2px; ' + EL + ' }')
  push('.dss-stat-sub { font-size: 10px; color: var(--u-t3); margin-top: 1px; }')

  push('.dss-heat-head { ' + FX + 'justify-content: space-between; font-size: 10.5px; color: var(--u-t3); margin-bottom: 4px; gap: 6px; }')
  push('.dss-heat-info { color: var(--u-t2); font-variant-numeric: tabular-nums; ' + EL + ' }')
  push('.dss-heat-legend { ' + FX + 'gap: 3px; flex: none; }')
  push('.dss-heat-cal { display: grid; gap: 3px; justify-content: center; }')
  push('.dss-heat-months { display: grid; grid-template-columns: repeat(18, 11px); gap: 3px; padding-left: 18px; font-size: 9.5px; color: var(--u-t3); line-height: 1.1; }')
  push('.dss-heat-m { white-space: nowrap; }')
  push('.dss-heat-body { display: flex; align-items: flex-start; gap: 5px; }')
  push('.dss-heat-days { display: grid; grid-template-rows: repeat(7, 11px); gap: 3px; width: 13px; font-size: 9px; line-height: 11px; color: var(--u-t3); text-align: right; }')
  push('.dss-heat-grid { display: grid; grid-template-rows: repeat(7, 11px); grid-auto-columns: 11px; grid-auto-flow: column; gap: 3px; }')
  push('.dss-heat-cell { width: 11px; height: 11px; border-radius: 2.5px; background: ' + alpha(seed.accentFill, dark ? 11 : 10) + '; border: 1px solid ' + alpha(seed.accentText, 8) + '; cursor: pointer; transition: transform 120ms ease, border-color 120ms ease; }')
  push('.dss-heat-cell:hover { transform: scale(1.22); border-color: var(--u-at); z-index: 1; }')
  push('.dss-heat-cell[data-lv="1"] { background: ' + alpha(seed.accentFill, 38) + '; }')
  push('.dss-heat-cell[data-lv="2"] { background: ' + alpha(seed.accentFill, 62) + '; }')
  push('.dss-heat-cell[data-lv="3"] { background: ' + alpha(seed.accentText, 84) + '; }')
  push('.dss-heat-cell[data-lv="4"] { background: ' + seed.accentText + '; box-shadow: 0 0 7px ' + alpha(seed.accentText, 70) + '; }')
  push('.dss-heat-cell[data-today="true"] { border-color: ' + (dark ? '#EFF9FF' : seed.accentFill) + '; box-shadow: 0 0 0 1px ' + alpha(dark ? '#EFF9FF' : seed.accentFill, 65) + '; }')
  push('.dss-heat-cell[data-pin="true"] { border-color: #38BDF8; transform: scale(1.16); }')
  push('.dss-heat-cell[data-future="true"] { opacity: 0.2; pointer-events: none; }')
  push('.dss-heat-swatch { width: 9px; height: 9px; border-radius: 2px; display: inline-block; cursor: default; }')

  push('.dss-hub-pane { display: grid; gap: 7px; }')
  push('.dss-hub-input-row { display: flex; gap: 6px; }')
  push('.dss-hub-input { flex: 1; min-width: 0; padding: 6px 9px; border-radius: 8px; ' + C + 'color: var(--u-t); font-size: 12px; outline: none; }')
  push('.dss-hub-input:focus { border-color: var(--u-at); }')
  push('.dss-hub-add { flex: none; width: 32px; padding: 5px 0; }')
  push('.dss-todo-list { display: grid; gap: 5px; max-height: 126px; overflow-y: auto; }')
  push('.dss-todo-item { ' + FX + 'gap: 7px; padding: 5px 8px; border-radius: 8px; ' + C + 'font-size: 12px; }')
  push('.dss-todo-item[data-done="true"] .dss-todo-txt { text-decoration: line-through; color: var(--u-t3); }')
  push('.dss-todo-check { width: 16px; height: 16px; border-radius: 5px; ' + B + TR + 'color: var(--u-at); font-size: 11px; display: grid; place-items: center; cursor: pointer; padding: 0; flex: none; }')
  push('.dss-todo-txt { flex: 1; min-width: 0; ' + EL + ' }')
  push('.dss-todo-del { border: none; ' + TR + 'color: var(--u-t3); cursor: pointer; font-size: 13px; padding: 0 3px; line-height: 1; }')
  push('.dss-todo-del:hover { color: #f87171; }')
  push('.dss-hub-foot { ' + FX + 'justify-content: space-between; font-size: 11px; color: var(--u-t3); }')
  push('.dss-hub-link { border: none; ' + TR + 'color: var(--u-at); cursor: pointer; font-size: 11px; padding: 0; }')

  push('.dss-pomo { display: grid; gap: 8px; text-align: center; padding: 4px 0; }')
  push('.dss-pomo-modes { display: flex; justify-content: center; gap: 4px; }')
  push('.dss-pomo-time { font: 700 32px/1.1 ' + MONO_STACK + '; letter-spacing: 0.04em; color: var(--u-t); text-shadow: 0 0 18px ' + alpha(seed.accentText, 38) + '; }')
  push('.dss-pomo-bar { height: 5px; border-radius: 999px; background: var(--u-h); overflow: hidden; }')
  push('.dss-pomo-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, ' + seed.accentFill + ', #38BDF8); transition: width 400ms ease; }')

  push('.dss-prompt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; max-height: 126px; overflow-y: auto; }')
  push('.dss-prompt-chip { ' + FX + 'gap: 4px; padding: 5px 8px; border-radius: 9px; ' + C + ' }')
  push('.dss-prompt-go { flex: 1; min-width: 0; border: none; ' + TR + 'color: var(--u-t); font-size: 11.5px; text-align: left; cursor: pointer; padding: 0; ' + EL + ' }')

  push('.dss-ws-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }')
  push('.dss-ws-item { padding: 6px 9px; border-radius: 9px; ' + C + 'font-size: 11.5px; color: var(--u-t2); text-align: left; cursor: pointer; ' + EL + ' }')
  push('.dss-key-list { display: grid; gap: 5px; }')
  push('.dss-key-row { ' + FX + 'justify-content: space-between; padding: 5px 9px; border-radius: 9px; ' + C + 'font-size: 11.5px; color: var(--u-t2); }')
  push('.dss-dash-mini-wrap { position: fixed; z-index: 900; pointer-events: auto; }')
  push('.dss-dash-mini { height: 28px; padding: 0 11px; border-radius: 999px; ' + B + 'background: ' + panelBg + '; color: var(--u-t2); font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--u-sh);' + bf('blur(16px)') + ' }')

  // —— 高定蓝宝石光学雕花（多色标棱镜色散 + 轻透晶膜 + 四芒星芒呼吸 + 双轨流光）——
  push('.dss-ornament-layer { position: fixed; inset: 0; z-index: 880; ' + PN + '--o-hi: ' + (dark ? '#EFF9FF' : '#1D4ED8') + '; --o-c1: ' + (dark ? '#38BDF8' : '#0284C7') + '; --o-c2: var(--u-at); --o-c3: ' + (dark ? '#A5B4FC' : '#6366F1') + '; }')
  push('.dss-wing { position: fixed; ' + PN + 'color: var(--u-at); opacity: ' + (dark ? '0.86' : '0.74') + '; filter: drop-shadow(0 0 5px ' + alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 34 : 22) + '); transition: transform 320ms ' + EASE + ', opacity 320ms ease, filter 320ms ease; }')
  push('.dss-wing[data-focused="true"] { opacity: 1; filter: drop-shadow(0 0 11px ' + alpha(dark ? '#38BDF8' : seed.accentText, dark ? 68 : 48) + '); }')
  push('.dss-wing[data-side="left"][data-focused="true"] { transform: translateX(-4px) translateY(-2px); }')
  push('.dss-wing[data-side="right"][data-focused="true"] { transform: translateX(4px) translateY(-2px); }')
  push('.dss-crown { position: fixed; ' + PN + 'color: var(--u-at); opacity: ' + (dark ? '0.84' : '0.72') + '; filter: drop-shadow(0 0 4px ' + alpha(dark ? '#38BDF8' : seed.accentFill, dark ? 28 : 18) + '); transition: opacity 280ms ease, filter 280ms ease; }')
  push('.dss-crown[data-focused="true"] { opacity: 1; filter: drop-shadow(0 0 9px ' + alpha(dark ? '#38BDF8' : seed.accentText, dark ? 64 : 44) + '); }')
  push('.dss-facet-rail { position: fixed; ' + PN + 'color: var(--u-at); opacity: ' + (dark ? '0.56' : '0.48') + '; transition: opacity 340ms ease, filter 340ms ease; }')
  push('.dss-facet-rail[data-focused="true"] { opacity: ' + (dark ? '0.82' : '0.72') + '; filter: drop-shadow(0 0 8px ' + alpha(dark ? '#38BDF8' : seed.accentText, dark ? 44 : 32) + '); }')
  push('.dss-filigree-pulse { stroke-dasharray: 28 220; stroke-dashoffset: 248; opacity: 0; }')
  if (timing.animated) {
    push('@keyframes dss-pulse-flow { 0% { stroke-dashoffset: 248; opacity: 0; } 14% { opacity: 0.88; } 68% { opacity: 0.52; } 100% { stroke-dashoffset: 0; opacity: 0; } }')
    push('@keyframes dss-twinkle { 0%, 100% { opacity: 0.55; transform: scale(0.86); } 50% { opacity: 1; transform: scale(1.12); } }')
    push('.dss-filigree-pulse { animation: dss-pulse-flow 7.2s cubic-bezier(0.37, 0, 0.63, 1) infinite; }')
    push('.dss-pulse-2 { animation-delay: -3.3s; }')
    push('.dss-star-twinkle, .dss-star-twinkle-2 { transform-box: fill-box; transform-origin: center; animation: dss-twinkle 4.6s ease-in-out infinite; }')
    push('.dss-star-twinkle-2 { animation-duration: 6.4s; animation-delay: -2.1s; }')
  }
  push('.dss-frame-corner { position: fixed; ' + PN + 'color: var(--u-at); opacity: ' + (dark ? '0.26' : '0.28') + '; }')

  // 输入框上沿联动主角（dsh-pet 透明视频双槽无缝切换）+ 迷你蓝宝石贴身双宠
  push('.dss-companions { position: fixed; z-index: 950; height: 108px; ' + PN + 'overflow: visible; }')
  push('.dss-sprite-btn { position: absolute; left: 0; top: 0; pointer-events: auto; cursor: grab; touch-action: none; user-select: none; border: none; background: transparent; padding: 0; height: 108px; display: flex; align-items: flex-end; justify-content: center; will-change: transform; filter: drop-shadow(0 5px 10px rgba(2, 10, 28, 0.42)); }')
  push('.dss-sprite-btn[data-role="hero"] { width: 100px; z-index: 2; }')
  push('.dss-sprite-btn[data-role="pet"] { width: 48px; z-index: 1; image-rendering: pixelated; }')
  push('.dss-sprite-btn[data-bridge="native"] { image-rendering: pixelated; }')
  push('.dss-sprite-btn:hover { filter: drop-shadow(0 8px 14px ' + alpha(seed.accentText, 58) + '); }')
  push('.dss-sprite-btn[data-dragging="true"] { cursor: grabbing; z-index: 5; filter: drop-shadow(0 18px 20px rgba(2, 10, 28, 0.56)); }')
  push('.dss-sprite-body { display: grid; place-items: end center; transform-origin: center bottom; will-change: transform; }')
  push('.dss-hero-stage { position: relative; width: 100px; height: 108px; display: flex; align-items: flex-end; justify-content: center; overflow: visible; }')
  push('.dss-hero-vid { position: absolute; left: 50%; bottom: -4px; width: 192px; height: 108px; transform: translateX(-50%); object-fit: contain; pointer-events: none; transition: opacity 90ms ease; }')
  push('.dss-sprite-tip { position: absolute; bottom: 112px; left: 50%; transform: translateX(-50%); white-space: nowrap; padding: 4px 10px; border-radius: 9px; background: var(--u-bg); ' + B + 'color: var(--u-t); font-size: 11.5px; box-shadow: var(--u-sh); ' + PN + ' }')
  push('.dss-sprite-btn[data-role="pet"] .dss-sprite-tip { bottom: 56px; font-size: 10.5px; padding: 2px 7px; }')
  push('.dss-pet-ripple { position: absolute; bottom: -2px; width: 72px; height: 18px; border-radius: 999px; border: 2px solid var(--u-at); box-shadow: 0 0 14px ' + alpha(seed.accentText, 68) + '; ' + PN + 'animation: dss-ripple-out 580ms cubic-bezier(0.16, 1, 0.3, 1) forwards; }')
  push('@keyframes dss-ripple-out { 0% { opacity: 0.92; transform: translateX(-50%) scale(0.32); } 100% { opacity: 0; transform: translateX(-50%) scale(1.7); } }')

  // 通用控件
  push('.dss-settings { display: grid; gap: 12px; max-width: 680px; }')
  push('.dss-group { display: grid; gap: 8px; padding: 11px; border-radius: 12px; ' + C + 'box-shadow: inset 0 1px 0 var(--u-hi); }')
  push('.dss-group-title { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--u-t3); }')
  push('.dss-theme-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }')
  push('.dss-theme-card { cursor: pointer; ' + B + 'border-radius: 10px; padding: 7px 9px; ' + TR + 'color: var(--u-t); text-align: left; ' + FX + 'gap: 8px; transition: border-color ' + timing.micro + ' ease, background-color ' + timing.micro + ' ease; }')
  push('.dss-theme-card:hover { background: var(--u-h); }')
  push('.dss-theme-card[data-active="true"] { border-color: var(--u-at); background: ' + alpha(seed.accentFill, 16) + '; }')
  push('.dss-swatch-orb { width: 18px; height: 18px; border-radius: 999px; flex: none; border: 1px solid rgba(255, 255, 255, 0.34); }')
  push('.dss-theme-name { font-size: 12px; font-weight: 500; ' + EL + ' }')

  push('.dss-accent-row { display: flex; flex-wrap: wrap; gap: 6px; }')
  push('.dss-accent-chip { cursor: pointer; display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 999px; ' + B + TR + 'color: var(--u-t2); font-size: 11.5px; }')
  push('.dss-accent-chip:hover { background: var(--u-h); color: var(--u-t); }')
  push('.dss-accent-chip[data-active="true"] { border-color: var(--u-at); color: var(--u-t); background: ' + alpha(seed.accentFill, 16) + '; }')
  push('.dss-dot { width: 8px; height: 8px; border-radius: 999px; flex: none; }')

  push('.dss-seg { display: flex; flex-wrap: wrap; gap: 5px; }')
  push('.dss-seg-btn { cursor: pointer; flex: 1 1 auto; padding: 5px 8px; border-radius: 8px; font-size: 11.5px; ' + B + TR + 'color: var(--u-t2); text-align: center; }')
  push('.dss-seg-btn:hover { background: var(--u-h); color: var(--u-t); }')
  push('.dss-seg-btn[data-active="true"] { border-color: var(--u-at); background: var(--u-a); color: var(--u-oa); font-weight: 500; }')

  push('.dss-row { ' + FX + 'justify-content: space-between; gap: 10px; padding: 3px 0; }')
  push('.dss-row-label { font-size: 12px; color: var(--u-t2); }')
  push('.dss-switch { cursor: pointer; width: 34px; height: 19px; border-radius: 999px; ' + B + 'background: var(--u-h); position: relative; padding: 0; flex: none; transition: background-color ' + timing.micro + ' ease, border-color ' + timing.micro + ' ease; }')
  push('.dss-switch[data-on="true"] { background: var(--u-a); border-color: var(--u-a); }')
  push('.dss-switch-knob { position: absolute; top: 2px; left: 2px; width: 13px; height: 13px; border-radius: 999px; background: #fff; transition: transform ' + timing.micro + ' ' + EASE + '; }')
  push('.dss-switch[data-on="true"] .dss-switch-knob { transform: translateX(15px); }')

  push('.dss-slider-row { display: grid; gap: 3px; }')
  push('.dss-slider-head { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--u-t2); }')
  push('.dss-range { width: 100%; accent-color: var(--u-a); cursor: pointer; }')

  push('.dss-btn-row { display: flex; flex-wrap: wrap; gap: 7px; }')
  push('.dss-btn { cursor: pointer; flex: 1 1 auto; padding: 6px 10px; border-radius: 9px; font-size: 12px; font-weight: 500; ' + B + 'background: var(--u-h); color: var(--u-t); text-align: center; }')
  push('.dss-btn-primary { background: var(--u-a); border-color: var(--u-a); color: var(--u-oa); }')
  push('.dss-btn-danger { color: #f87171; border-color: rgba(248, 113, 113, 0.35); background: rgba(248, 113, 113, 0.08); }')
  push('.dss-notice { font-size: 11.5px; color: var(--u-t3); padding: 6px 9px; border-radius: 8px; background: var(--u-h); }')
  push('.dss-warn { color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.32); background: rgba(245, 158, 11, 0.08); }')
  push('.dss-file-input { display: none; }')

  return finCss(out, '')
}
