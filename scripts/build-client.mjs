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
  'ocean.js',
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
  // 2.5) 安全合并相邻的单行 const/let 声明（前一行括号配平且无顶层分号时 const a=1\nconst b=2 -> const a=1,b=2）
  const isBalancedNoSemi = (str) => {
    let p = 0
    let b = 0
    let c = 0
    let q = ''
    for (let i = 0; i < str.length; i++) {
      const ch = str[i]
      if (q) {
        if (ch === '\\') i++
        else if (ch === q) q = ''
        continue
      }
      if (ch === "'" || ch === '"') {
        q = ch
        continue
      }
      if (ch === '(') p++
      else if (ch === ')') p--
      else if (ch === '[') b++
      else if (ch === ']') b--
      else if (ch === '{') c++
      else if (ch === '}') c--
      else if (ch === ';' && p === 0 && b === 0 && c === 0) return false
    }
    return !q && p === 0 && b === 0 && c === 0
  }
  const declMerged = []
  for (const s of folded) {
    if (declMerged.length > 0) {
      const prev = declMerged[declMerged.length - 1]
      const mPrev = prev.match(/^(const|let) /)
      const mCur = s.match(/^(const|let) /)
      if (mPrev && mCur && mPrev[1] === mCur[1] && isBalancedNoSemi(prev) && isBalancedNoSemi(s)) {
        declMerged[declMerged.length - 1] = prev + ',' + s.slice(mCur[0].length)
        continue
      }
    }
    declMerged.push(s)
  }
  let res = declMerged.join('\n').replace(/catch\([a-zA-Z_$][a-zA-Z0-9_$]*\)\{\}/g, 'catch{}')
  if (fileName !== 'config.js') {
    res = res
      .replace(/typeof ([a-zA-Z_$][a-zA-Z0-9_$.]*\.[a-zA-Z0-9_$]+)==='function'/g, 'isFn($1)')
      .replace(/typeof ([a-zA-Z_$][a-zA-Z0-9_$.]*\.[a-zA-Z0-9_$]+)!=='function'/g, '!isFn($1)')
      .replace(/\bBoolean\(/g, '!!(')
      .replace(/\bMath\.max\(/g, 'M_X(')
      .replace(/\bMath\.min\(/g, 'M_N(')
      .replace(/\bMath\.round\(/g, 'M_R(')
      .replace(/\bMath\.sin\(/g, 'M_S(')
      .replace(/\bMath\.abs\(/g, 'M_A(')
      .replace(/\bMath\.floor\(/g, 'M_F(')
      .replace(/\bMath\.random\(/g, 'M_D(')
      .replace(/\bArray\.isArray\(/g, 'isArr(')
      .replace(/\bObject\.keys\(/g, 'oKeys(')
      .replace(/===undefined\b/g, '===void 0')
      .replace(/!==undefined\b/g, '!==void 0')
  }
  if (fileName === 'css.js') {
    res = res
      .replace(/\balpha\(seed\.accentFill,/g, 'af(seed,')
      .replace(/\balpha\(seed\.accentText,/g, 'at(seed,')
  }
  return res
}

/** 仅在字符串与正则外部，把 IIFE 闭包内私有的超长顶层常量/函数名安全映射为 2 字符短名（绝不触碰导出属性或字符串）。 */
const INTERNAL_NAMES = [
  'DEFAULT_PREFS', 'WALLPAPER_ACTIVE_ATTR', 'WALLPAPER_ATTR', 'POINTER_GLOW_ATTR', 'CAUSTIC_ATTR', 'CORNERS_ATTR',
  'MOTION_ATTR', 'SCHEME_ATTR', 'HOME_ACTIVE_ATTR', 'HOME_SHIFT_ATTR', 'MEDIA_STORE_NAME', 'MEDIA_DB_NAME',
  'MEDIA_KEY', 'SERVICE_CANDIDATES', 'PROBE_LAYER_SOURCE', 'LAYER_SOURCE', 'VALID_WALLPAPERS', 'VALID_CORNERS',
  'VALID_MOTIONS', 'VALID_MODES', 'STORAGE_KEY', 'STYLE_ID', 'UI_STYLE_ID', 'TOKEN_NAME_LIMIT', 'createManagedStyle',
  'createFontManager', 'createPointerGlowManager', 'createHomeLayoutAnchor', 'createMediaManager',
  'collectWorkspaceStats', 'detectSkinConflict', 'checkTokenDrift', 'mountWallpaper', 'startAmbientCanvas',
  'buildSkinCss', 'buildUiCss', 'buildOverrides', 'deriveTokens', 'presetWallpaperBackground', 'gemSurfaceBackground',
  'pushPointerBorderRules', 'syncRightOffset', 'clearRightOffset', 'watchRightOffset', 'normalizePrefs',
  'createTranslator', 'wallpaperDispose', 'themeService', 'currentRecord', 'PixelCompanions', 'OpticalOrnaments',
  'HomeDashboard', 'WallpaperSection', 'AppearanceSection', 'CraftSection', 'WidgetsSection', 'SystemSection',
  'PixelWhale', 'PixelJelly', 'PixelShard', 'SegmentGroup', 'SwitchRow', 'SliderRow', 'AccentRow', 'ThemeGrid',
  'GemIcon', 'spawnPulse', 'drawTelemetryArc', 'renderWingSvg', 'renderCrownSvg', 'renderRailSvg', 'renderCornerSvg',
  'switchHeroClip', 'applyTransform', 'spawnRipple', 'onPointerDown', 'onPointerMove', 'onPointerUp',
  'onHeroSlotReady', 'onHeroSlotError', 'onHeroSlotEnded', 'renderHeroStage', 'runHostProbe', 'readService',
  'describeError', 'extractList', 'parseRelativeAgeMs', 'syncHostColorMode', 'findComposerBlock',
  'readComputedTranslateY', 'rewriteFontValue', 'clearRootAttrs', 'effectiveScheme', 'initialHostPref', 'btnRefs',
  'bodyRefs', 'tipRefs', 'vidRefs', 'rippleHostRef', 'boundsRef', 'heroClipRef', 'tapLockRef', 'frontRef',
  'slotClips', 'setSlotClips', 'frontSlot', 'setFrontSlot', 'heroClip', 'setHeroClip', 'heroLines', 'PET_CLIPS',
  'petRoute', 'canBridge', 'initHeroX', 'stateRef', 'dragRef', 'showTip', 'fontManager', 'pointerGlow', 'homeAnchor',
  'skinStyle', 'uiStyle', 'layerDispose', 'activeTeardown', 'currentCtx', 'hoverCell', 'setHoverCell', 'pinCell',
  'setPinCell', 'todoInput', 'setTodoInput', 'promptInput', 'setPromptInput', 'defaultPrompts', 'fillComposer',
  'cycleTheme', 'saveTodos', 'addTodo', 'addPrompt', 'pomoMode', 'setPomoMode', 'pomoLeft', 'setPomoLeft', 'pomoRun',
  'setPomoRun', 'flashMsg', 'fmtSec', 'activeCell', 'heatInfo', 'tabItems', 'dowNames', 'mNames', 'lsRead', 'lsSave',
  'K_TODO', 'K_PROMPT', 'pomoPct', 'hubMsg', 'setHubMsg', 'pulsePalette', 'rgbAccent', 'rgbFill', 'rgbText',
  'rgbCyan', 'rgbHi', 'rgbIndigo', 'startMondayMs', 'endSundayMs', 'todayKey', 'todayDow', 'dayCounts',
  'workspaceNames', 'rawSessions', 'rawWorkspaces', 'sessionsSvc', 'workspacesSvc', 'overrideKeys',
  'VALID_COLOR_MODES', 'FAMILY_MARKERS', 'FONT_STACK', 'MONO_STACK', 'actualRect', 'configForms', 'container',
  'normalizeLocale', 'observer', 'sanitizePrefs', 'addCheck', 'listeners', 'storageChannel', 'PLUGIN_ID', 'shiftedEl',
  'slotIdx', 'clearanceAboveComposer', 'currentUrl', 'timestamps', 'resetShift', 'overrides', 'setFeedback',
  'storage', 'relativeLuminance', 'candidate', 'wpActive', 'intensity', 'sessionCount', 'fileInputRef',
  'disposeLayer', 'overlayOpacity', 'openMediaDb', 'stopped', 'showCorners', 'PROBE_KEY', 'findTheme', 'parseHex',
  'revokeCurrent', 'basePct', 'sendActive', 'stopCanvas', 'readScheme', 'inspect', 'motionTiming', 'desiredShift',
  'accentId', 'clampNum', 'ROOT_ATTR', 'ledger', 'timing', 'bridge', 'parsed', 'mkSeed', 'causticRoot', 'setRecord',
  'flashes', 'originals', 'touched', 'updateFrame', 'hostNames', 'setMediaMsg', 'focused', 'sprites', 'importRef',
  'restoreNow', 'setPrompts', 'ptrRoot', 'panelBg', 'addLayer', 'onLeave', 'listener', 'maxCount', 'apiNames',
  'pixelSvg', 'prompts', 'cleanups', 'centerEl', 'teardown', 'SEED_KEYS', 'notify', 'drawFrame', 'baseAlpha',
  'frameRect', 'hasResize', 'hostSaved', 'plugin', 'propNames', 'totalDays', 'showWings', 'showRails', 'setBridge',
  'rawBottom', 'rawText', 'clipKey', 'showSub', 'service', 'MESSAGES', 'htmlLang', 'override', 'rimAlpha', 'wpRoot',
  'record', 'lastDraw', 'pulses', 'mainRect', 'applyNow', 'clearAll', 'fallback', 'hostData', 'dayKey', 'lastMCol',
  'usePrefs', 'curFront', 'clipName', 'feedback', 'compRect', 'actualTy', 'API_KEY', 'glyphs', 'resize', 'arcBase',
  'targets', 'changed',
  'wallpaperHooks', 'drawAbyssField', 'drawJelly', 'drawCodeWhale', 'launchWhale', 'spawnSplash', 'whaleBodyPath',
  'wavePath', 'codeChars', 'moteCount', 'splashes', 'ripples', 'jellies', 'sonars', 'rgbDeep', 'rgbTeal', 'bodySpan',
  'rowsHere', 'waterFade', 'tailWag', 'fadeEnv', 'headPt', 'tailPt', 'ptNext', 'isCore', 'arcPt', 'SERVICE_INJECT',
  'writeHostConfig', 'readHostConfig', 'surfaceOpacity', 'probeOverrides', 'rawSpaceBelow', 'detectLocale',
  'compositeRgb', 'clearElement', 'listRegistry', 'useMediaInfo', 'onFileChange', 'onClearMedia', 'onImportFile',
  'createLedger', 'effectiveFg', 'watchScheme', 'clearGlobal', 'createStore', 'hasValidKey', 'realCatalog',
  'createUi', 'heroDragged', 'makeFactory', 'findAccent', 'distToRect', 'themeLabel', 'instVx', 'applyLayer',
  'mountSlots', 'wsNodes', 'mainArc', 'curPref', 'lightSeed', 'specAlpha', 'glowAlpha', 'wpOptions', 'showCrown',
  'curActive', 'darkSeed', 'finCss', 'dowTxt', 'uVeil', 'outArc', 'topArc', 'btnEl', 'bodyEl', 'onExport', 'nowSec',
  'nowMs', 'dayMs', 'restoreBtn', 'mediaInfo', 'composer', 'rafId', 'motes', 'isScene', 'baseY', 'baseA',
  'useState', 'useEffect', 'useRef', 'getComposerGeo', 'getDiagnostics', 'getStats', 'getLang',
  'setClock', 'setTodos', 'setTab', 'nowHM', 'isVideo', 'onKeyDown', 'onMql', 'onVis',
]
const SHORT_POOL = (() => {
  const c = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const list = []
  for (let i = 0; i < c.length; i++) list.push('_' + c[i])
  for (let i = 0; i < c.length; i++) list.push('$' + c[i])
  for (let i = 0; i < 52; i++) list.push(c[i] + '$')
  for (let i = 0; i < 52; i++) list.push(c[i] + '_')
  for (const pfx of ['_a', '_b', '_c', '_d', '_e', '$a', '$b']) {
    for (let i = 0; i < 52; i++) list.push(pfx + c[i])
  }
  return list
})()
const INTERNAL_SHORT_SET = new Set(INTERNAL_NAMES)

function buildShortMap(code) {
  const counts = new Map()
  for (const m of code.matchAll(/\b[a-zA-Z_$][a-zA-Z0-9_$]*\b/g)) {
    const w = m[0]
    if (INTERNAL_SHORT_SET.has(w)) counts.set(w, (counts.get(w) || 0) + 1)
  }
  const ordered = INTERNAL_NAMES.slice().sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0))
  return Object.fromEntries(ordered.map((name, i) => [name, SHORT_POOL[i]]))
}

function shortenInternals(code) {
  const shortMap = buildShortMap(code)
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
      if (prevCh !== '.' && !isObjKey && Object.prototype.hasOwnProperty.call(shortMap, word)) {
        out += shortMap[word]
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
