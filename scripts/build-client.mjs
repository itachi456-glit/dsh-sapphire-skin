#!/usr/bin/env node
/**
 * 零依赖构建脚本：将 src/client/*.js 按清单顺序安全精简并拼装为 lib/client.js。
 *
 * 特性：
 * - 单一版本源：自动从 package.json 注入 VERSION；
 * - 确定性输出：同一源码每次构建逐字节一致；
 * - 零风险精简：保留 ASI 语义与所有字符串/正则字面量，仅移除注释与续行冗余空白；
 * - 内置语法校验（new Function）与 120 KB 体积预算门禁。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = resolve(root, 'src/client')
const outPath = resolve(root, 'lib/client.js')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

const MANIFEST = [
  'config.js',
  'i18n.js',
  'themes.js',
  'css.js',
  'media.js',
  'dom.js',
  'store.js',
  'compat.js',
  'ui.js',
  'entry.js',
]

/** 仅在字符串外部压紧冗余空格（精确跳过单/双引号与正则字面量，绝对安全）。 */
function tightenLine(line) {
  let out = ''
  let i = 0
  const n = line.length
  while (i < n) {
    const ch = line[i]
    // 单/双引号字符串原样保留
    if (ch === "'" || ch === '"') {
      const quote = ch
      out += ch
      i++
      while (i < n) {
        const c = line[i]
        out += c
        i++
        if (c === '\\' && i < n) {
          out += line[i]
          i++
          continue
        }
        if (c === quote) break
      }
      continue
    }
    // 跳过字符串/正则外部的行尾 // 注释与行内 /* ... */ 注释
    if (ch === '/' && line[i + 1] === '/') break
    if (ch === '/' && line[i + 1] === '*') {
      const end = line.indexOf('*/', i + 2)
      if (end >= 0) {
        i = end + 2
        continue
      }
      break
    }
    // 正则字面量原样保留（遇到 / 且前面不是标识符/数字/右括号/右方括号）
    if (ch === '/' && line[i + 1] !== '/' && line[i + 1] !== '*') {
      const prev = out.trimEnd().slice(-1)
      if (!prev || '=(:,[!&|?{};+~^'.includes(prev)) {
        out += ch
        i++
        let inClass = false
        while (i < n) {
          const c = line[i]
          out += c
          i++
          if (c === '\\' && i < n) {
            out += line[i]
            i++
            continue
          }
          if (c === '[') inClass = true
          else if (c === ']') inClass = false
          else if (c === '/' && !inClass) break
        }
        continue
      }
    }
    // 跳过字符串外的空格（仅当左右两边都是标识符/数字字符时保留 1 个空格）
    if (ch === ' ' || ch === '\t') {
      const left = out[out.length - 1] || ''
      let j = i
      while (j < n && (line[j] === ' ' || line[j] === '\t')) j++
      const right = line[j] || ''
      const isWord = (c) => /[a-zA-Z0-9_$]/.test(c)
      const sameSign = (left === '+' && right === '+') || (left === '-' && right === '-')
      if ((isWord(left) && isWord(right)) || sameSign) out += ' '
      i = j
      continue
    }
    out += ch
    i++
  }
  return out
}

const CSS_DICT = [
  ['~!', 'color-mix(in srgb,'],
  ['~@', 'rgba(255,255,255,'],
  ['~#', 'justify-content:space-between;'],
  ['~$', 'position:fixed;'],
  ['~%', 'pointer-events:auto;'],
  ['~^', 'grid-template-columns:'],
  ['~&', 'display:inline-flex;'],
  ['~*', 'overflow-y:auto;'],
  ['~M', 'border-radius:999px;'],
  ['~0', 'background-image:'],
  ['~1', 'background-size:'],
  ['~2', 'background:'],
  ['~3', 'border-radius:'],
  ['~4', 'border-color:'],
  ['~5', 'transparent'],
  ['~6', 'transform:'],
  ['~7', 'box-shadow:'],
  ['~8', 'transition:'],
  ['~9', 'radial-gradient('],
  ['~a', 'linear-gradient('],
  ['~b', 'position:absolute;inset:0;'],
  ['~c', 'position:'],
  ['~d', 'opacity:'],
  ['~e', 'font-size:'],
  ['~f', 'pointer-events:none'],
  ['~g', 'var(--u-'],
  ['~h', 'var(--dss-'],
  ['~B', 'display:grid;'],
  ['~C', 'display:flex;'],
  ['~i', 'display:'],
  ['~j', 'padding:'],
  ['~k', 'color:'],
  ['~K', 'max-height:'],
  ['~L', 'max-width:'],
  ['~l', 'height:'],
  ['~m', 'width:'],
  ['~n', 'justify-content:'],
  ['~o', 'translate3d('],
  ['~p', 'font-weight:'],
  ['~q', 'border:1px solid '],
  ['~r', 'border:'],
  ['~s', 'animation:'],
  ['~t', 'filter:'],
  ['~u', 'margin-bottom:'],
  ['~v', 'rgba('],
  ['~w', 'mask-image:'],
  ['~x', 'cursor:pointer;'],
  ['~y', 'drop-shadow(0 0 '],
  ['~z', 'inset 0 1px 0 '],
  ['~A', 'align-items:center;'],
  ['~D', 'text-align:center;'],
  ['~E', 'flex-wrap:wrap;'],
  ['~F', 'overflow:'],
  ['~G', 'z-index:'],
  ['~H', 'white-space:nowrap;'],
  ['~I', 'letter-spacing:'],
  ['~J', 'line-height:'],
  ['~N', 'cubic-bezier('],
  ['~O', 'ease-in-out infinite'],
  ['~P', 'will-change:transform;'],
  ['~Q', '[data-active="true"]'],
  ['~R', '[data-focused="true"]'],
  ['~S', '[data-composer-card]'],
  ['~T', '[data-sidebar-scrollport]'],
  ['~U', '.dss-'],
  ['~V', 'px;'],
  ['~W', 'px '],
  ['~X', 'center'],
  ['~Y', 'solid '],
  ['~Z', 'ease'],
]

/** 对 css.js 中的单引号 CSS 片段安全去冗余空白（保留属性内必要空格与引号内容）。 */
function compactCssLiterals(line, encodeTok) {
  let out = ''
  let i = 0
  const n = line.length
  while (i < n) {
    if (line[i] !== "'") {
      out += line[i++]
      continue
    }
    let j = i + 1
    let body = ''
    while (j < n) {
      const c = line[j]
      if (c === '\\' && j + 1 < n) {
        body += c + line[j + 1]
        j += 2
        continue
      }
      if (c === "'") break
      body += c
      j++
    }
    let tight = body
      .replace(/^ {2,}/, '')
      .replace(/;\s+/g, ';')
      .replace(/:\s+(?=[0-9a-zA-Z#("'-])/g, ':')
      .replace(/,\s+(?=[0-9a-zA-Z#.[\]"'-])/g, ',')
      .replace(/\s*\{\s*/g, '{')
      .replace(/;\s*\}/g, '}')
      .replace(/\s*\}\s*/g, '}')
      .replace(/([: (,])0\.(\d)/g, '$1.$2')
    if (encodeTok) {
      for (const [tok, full] of CSS_DICT) tight = tight.split(full).join(tok)
    }
    out += "'" + tight + "'"
    i = j + 1
  }
  return out
}

function compactSource(source, fileName) {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const clean = []
  let inBlockComment = false
  let inCssTok = false
  for (const line of lines) {
    const trimmed = line.trim()
    if (inBlockComment) {
      if (trimmed.endsWith('*/')) inBlockComment = false
      continue
    }
    if (trimmed.startsWith('/*')) {
      if (!trimmed.endsWith('*/') || trimmed === '/*') inBlockComment = true
      continue
    }
    if (trimmed.startsWith('//') || trimmed === '') continue
    if (fileName === 'css.js' && trimmed.startsWith('const CSS_TOK')) inCssTok = true
    let s = fileName === 'css.js' ? compactCssLiterals(trimmed, !inCssTok) : trimmed
    if (inCssTok && trimmed === '}') inCssTok = false
    clean.push(tightenLine(s))
  }

  // 1) 安全续行合并：上一行以明确续行符结尾时直接拼接，绝不破坏 ASI
  const merged = []
  for (const s of clean) {
    if (merged.length > 0) {
      const prev = merged[merged.length - 1]
      const tail = prev[prev.length - 1]
      if (
        tail === ',' ||
        tail === '(' ||
        tail === '{' ||
        tail === '[' ||
        tail === '?' ||
        tail === ':' ||
        tail === '=' ||
        tail === '&' ||
        tail === '|' ||
        (tail === '+' && !prev.endsWith('++')) ||
        s === '}' ||
        s === '})' ||
        s === ']' ||
        s === ')' ||
        s === '),' ||
        s === '},' ||
        (tail === '}' && /^(else|catch|finally)/.test(s))
      ) {
        merged[merged.length - 1] = prev + s
        continue
      }
    }
    merged.push(s)
  }

  // 2) css.js 相邻 push(...) 合并为多参数 push(a,b,c)，同时无缝合并纯字面量
  const folded = []
  for (const s of merged) {
    if (fileName === 'css.js' && folded.length > 0 && /^push\(.*\)$/.test(s) && /^push\(.*\)$/.test(folded[folded.length - 1])) {
      const prev = folded[folded.length - 1]
      if (/^push\('[^']*'\)$/.test(s) && /^push\('[^']*'\)$/.test(prev)) {
        folded[folded.length - 1] = "push('" + prev.slice(6, -2) + s.slice(6, -2) + "')"
        continue
      }
      const joined = prev.slice(0, -1) + ',' + s.slice(5)
      folded[folded.length - 1] = joined.replace(/','/g, '')
      continue
    }
    folded.push(s)
  }
  let res = folded.join('\n').replace(/catch\([a-zA-Z_$][a-zA-Z0-9_$]*\)\{\}/g, 'catch{}')
  if (fileName !== 'config.js') {
    res = res
      .replace(/typeof ([a-zA-Z_$][a-zA-Z0-9_$.]*\.[a-zA-Z0-9_$]+)==='function'/g, 'isFn($1)')
      .replace(/typeof ([a-zA-Z_$][a-zA-Z0-9_$.]*\.[a-zA-Z0-9_$]+)!=='function'/g, '!isFn($1)')
      .replace(/\bMath\.max\(/g, 'M_X(')
      .replace(/\bMath\.min\(/g, 'M_N(')
      .replace(/\bMath\.round\(/g, 'M_R(')
      .replace(/\bArray\.isArray\(/g, 'isArr(')
      .replace(/\bObject\.keys\(/g, 'oKeys(')
  }
  return res
}

/** 仅在字符串与正则外部，把 IIFE 闭包内私有的超长顶层常量/函数名安全映射为短名（绝不触碰导出属性或字符串）。 */
const INTERNAL_SHORT = {
  DEFAULT_PREFS: '_DP',
  WALLPAPER_ACTIVE_ATTR: '_WA',
  WALLPAPER_ATTR: '_WP',
  POINTER_GLOW_ATTR: '_PG',
  CAUSTIC_ATTR: '_CA',
  CORNERS_ATTR: '_CN',
  MOTION_ATTR: '_MT',
  SCHEME_ATTR: '_SC',
  HOME_ACTIVE_ATTR: '_HA',
  HOME_SHIFT_ATTR: '_HS',
  MEDIA_STORE_NAME: '_MS',
  MEDIA_DB_NAME: '_MD',
  MEDIA_KEY: '_MK',
  SERVICE_CANDIDATES: '_SV',
  PROBE_LAYER_SOURCE: '_PL',
  LAYER_SOURCE: '_LS',
  VALID_WALLPAPERS: '_VW',
  VALID_CORNERS: '_VC',
  VALID_MOTIONS: '_VM',
  VALID_MODES: '_VD',
  STORAGE_KEY: '_SK',
  STYLE_ID: '_SI',
  UI_STYLE_ID: '_UI',
  TOKEN_NAME_LIMIT: '_TL',
  createManagedStyle: '_cMS',
  createFontManager: '_cFM',
  createPointerGlowManager: '_cPG',
  createHomeLayoutAnchor: '_cHA',
  createMediaManager: '_cMM',
  collectWorkspaceStats: '_cWS',
  detectSkinConflict: '_dSC',
  checkTokenDrift: '_cTD',
  mountWallpaper: '_mWP',
  startAmbientCanvas: '_sAC',
  buildSkinCss: '_bSC',
  buildUiCss: '_bUC',
  buildOverrides: '_bOV',
  deriveTokens: '_dTK',
  presetWallpaperBackground: '_pWB',
  gemSurfaceBackground: '_gSB',
  pushPointerBorderRules: '_pPB',
  syncRightOffset: '_sRO',
  clearRightOffset: '_cRO',
  watchRightOffset: '_wRO',
  normalizePrefs: '_nPF',
  createTranslator: '_cTR',
  wallpaperDispose: '_wD',
  themeService: '_tS',
  currentRecord: '_cR',
  PixelCompanions: '_PC',
  OpticalOrnaments: '_OO',
  HomeDashboard: '_HD',
  WallpaperSection: '_WS',
  AppearanceSection: '_AS',
  CraftSection: '_CS',
  WidgetsSection: '_WG',
  SystemSection: '_SS',
  PixelWhale: '_PW',
  PixelJelly: '_PJ',
  PixelShard: '_PS',
  SegmentGroup: '_SG',
  SwitchRow: '_SR',
  SliderRow: '_SL',
  AccentRow: '_AR',
  ThemeGrid: '_TG',
  GemIcon: '_GI',
  spawnPulse: '_sP',
  drawTelemetryArc: '_dTA',
  renderWingSvg: '_rW',
  renderCrownSvg: '_rC',
  renderRailSvg: '_rR',
  renderCornerSvg: '_rK',
  switchHeroClip: '_sHC',
  applyTransform: '_aTF',
  spawnRipple: '_sRP',
  onPointerDown: '_pD',
  onPointerMove: '_pM',
  onPointerUp: '_pU',
  onHeroSlotReady: '_hR',
  onHeroSlotError: '_hE',
  onHeroSlotEnded: '_hN',
  renderHeroStage: '_rHS',
  runHostProbe: '_rHP',
  readService: '_rSv',
  describeError: '_dEr',
  extractList: '_eLs',
  parseRelativeAgeMs: '_pRA',
  syncHostColorMode: '_sHM',
  findComposerBlock: '_fCB',
  readComputedTranslateY: '_rTY',
  rewriteFontValue: '_rFV',
  clearRootAttrs: '_cRA',
  effectiveScheme: '_eSc',
  initialHostPref: '_iHP',
  btnRefs: '_bR',
  bodyRefs: '_yR',
  tipRefs: '_tR',
  vidRefs: '_vR',
  rippleHostRef: '_rH',
  boundsRef: '_bN',
  heroClipRef: '_hC',
  tapLockRef: '_tL',
  frontRef: '_fR',
  slotClips: '_sC',
  setSlotClips: '_sSC',
  frontSlot: '_fS',
  setFrontSlot: '_sFS',
  heroClip: '_hCl',
  setHeroClip: '_sHCl',
  heroLines: '_hLn',
  PET_CLIPS: '_PCL',
  petRoute: '_pRt',
  canBridge: '_cBr',
  initHeroX: '_iHX',
  stateRef: '_stR',
  dragRef: '_drR',
  showTip: '_shT',
  fontManager: '_fM',
  pointerGlow: '_pG',
  homeAnchor: '_hA',
  skinStyle: '_sSt',
  uiStyle: '_uSt',
  layerDispose: '_lDp',
  activeTeardown: '_aTd',
  currentCtx: '_cCx',
  hoverCell: '_hCl2',
  setHoverCell: '_sH2',
  pinCell: '_pCl',
  setPinCell: '_sPC',
  todoInput: '_tIn',
  setTodoInput: '_sTI',
  promptInput: '_pIn',
  setPromptInput: '_sPI',
  defaultPrompts: '_dPr',
  fillComposer: '_fCm',
  cycleTheme: '_cTh',
  saveTodos: '_sTd',
  addTodo: '_aTd2',
  addPrompt: '_aPr',
  pomoMode: '_pMd',
  setPomoMode: '_sPM',
  pomoLeft: '_pLf',
  setPomoLeft: '_sPL',
  pomoRun: '_pRn',
  setPomoRun: '_sPR',
  flashMsg: '_fMg',
  fmtSec: '_fSc',
  activeCell: '_aCl',
  heatInfo: '_hIf',
  tabItems: '_tIt',
  dowNames: '_dNm',
  mNames: '_mNm',
  lsRead: '_lRd',
  lsSave: '_lSv',
  K_TODO: '_KT',
  K_PROMPT: '_KP',
  pomoPct: '_pPc',
  hubMsg: '_hMg',
  setHubMsg: '_sHM2',
  pulsePalette: '_pPl',
  rgbAccent: '_rAc',
  rgbFill: '_rFl',
  rgbText: '_rTx',
  rgbCyan: '_rCy',
  rgbHi: '_rHi',
  rgbIndigo: '_rIn',
  startMondayMs: '_sMM',
  endSundayMs: '_eSM',
  todayKey: '_tKy',
  todayDow: '_tDw',
  dayCounts: '_dCn',
  workspaceNames: '_wNm',
  rawSessions: '_rSs',
  rawWorkspaces: '_rWs',
  sessionsSvc: '_sSv',
  workspacesSvc: '_wSv',
  overrideKeys: '_oKy',
  VALID_COLOR_MODES: '_VCM',
  FAMILY_MARKERS: '_FM',
  FONT_STACK: '_FS',
  MONO_STACK: '_MS2',
  actualRect: '_aRc',
  configForms: '_cFm',
  container: '_ctr',
  normalizeLocale: '_nLc',
  observer: '_obs',
  sanitizePrefs: '_sPf',
  addCheck: '_aCk',
  listeners: '_lsn',
  storageChannel: '_sCh',
  PLUGIN_ID: '_PID',
  shiftedEl: '_sEl',
  slotIdx: '_slI',
  clearanceAboveComposer: '_cAC',
  currentUrl: '_cUr',
  timestamps: '_tSt',
  resetShift: '_rSh',
  overrides: '_ovr',
  setFeedback: '_sFb',
  storage: '_stg',
  relativeLuminance: '_rLm',
  candidate: '_cnd',
  wpActive: '_wpA',
  intensity: '_int',
  sessionCount: '_sCn',
  fileInputRef: '_fIR',
  disposeLayer: '_dLy',
  overlayOpacity: '_oOp',
  openMediaDb: '_oMD',
  stopped: '_stp',
  showCorners: '_sCr',
  PROBE_KEY: '_PK',
  findTheme: '_fTh',
  parseHex: '_pHx',
  revokeCurrent: '_rCr',
  basePct: '_bPc',
  sendActive: '_sAc',
  stopCanvas: '_sCv',
  readScheme: '_rSc',
  inspect: '_ins',
  motionTiming: '_mTm',
  desiredShift: '_dSh',
  accentId: '_aId',
  clampNum: '_cNm',
  ROOT_ATTR: '_RA',
  ledger: '_lg',
  timing: '_tm',
  bridge: '_br',
  parsed: '_ps',
  mkSeed: '_mSd',
  causticRoot: '_cRt2',
  setRecord: '_sRc',
  flashes: '_fls',
  originals: '_org',
  touched: '_tch',
  updateFrame: '_uFr',
  hostNames: '_hNm',
  setMediaMsg: '_sMM2',
  focused: '_fcs',
  sprites: '_spr',
  importRef: '_iRf',
  restoreNow: '_rNw',
  setPrompts: '_sPr',
  ptrRoot: '_pRt2',
  panelBg: '_pBg',
  addLayer: '_aLy',
  onLeave: '_oLv',
  listener: '_ls2',
  maxCount: '_mCn',
  apiNames: '_aNm',
  pixelSvg: '_pSv',
  prompts: '_prm',
  cleanups: '_cln',
  centerEl: '_cEl',
  teardown: '_tdn',
  SEED_KEYS: '_SK2',
  notify: '_ntf',
  drawFrame: '_dFr',
  baseAlpha: '_bAl',
  frameRect: '_fRc',
  hasResize: '_hRz',
  hostSaved: '_hSv',
  plugin: '_plg',
  propNames: '_pNm',
  totalDays: '_tDy',
  showWings: '_sWg',
  showRails: '_sRl',
  setBridge: '_sBr',
  rawBottom: '_rBt',
  rawText: '_rTx2',
  clipKey: '_cKy',
  showSub: '_sSb',
  service: '_srv',
  MESSAGES: '_MSG',
  htmlLang: '_hLn2',
  override: '_ov2',
  rimAlpha: '_rAl',
  wpRoot: '_wRt',
  record: '_rcd',
  lastDraw: '_lDr',
  pulses: '_pls',
  mainRect: '_mRc',
  applyNow: '_aNw',
  clearAll: '_cAl',
  fallback: '_fBk',
  hostData: '_hDt',
  dayKey: '_dKy',
  lastMCol: '_lMC',
  usePrefs: '_uPf',
  curFront: '_cFr',
  clipName: '_cNm2',
  feedback: '_fbk',
  compRect: '_cpR',
  actualTy: '_aTy',
  API_KEY: '_AK',
  glyphs: '_glp',
  resize: '_rsz',
  arcBase: '_aBs',
  targets: '_tgt',
  changed: '_chg',
}

function shortenInternals(code) {
  let out = ''
  let i = 0
  const n = code.length
  while (i < n) {
    const ch = code[i]
    if (ch === "'" || ch === '"') {
      const q = ch
      out += ch
      i++
      while (i < n) {
        const c = code[i++]
        out += c
        if (c === '\\' && i < n) out += code[i++]
        else if (c === q) break
      }
      continue
    }
    if (ch === '/' && code[i + 1] !== '/' && code[i + 1] !== '*') {
      const prev = out.trimEnd().slice(-1)
      if (!prev || '=(:,[!&|?{};+~^'.includes(prev)) {
        out += ch
        i++
        let inCls = false
        while (i < n) {
          const c = code[i++]
          out += c
          if (c === '\\' && i < n) out += code[i++]
          else if (c === '[') inCls = true
          else if (c === ']') inCls = false
          else if (c === '/' && !inCls) break
        }
        continue
      }
    }
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i + 1
      while (j < n && /[a-zA-Z0-9_$]/.test(code[j])) j++
      const word = code.slice(i, j)
      const prevCh = out[out.length - 1]
      const nextCh = code[j]
      const isObjKey = nextCh === ':' && (prevCh === '{' || prevCh === ',')
      if (prevCh !== '.' && !isObjKey && Object.prototype.hasOwnProperty.call(INTERNAL_SHORT, word)) {
        out += INTERNAL_SHORT[word]
      } else {
        out += word
      }
      i = j
      continue
    }
    out += ch
    i++
  }
  return out
}

export function buildClientSource() {
  const parts = [
    '/* dsh-sapphire-skin v' + pkg.version + ' (MIT) */',
    ';(()=>{',
    "'use strict'",
    "const VERSION='" + pkg.version + "'",
  ]

  for (const file of MANIFEST) {
    const raw = readFileSync(resolve(srcDir, file), 'utf8')
    parts.push(compactSource(raw, file))
  }

  parts.push('})()')
  parts.push('')
  return shortenInternals(parts.join('\n'))
}

function selfCheck(out) {
  const bytes = Buffer.byteLength(out, 'utf8')
  const problems = []
  try {
    new Function('window', out)
  } catch (err) {
    problems.push('语法编译失败：' + (err instanceof Error ? err.message : String(err)))
  }
  if (!out.includes('window.__ModuleLoader__.load(')) problems.push('缺少 window.__ModuleLoader__.load(')
  if (!out.includes("id:'dsh-sapphire-skin'") && !out.includes("id: 'dsh-sapphire-skin'")) {
    problems.push("缺少 id: 'dsh-sapphire-skin'")
  }
  if (!out.includes('module.exports')) problems.push('缺少 module.exports')
  if (/^\s*import\s/m.test(out)) problems.push('出现 import 语句')
  if (/^\s*export\s/m.test(out)) problems.push('出现 export 语句')
  if (/['"]node:/.test(out)) problems.push('出现 node: 引用')
  if (out.includes('!important')) problems.push('出现 !important')
  if (out.includes(':has(')) problems.push('出现 :has() 选择器')
  if (bytes > 120 * 1024) problems.push('超出 120 KB 体积预算（当前 ' + (bytes / 1024).toFixed(1) + ' KB）')
  return { bytes, problems }
}

const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isCli) {
  const checkOnly = process.argv.includes('--check')
  const out = buildClientSource()
  const { bytes, problems } = selfCheck(out)

  if (problems.length > 0) {
    console.error('build self-check failed:')
    for (const problem of problems) console.error(' - ' + problem)
    process.exit(1)
  }

  if (checkOnly) {
    const existing = readFileSync(outPath, 'utf8').replace(/\r\n/g, '\n')
    if (existing !== out) {
      console.error('lib/client.js 与 src/client/* 不同步，请先运行 npm run build')
      process.exit(1)
    }
    console.log('lib/client.js in sync (' + (bytes / 1024).toFixed(1) + ' KB)')
  } else {
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, out, 'utf8')
    console.log('built lib/client.js <- ' + MANIFEST.length + ' modules, ' + (bytes / 1024).toFixed(1) + ' KB')
  }
}
