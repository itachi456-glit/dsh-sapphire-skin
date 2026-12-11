/**
 * UI 层（纯 React.createElement，绝不误用 react/jsx-runtime.jsx）：
 * 1. StudioOverlay（shell.overlay）：
 *    - 右上角顶栏融合微按钮（28x28，与宿主右上角面板按钮齐平，永不被右下角遮挡）；
 *    - 展开式 5 标签精工控制中心（外观 / 光学 / 氛围 / 工作台 / 系统）；
 *    - 空会话首页蓝宝石数据概览卡 + 18 周活跃热力图（基于本机真实会话与工作区只读统计）；
 *    - 输入框上沿 3 只 100% 原创蓝宝石像素伴侣（小鲸鱼 / 冰晶水母 / 星辉晶石）。
 * 2. SettingsSection（settings.section）：DSH 原生设置页完整分区。
 */

function createUi(deps) {
  const h = deps.createElement
  const cn = (c) => (c ? c.replace(/(^| )/g, '$1dss-') : c)
  const d = (c, ...k) => h('div', c ? { className: cn(c) } : null, ...k)
  const b = (c, onClick, ...k) => h('button', { type: 'button', className: cn(c), onClick }, ...k)
  const gt = (label) => d('group-title', label)
  const sn = (t) => h('span', null, t)
  const opts = (t, ...a) => a.map((x) => ({ id: x[0], label: t(x[1]) }))
  const sw = (prefs, setPrefs, t, lk, k, ex) => h(SwitchRow, { label: t(lk), checked: prefs[k], onChange: (v) => setPrefs(Object.assign({ [k]: v }, ex)) })
  const sl = (prefs, setPrefs, t, lk, k, disp, min, max, step) => h(SliderRow, { label: t(lk), display: disp, min, max, step, value: prefs[k], onChange: (v) => setPrefs({ [k]: v }) })
  const useState = deps.useState
  const useEffect = deps.useEffect
  const useRef = deps.useRef
  const store = deps.store
  const media = deps.media
  const getDiagnostics = deps.getDiagnostics
  const getStats = deps.getStats
  const getComposerGeo = deps.getComposerGeo
  const getLang = deps.getLang

  function usePrefs() {
    const [prefs, setPrefs] = useState(store.get())
    useEffect(() => store.subscribe(setPrefs), [])
    return [prefs, store.set]
  }

  function useMediaInfo() {
    const [info, setInfo] = useState(media.getInfo())
    useEffect(() => media.subscribe(setInfo), [])
    return info
  }

  /** 原创蓝宝石八边形切面图标。 */
  function GemIcon(props) {
    const size = (props && props.size) || 16
    return h(
      'svg',
      { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
      h('polygon', {
        points: '7,2.5 17,2.5 21.5,8.5 12,21.5 2.5,8.5',
        stroke: 'currentColor',
        strokeWidth: '1.7',
        strokeLinejoin: 'round',
        fill: 'currentColor',
        fillOpacity: '0.18',
      }),
      h('polyline', { points: '2.5,8.5 21.5,8.5', stroke: 'currentColor', strokeWidth: '1.2', strokeOpacity: '0.75' }),
      h('polyline', {
        points: '7,2.5 9.2,8.5 12,21.5 14.8,8.5 17,2.5',
        stroke: 'currentColor',
        strokeWidth: '1.2',
        strokeOpacity: '0.75',
        strokeLinejoin: 'round',
      })
    )
  }

  /** 紧凑像素精灵构造器（自动按内容贴底裁切，放大 3x 依然精准踩在输入框上沿）。 */
  function pixelSvg(w, ht, vb, rects) {
    return h(
      'svg',
      { width: w, height: ht, viewBox: vb, shapeRendering: 'crispEdges', 'aria-hidden': 'true' },
      rects.map((r, i) => h('rect', { key: i, x: r[0], y: r[1], width: r[2], height: r[3], fill: r[4] }))
    )
  }

  /** 原创像素蓝宝石小鲸鱼（3x 大尺寸，贴底对齐）。 */
  const PixelWhale = () =>
    pixelSvg(78, 57, '1 0 15 11', [
      [7, 2, 1, 2, '#7DD3FC'], [6, 1, 1, 1, '#BAE6FD'], [8, 1, 1, 1, '#BAE6FD'],
      [3, 5, 8, 6, '#2563EB'], [2, 6, 10, 4, '#3B82F6'], [4, 5, 5, 2, '#60A5FA'],
      [3, 9, 7, 2, '#DBEAFE'], [12, 7, 2, 2, '#2563EB'], [13, 5, 2, 2, '#60A5FA'],
      [13, 9, 2, 1, '#1D4ED8'], [4, 7, 1, 1, '#081226'], [5, 8, 1, 1, '#93C5FD'],
    ])

  /** 原创像素冰晶小水母（迷你贴身跟宠比例）。 */
  const PixelJelly = () =>
    pixelSvg(42, 42, '2 2 12 12', [
      [4, 3, 8, 5, '#0EA5E9'], [3, 5, 10, 4, '#38BDF8'], [5, 4, 4, 2, '#BAE6FD'],
      [5, 7, 1, 1, '#082F49'], [10, 7, 1, 1, '#082F49'], [4, 9, 1, 4, '#7DD3FC'],
      [7, 9, 2, 5, '#38BDF8'], [11, 9, 1, 4, '#7DD3FC'],
    ])

  /** 原创像素星辉蓝宝晶石（迷你贴身跟宠比例）。 */
  const PixelShard = () =>
    pixelSvg(36, 46, '3 1 10 13', [
      [7, 2, 2, 2, '#A5B4FC'], [5, 4, 6, 3, '#6366F1'], [4, 7, 8, 3, '#4F46E5'],
      [6, 5, 2, 2, '#E0E7FF'], [5, 10, 6, 2, '#4338CA'], [7, 12, 2, 2, '#312E81'],
      [6, 8, 1, 1, '#FFFFFF'], [9, 8, 1, 1, '#FFFFFF'],
    ])

  function SwitchRow(props) {
    return d(
      'row',
      h('span', { className: 'dss-row-label' }, props.label),
      h(
        'button',
        {
          type: 'button',
          role: 'switch',
          'aria-checked': String(Boolean(props.checked)),
          className: 'dss-switch',
          'data-on': String(Boolean(props.checked)),
          onClick: () => props.onChange(!props.checked),
        },
        h('span', { className: 'dss-switch-knob' })
      )
    )
  }

  function SliderRow(props) {
    return d(
      'slider-row',
      d('slider-head', sn(props.label), sn(props.display)),
      h('input', {
        type: 'range',
        className: 'dss-range',
        min: props.min,
        max: props.max,
        step: props.step,
        value: props.value,
        onChange: (e) => props.onChange(Number(e.target.value)),
      })
    )
  }

  function SegmentGroup(props) {
    return d(
      'seg',
      props.options.map((opt) =>
        h(
          'button',
          {
            key: opt.id,
            type: 'button',
            className: 'dss-seg-btn',
            'data-active': String(props.value === opt.id),
            onClick: () => props.onChange(opt.id),
          },
          opt.label
        )
      )
    )
  }

  function ThemeGrid(props) {
    const lang = props.lang
    return d(
      'theme-grid',
      THEMES.map((theme) =>
        h(
          'button',
          {
            key: theme.id,
            type: 'button',
            className: 'dss-theme-card',
            'data-active': String(props.prefs.theme === theme.id),
            onClick: () => props.setPrefs({ theme: theme.id, colorMode: theme.tone, enabled: true }),
          },
          h('span', {
            className: 'dss-swatch-orb',
            style: { background: 'linear-gradient(135deg,' + theme.dark.surface2 + ' 0%,' + theme.dark.accentFill + ' 58%,' + theme.light.canvas + ' 100%)' },
          }),
          h('span', { className: 'dss-theme-name' }, theme.label[lang] || theme.label.zh)
        )
      )
    )
  }

  function AccentRow(props) {
    const lang = props.lang
    return d(
      'accent-row',
      ACCENTS.map((acc) =>
        h(
          'button',
          {
            key: acc.id,
            type: 'button',
            className: 'dss-accent-chip',
            'data-active': String(props.prefs.accent === acc.id),
            onClick: () => props.setPrefs({ accent: acc.id }),
          },
          h('span', { className: 'dss-dot', style: { background: acc.swatch } }),
          sn(acc.label[lang] || acc.label.zh)
        )
      )
    )
  }

  function WallpaperSection(props) {
    const t = props.t
    const prefs = props.prefs
    const setPrefs = props.setPrefs
    const mediaInfo = useMediaInfo()
    const fileInputRef = useRef(null)
    const [mediaMsg, setMediaMsg] = useState('')

    const wpOptions = opts(t, ['none', 'wpNone'], ['liquid-sapphire', 'wpLiquid'], ['matrix-mist', 'wpMatrix'], ['aurora', 'wpAurora'], ['starfield', 'wpStarfield'], ['frost-caustic', 'wpFrost'], ['custom', 'wpCustom'])

    const onFileChange = (event) => {
      const file = event && event.target && event.target.files && event.target.files[0]
      if (!file) return
      media
        .saveFile(file)
        .then(() => {
          setMediaMsg('')
          setPrefs({ wallpaper: 'custom', enabled: true })
        })
        .catch(() => setMediaMsg(t('mediaError')))
    }

    const onClearMedia = () => {
      media.clear().then(() => {
        if (prefs.wallpaper === 'custom') setPrefs({ wallpaper: 'liquid-sapphire' })
      })
    }

    return d(
      'group',
      gt(t('sectionWallpaper')),
      h(SegmentGroup, { options: wpOptions, value: prefs.wallpaper, onChange: (id) => setPrefs({ wallpaper: id }) }),
      prefs.wallpaper === 'custom'
        ? d(
            'btn-row',
            h('input', { ref: fileInputRef, type: 'file', accept: 'image/*,video/mp4,video/webm', className: 'dss-file-input', onChange: onFileChange }),
            b('btn btn-primary', () => fileInputRef.current && fileInputRef.current.click(), t('uploadMedia')),
            mediaInfo.hasMedia ? b('btn', onClearMedia, t('clearMedia')) : null
          )
        : null,
      prefs.wallpaper === 'custom'
        ? d('notice', mediaMsg || (mediaInfo.hasMedia ? t('mediaLoaded') + ' · ' + mediaInfo.name : t('mediaEmpty') + ' — ' + t('mediaHint')))
        : null,
      prefs.wallpaper !== 'none'
        ? d(
            'slider-row',
            sl(prefs, setPrefs, t, 'labelScrim', 'wallpaperScrim', Math.round(prefs.wallpaperScrim * 100) + '%', 0.15, 0.95, 0.01),
            prefs.wallpaper === 'custom' ? sl(prefs, setPrefs, t, 'labelBlur', 'wallpaperBlur', Math.round(prefs.wallpaperBlur) + 'px', 0, 36, 1) : null,
            prefs.wallpaper === 'custom' ? sl(prefs, setPrefs, t, 'labelBrightness', 'wallpaperBrightness', Math.round(prefs.wallpaperBrightness * 100) + '%', 0.35, 1.25, 0.01) : null
          )
        : null
    )
  }

  /** 空会话首页：蓝宝石效率指挥台（日历热力图 + 待办 + 专注钟 + 快捷词 + 更多）。 */
  function HomeDashboard(props) {
    const { prefs, setPrefs, geo, lang, t } = props
    const en = lang === 'en'
    const [tab, setTab] = useState('overview')
    const [hoverCell, setHoverCell] = useState(null)
    const [pinCell, setPinCell] = useState(null)
    const pad2 = (n) => (n < 10 ? '0' : '') + n
    const nowHM = () => {
      const n = new Date()
      return pad2(n.getHours()) + ':' + pad2(n.getMinutes())
    }
    const [clock, setClock] = useState(nowHM)

    const ls = (k, v) => {
      try {
        const s0 = typeof window !== 'undefined' && window.localStorage
        if (!s0) return v
        if (arguments.length === 1) return JSON.parse(s0.getItem(k) || 'null')
        s0.setItem(k, JSON.stringify(v))
      } catch (err) {
        /* ignore */
      }
      return null
    }
    const K_TODO = 'dsh-sapphire-skin:todos:v1'
    const K_PROMPT = 'dsh-sapphire-skin:prompts:v1'
    const defP = en
      ? [
          ['Code Review', 'Review changes for bugs, edge cases, and concise fixes.'],
          ['Explain Error', 'Explain root cause step by step and give a minimal fix.'],
          ['Refactor Plan', 'Propose a clean refactoring plan before editing files.'],
          ['Unit Tests', 'Write focused unit tests covering main paths and edge cases.'],
        ]
      : [
          ['深度代码审查', '审查这段代码的潜在 Bug、边界问题与性能隐患，给出精简建议。'],
          ['定位报错原因', '分析报错根因并给出最小可行修复方案。'],
          ['重构设计方案', '先分析模块结构并给出重构方案，确认后再动手修改。'],
          ['补充单元测试', '为当前功能补充覆盖主流程与边界的单元测试。'],
        ]
    const [todos, setTodos] = useState(() => (Array.isArray(ls(K_TODO)) ? ls(K_TODO) : []))
    const [todoInput, setTodoInput] = useState('')
    const [prompts, setPrompts] = useState(() => {
      const v = ls(K_PROMPT)
      return Array.isArray(v) && v.length ? v : defP.map((x, i) => ({ id: 'p' + i, title: x[0], text: x[1] }))
    })
    const [promptInput, setPromptInput] = useState('')
    const [hubMsg, setHubMsg] = useState('')
    const [pomoMode, setPomoMode] = useState(25)
    const [pomoLeft, setPomoLeft] = useState(1500)
    const [pomoRun, setPomoRun] = useState(false)

    useEffect(() => {
      const tm = setInterval(() => setClock(nowHM()), 15000)
      return () => clearInterval(tm)
    }, [])

    useEffect(() => {
      if (!pomoRun) return undefined
      const tm = setInterval(() => {
        setPomoLeft((prev) => (prev <= 1 ? (setPomoRun(false), 0) : prev - 1))
      }, 1000)
      return () => clearInterval(tm)
    }, [pomoRun])

    const flashMsg = (m) => {
      setHubMsg(m)
      setTimeout(() => setHubMsg(''), 1800)
    }
    const fmtSec = (sec) => pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60)

    if (!prefs.enabled || !prefs.dashboard || !geo || !geo.isEmptyHome) return null

    const stats = getStats()
    const theme = findTheme(prefs.theme) || THEMES[0]
    const themeLabel = theme.label[lang] || theme.label.zh

    if (prefs.dashboardCollapsed) {
      const cr = geo.centerRect
      return h(
        'div',
        { className: 'dss-ui dss-dash-mini-wrap', style: { left: (cr ? cr.x + 16 : 16) + 'px', top: Math.max(51, cr ? cr.y + 11 : 51) + 'px' } },
        b('dash-mini', () => setPrefs({ dashboardCollapsed: false }), h(GemIcon, { size: 14 }), pomoRun ? h('span', { className: 'dss-live-dot' }) : null, sn(pomoRun ? fmtSec(pomoLeft) : t('dashExpand')))
      )
    }

    const cycleTheme = () => {
      const next = THEMES[(THEMES.findIndex((x) => x.id === theme.id) + 1) % THEMES.length]
      setPrefs({ theme: next.id, colorMode: next.tone, enabled: true })
    }
    const saveTodos = (next) => {
      setTodos(next)
      ls(K_TODO, next)
    }
    const addTodo = () => {
      const txt = todoInput.trim()
      if (!txt) return
      saveTodos([{ id: Date.now(), text: txt.slice(0, 80), done: false }].concat(todos).slice(0, 40))
      setTodoInput('')
    }
    const cp = (txt) => {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') navigator.clipboard.writeText(txt).catch(() => {})
    }
    const fillComposer = (text) => {
      let ok = false
      try {
        const card = qs(typeof document !== 'undefined' ? document : null, '[data-composer-card]')
        const ta = qs(card, 'textarea')
        if (ta) {
          const desc = typeof HTMLTextAreaElement !== 'undefined' && Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')
          if (desc && typeof desc.set === 'function') desc.set.call(ta, text)
          else ta.value = text
          if (typeof Event === 'function') ta.dispatchEvent(new Event('input', { bubbles: true }))
          if (typeof ta.focus === 'function') ta.focus()
          ok = true
        } else {
          const ce = qs(card, '[contenteditable="true"]')
          if (ce) {
            ce.textContent = text
            if (typeof Event === 'function') ce.dispatchEvent(new Event('input', { bubbles: true }))
            if (typeof ce.focus === 'function') ce.focus()
            ok = true
          }
        }
      } catch (err) {
        /* ignore */
      }
      if (!ok) cp(text)
      flashMsg(ok ? (en ? 'Inserted ✓' : '已填入对话框 ✓') : en ? 'Copied ✓' : '已复制 ✓')
    }
    const addPrompt = () => {
      const txt = promptInput.trim()
      if (!txt) return
      const next = prompts.concat([{ id: 'p' + Date.now(), title: txt.slice(0, 14), text: txt.slice(0, 240) }]).slice(0, 12)
      setPrompts(next)
      ls(K_PROMPT, next)
      setPromptInput('')
    }

    const dowTxt = (i) => (en ? 'MonTueWedThuFriSatSun'.slice(i * 3, i * 3 + 3) : '周' + '一二三四五六日'[i])
    const monTxt = (m) => (en ? 'JanFebMarAprMayJunJulAugSepOctNovDec'.slice((m - 1) * 3, m * 3) : m + '月')
    const activeCell = hoverCell || pinCell
    const heatInfo = activeCell
      ? activeCell.date + ' ' + dowTxt(activeCell.dow || 0) + ' · ' + activeCell.count + (en ? ' acts' : ' 次活跃') + (activeCell.isToday ? (en ? ' (Today)' : ' (今天)') : '')
      : (en ? '18-Wk Activity · ' : '近 18 周活跃 · ') + (stats.totalHits || 1) + (en ? ' total' : ' 次')
    const tabItems = [
      ['overview', t('dashTabOverview')],
      ['todo', en ? 'Todo' : '待办'],
      ['focus', en ? 'Focus' : '专注'],
      ['prompts', en ? 'Prompts' : '快捷词'],
      ['more', en ? 'More' : '更多'],
    ]
    const pomoPct = clamp(Math.round(((pomoMode * 60 - pomoLeft) / (pomoMode * 60)) * 100), 0, 100)

    return h(
      'div',
      { className: 'dss-ui dss-dash-wrap', style: { left: geo.centerX + 'px', bottom: geo.dashBottom + 'px' } },
      h(
        'div',
        { className: 'dss-dash', style: geo.dashMaxHeight ? { maxHeight: geo.dashMaxHeight + 'px' } : null },
        d(
          'dash-top',
          d('dash-pills', tabItems.map((it) => h('button', { key: it[0], type: 'button', className: 'dss-dash-pill', 'data-active': String(tab === it[0]), onClick: () => setTab(it[0]) }, it[1]))),
          d(
            'dash-right',
            h('span', { className: 'dss-tech-badge' }, h('span', { className: 'dss-live-dot' }), clock + ' · ' + (stats.streak || 1) + (en ? 'd' : '天')),
            h('button', { type: 'button', className: 'dss-icon-btn', title: t('dashCollapse'), 'aria-label': t('dashCollapse'), onClick: () => setPrefs({ dashboardCollapsed: true }) }, '−')
          )
        ),
        tab === 'overview'
          ? d(
              null,
              d(
                'dash-grid',
                [
                  [t('dashSessions'), stats.sessions, t('dashSubLocal')],
                  [t('dashWorkspaces'), stats.workspaces, t('dashSubLocal')],
                  [en ? 'Streak' : '连续活跃', (stats.streak || 1) + (en ? 'd' : '天'), en ? 'Local log' : '本机连续记录'],
                  [en ? 'Today' : '今日活跃', stats.todayCount || 1],
                  [t('dashRecent30d'), stats.recent30d],
                  [t('dashCurrentTheme'), themeLabel, en ? 'Click to switch' : '点击快速切换', 1],
                ].map((it, i) =>
                  h('div', { key: i, className: 'dss-stat' + (it[3] ? ' dss-stat-click' : ''), onClick: it[3] ? cycleTheme : null }, d('stat-label', it[0]), d(it[3] ? 'dss-stat-val-sm' : 'dss-stat-val', String(it[1])), it[2] ? d('stat-sub', it[2]) : null)
                )
              ),
              d(
                'heat-head',
                h('span', { className: 'dss-heat-info' }, heatInfo),
                h('span', { className: 'dss-heat-legend' }, sn(t('dashHeatmapLow')), [0, 1, 2, 3, 4].map((lv) => h('span', { key: lv, className: 'dss-heat-cell dss-heat-swatch', 'data-lv': String(lv) })), sn(t('dashHeatmapHigh')))
              ),
              d(
                'heat-cal',
                d('heat-months', (stats.months || []).map((m) => h('span', { key: m.col, className: 'dss-heat-m', style: { gridColumn: m.col + 1 + ' / span 2' } }, monTxt(m.month)))),
                d(
                  'heat-body',
                  d('heat-days', (en ? ['M', '', 'W', '', 'F', '', ''] : ['一', '', '三', '', '五', '', '']).map((lb, idx) => h('span', { key: idx }, lb))),
                  d(
                    'heat-grid',
                    stats.heatmap.map((cell) =>
                      h('div', {
                        key: cell.date,
                        className: 'dss-heat-cell',
                        'data-lv': String(cell.level),
                        'data-today': cell.isToday ? 'true' : null,
                        'data-future': cell.future ? 'true' : null,
                        'data-pin': pinCell && pinCell.date === cell.date ? 'true' : null,
                        title: cell.future ? '' : cell.date + ' ' + dowTxt(cell.dow || 0) + ' · ' + cell.count,
                        onMouseEnter: cell.future ? null : () => setHoverCell(cell),
                        onMouseLeave: cell.future ? null : () => setHoverCell(null),
                        onClick: cell.future ? null : () => setPinCell((p) => (p && p.date === cell.date ? null : cell)),
                      })
                    )
                  )
                )
              )
            )
          : null,
        tab === 'todo'
          ? d(
              'hub-pane',
              d(
                'hub-input-row',
                h('input', { type: 'text', className: 'dss-hub-input', placeholder: en ? 'Add a task + Enter...' : '记一条待办，回车添加...', value: todoInput, onChange: (e) => setTodoInput(e.target.value), onKeyDown: (e) => e.key === 'Enter' && addTodo() }),
                b('btn btn-primary hub-add', addTodo, '+')
              ),
              !todos.length
                ? d('notice', en ? 'No tasks yet · stored locally.' : '暂无待办 · 仅存于本机浏览器')
                : d(
                    'todo-list',
                    todos.map((it) =>
                      h(
                        'div',
                        { key: it.id, className: 'dss-todo-item', 'data-done': String(Boolean(it.done)) },
                        b('todo-check', () => saveTodos(todos.map((x) => (x.id === it.id ? Object.assign({}, x, { done: !x.done }) : x))), it.done ? '✓' : ''),
                        h('span', { className: 'dss-todo-txt' }, it.text),
                        b('todo-del', () => saveTodos(todos.filter((x) => x.id !== it.id)), '×')
                      )
                    )
                  ),
              todos.some((x) => x.done)
                ? d('hub-foot', sn(todos.filter((x) => !x.done).length + (en ? ' left' : ' 项待完成')), b('hub-link', () => saveTodos(todos.filter((x) => !x.done)), en ? 'Clear done' : '清空已完成'))
                : null
            )
          : null,
        tab === 'focus'
          ? d(
              'pomo',
              d(
                'pomo-modes',
                [[25, en ? '25m Focus' : '25m 专注'], [5, en ? '5m Break' : '5m 短休'], [15, en ? '15m Long' : '15m 长休']].map((m) =>
                  h('button', { key: m[0], type: 'button', className: 'dss-dash-pill', 'data-active': String(pomoMode === m[0]), onClick: () => (setPomoRun(false), setPomoMode(m[0]), setPomoLeft(m[0] * 60)) }, m[1])
                )
              ),
              d('pomo-time', fmtSec(pomoLeft)),
              d('pomo-bar', h('div', { className: 'dss-pomo-fill', style: { width: pomoPct + '%' } })),
              d('btn-row', b('btn btn-primary', () => (pomoLeft === 0 && setPomoLeft(pomoMode * 60), setPomoRun(!pomoRun)), pomoRun ? (en ? 'Pause' : '暂停专注') : en ? 'Start Focus' : '开始专注'), b('btn', () => (setPomoRun(false), setPomoLeft(pomoMode * 60)), en ? 'Reset' : '重置'))
            )
          : null,
        tab === 'prompts'
          ? d(
              'hub-pane',
              d(
                'hub-input-row',
                h('input', { type: 'text', className: 'dss-hub-input', placeholder: en ? 'Add prompt + Enter...' : '添加常用快捷词，回车保存...', value: promptInput, onChange: (e) => setPromptInput(e.target.value), onKeyDown: (e) => e.key === 'Enter' && addPrompt() }),
                b('btn btn-primary hub-add', addPrompt, '+')
              ),
              d(
                'prompt-grid',
                prompts.map((pr) =>
                  h(
                    'div',
                    { key: pr.id, className: 'dss-prompt-chip' },
                    h('button', { type: 'button', className: 'dss-prompt-go', title: pr.text, onClick: () => fillComposer(pr.text) }, '✦ ' + pr.title),
                    prompts.length > 1 ? b('todo-del', () => { const nx = prompts.filter((x) => x.id !== pr.id); setPrompts(nx); ls(K_PROMPT, nx) }, '×') : null
                  )
                )
              ),
              hubMsg ? d('notice', hubMsg) : null
            )
          : null,
        tab === 'more'
          ? d(
              'hub-pane',
              stats.workspaceNames.length > 0
                ? d('ws-list', stats.workspaceNames.map((name) => h('button', { key: name, type: 'button', className: 'dss-ws-item', title: name, onClick: () => (cp(name), flashMsg((en ? 'Copied: ' : '已复制：') + name)) }, name)))
                : d('notice', t('dashNoWorkspaces')),
              d('key-list', [[t('dashShortcutStudio'), 'Alt + Shift + S'], [t('dashShortcutNew'), 'Ctrl + N'], [t('dashShortcutRestore'), t('tabSystem')]].map((r, i) => h('div', { key: i, className: 'dss-key-row' }, sn(r[0]), h('kbd', null, r[1])))),
              hubMsg ? d('notice', hubMsg) : null
            )
          : null
      )
    )
  }

  /** 高定蓝宝石光学雕花（点·线·面·光）：多色标棱镜色散 + 轻透羽翼晶膜 + 四芒星芒 + 破折星轨微弧（纯视觉，不挡交互）。 */
  function OpticalOrnaments(props) {
    const prefs = props.prefs
    const geo = props.geo
    if (!prefs.enabled || !prefs.ornaments || !geo) return null

    const cr = geo.centerRect
    const showWings = geo.hasComposer && geo.wingSpaceLeft >= 56 && geo.wingSpaceRight >= 56
    const showCrown = geo.hasComposer && !geo.isEmptyHome && geo.composerTop >= 110
    const showRails = Boolean(
      geo.hasComposer && cr && cr.w >= 780 && geo.wingSpaceLeft >= 78 && geo.wingSpaceRight >= 78 && geo.composerTop >= 260
    )
    const showCorners = Boolean(cr && cr.w > 480 && cr.h > 420)
    const wingY = Math.max(cr ? cr.y + 52 : 52, geo.composerTop - 108)
    const railY = cr ? Math.max(cr.y + 88, Math.min(geo.composerTop - 306, cr.y + 132)) : 108
    const focused = String(Boolean(geo.composerFocused))

    const OH = 'var(--o-hi)'
    const O1 = 'var(--o-c1)'
    const O2 = 'var(--o-c2)'
    const O3 = 'var(--o-c3)'
    const st = (o, a, c) => h('stop', { offset: o, stopColor: c || 'currentColor', stopOpacity: a })
    const lg = (id, x1, y1, x2, y2, stops) =>
      h('linearGradient', { id, x1, y1, x2, y2 }, stops.map((s, i) => h('stop', { key: i, offset: s[0], stopOpacity: s[1], stopColor: s[2] })))
    const pg = (points, fo, sw, so, fc) =>
      h('polygon', { points, fill: fc || O1, fillOpacity: fo, stroke: OH, strokeWidth: sw, strokeOpacity: so })
    const dot = (cx, cy, r, fo, fc, cls, k) => h('circle', { key: k, cx, cy, r, fill: fc || OH, fillOpacity: fo, className: cls })
    const pt = (dStr, stroke, sw, cls, extra) => h('path', Object.assign({ d: dStr, stroke, strokeWidth: sw, strokeLinecap: 'round', className: cls }, extra))
    const veil = (dStr, fill, fo) => h('path', { d: dStr, fill, fillOpacity: fo || '1' })
    const star = (cx, cy, r, fo, cls) =>
      h('path', {
        d:
          'M' + cx + ' ' + (cy - r) +
          ' Q' + cx + ' ' + cy + ' ' + (cx + r) + ' ' + cy +
          ' Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy + r) +
          ' Q' + cx + ' ' + cy + ' ' + (cx - r) + ' ' + cy +
          ' Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - r) + 'Z',
        fill: OH,
        fillOpacity: fo,
        stroke: O1,
        strokeWidth: r > 6 ? '0.45' : '0.3',
        strokeOpacity: '0.55',
        className: cls,
      })

    // 对话框双肩高定蓝宝石流线翼（120×224：外侧 2px 悬空不吃圆角，多色标色散 + 轻透羽翼晶膜 + 破折星轨 + 主副四芒星芒）
    const renderWingSvg = (flip) => {
      const sfx = flip ? 'r' : 'l'
      const gUp = 'dss-wu-' + sfx
      const gOut = 'dss-wo-' + sfx
      const gVeil = 'dss-wv-' + sfx
      const gHalo = 'dss-wh-' + sfx
      const uUp = 'url(#' + gUp + ')'
      const uOut = 'url(#' + gOut + ')'
      const uVeil = 'url(#' + gVeil + ')'
      const mainArc = 'M110 122 C100 94 78 78 70 50 C63 29 73 12 88 3'
      const outArc = 'M108 142 C84 143 60 138 36 127 C22 121 12 115 4 109'
      const dust = [
        [34, 50, 1.5, 0.82, OH, 'dss-star-twinkle-2'],
        [76, 21, 1.25, 0.68, O1],
        [16, 114, 1.2, 0.62, OH],
        [56, 78, 1, 0.52, O3, 'dss-star-twinkle'],
        [92, 175, 1.1, 0.55, O1],
        [42, 165, 0.9, 0.48, O3],
        [20, 27, 0.95, 0.54, OH],
      ]
      return h(
        'svg',
        { width: 120, height: 224, viewBox: '0 0 120 224', fill: 'none', style: flip ? { transform: 'scaleX(-1)' } : null, 'aria-hidden': 'true' },
        h(
          'defs',
          null,
          lg(gUp, '0.92', '0.86', '0.18', '0.04', [['0%', '0.96', OH], ['26%', '0.86', O1], ['58%', '0.58', O2], ['84%', '0.24', O3], ['100%', '0', O3]]),
          lg(gOut, '1', '0.52', '0.02', '0.44', [['0%', '0.9', OH], ['32%', '0.72', O1], ['68%', '0.32', O3], ['100%', '0', O3]]),
          lg(gVeil, '0.95', '0.72', '0.14', '0.08', [['0%', '0.22', O1], ['46%', '0.11', O2], ['100%', '0', O3]]),
          h('radialGradient', { id: gHalo, cx: '0.5', cy: '0.5', r: '0.5' }, st('0%', '0.78', OH), st('36%', '0.38', O1), st('74%', '0.11', O3), st('100%', '0', O3))
        ),
        veil('M110 122 C100 94 78 78 70 50 C64 31 74 14 88 4 C71 23 59 45 61 68 C64 90 85 106 110 122Z', uVeil, '0.95'),
        veil('M108 142 C84 143 60 138 36 127 C22 121 12 115 4 109 C25 126 50 139 76 147 C90 151 101 148 108 142Z', uVeil, '0.82'),
        veil('M93 93 C70 86 50 72 34 50 C23 36 18 24 12 14 C27 36 42 57 60 75 C72 87 83 92 93 93Z', uVeil, '0.68'),
        pt('M116 104 C110 112 108 126 108 150 C108 172 110 185 116 196', uUp, '1.2'),
        pt(mainArc, uUp, '1.18'),
        pt('M106 119 C94 94 72 79 64 52 C57 32 66 15 80 6', uUp, '0.52', null, { strokeOpacity: '0.74' }),
        pt('M93 93 C70 86 50 72 34 50 C23 36 18 24 12 14', uUp, '0.9'),
        pt(outArc, uOut, '0.95'),
        pt('M72 140 C54 150 38 164 25 182 M109 168 C94 176 79 189 66 208', uOut, '0.76'),
        pt('M110 106.5 A15.5 15.5 0 0 0 110 137.5', O1, '0.68', null, { strokeDasharray: '3 3.5', strokeOpacity: '0.72' }),
        pt(mainArc, OH, '1.5', 'dss-filigree-pulse'),
        pt(outArc, O1, '1.25', 'dss-filigree-pulse dss-pulse-2'),
        dot('110', '122', '14', '0.88', 'url(#' + gHalo + ')'),
        pg('110,113.5 115.6,122 110,130.5 104.4,122', '0.26', '1.1', '0.94'),
        pg('110,117.2 113,122 110,126.8 107,122', '0.46', '0.7', '0.98', OH),
        star(110, 122, 8.6, '0.96', 'dss-star-twinkle'),
        pg('70,45.5 73.4,50 70,54.5 66.6,50', '0.2', '0.82', '0.8'),
        star(70, 50, 5.2, '0.88', 'dss-star-twinkle-2'),
        pg('36,123.6 39,127 36,130.4 33,127', '0.18', '0.76', '0.7'),
        dust.map((p, i) => dot(p[0], p[1], p[2], p[3], p[4], p[5], i))
      )
    }

    // 对话页输入框上沿左肩：色散双丝延展带 + 晶膜 + 四芒星芒（240×28）
    const renderCrownSvg = () => {
      const topArc = 'M4 23 C28 10 66 11 122 15 C168 18 206 16 236 14'
      return h(
        'svg',
        { width: 240, height: 28, viewBox: '0 0 240 28', fill: 'none', 'aria-hidden': 'true' },
        h(
          'defs',
          null,
          lg('dss-gc-fade', '0', '0', '1', '0', [['0%', '0.94', OH], ['26%', '0.8', O1], ['62%', '0.4', O2], ['88%', '0.16', O3], ['100%', '0', O3]]),
          lg('dss-gc-v', '0', '0', '1', '0', [['0%', '0.2', O1], ['55%', '0.08', O2], ['100%', '0', O3]])
        ),
        veil('M4 23 C28 10 66 11 122 15 C168 18 206 16 236 14 C194 20 144 22 92 20 C54 19 26 21 4 23Z', 'url(#dss-gc-v)', '0.9'),
        pt(topArc, 'url(#dss-gc-fade)', '1.12'),
        pt(topArc, OH, '1.4', 'dss-filigree-pulse'),
        pt('M18 23 C54 18 96 6 154 11 C188 14 214 16 234 16', 'url(#dss-gc-fade)', '0.78'),
        pg('30,11 35,15.5 30,20 25,15.5', '0.28', '0.95', '0.92'),
        star(30, 15.5, 6.2, '0.92', 'dss-star-twinkle'),
        pg('96,9 99,12 96,15 93,12', '0.2', '0.75', '0.72'),
        dot('154', '11', '1.25', '0.62', O1, 'dss-star-twinkle-2'),
        dot('198', '15', '0.95', '0.46', O3)
      )
    }

    // 宽屏主画布左右边缘：色散纵贯流线 + 轻盈长羽晶膜 + 四芒星芒（96×276）
    const renderRailSvg = (flip) => {
      const sfx = flip ? 'r' : 'l'
      const gid = 'dss-gr-' + sfx
      const gvl = 'dss-gv-' + sfx
      const gUrl = 'url(#' + gid + ')'
      return h(
        'svg',
        { width: 96, height: 276, viewBox: '0 0 96 276', fill: 'none', style: flip ? { transform: 'scaleX(-1)' } : null, 'aria-hidden': 'true' },
        h(
          'defs',
          null,
          lg(gid, '0', '0', '0', '1', [['0%', '0', O3], ['24%', '0.52', O1], ['54%', '0.72', OH], ['78%', '0.46', O2], ['100%', '0', O3]]),
          lg(gvl, '0', '0', '0', '1', [['0%', '0', O3], ['48%', '0.16', O1], ['100%', '0', O3]])
        ),
        veil('M20 10 C38 58 14 108 32 160 C44 198 64 232 84 266 C56 226 32 188 22 146 C14 108 26 60 20 10Z', 'url(#' + gvl + ')', '0.88'),
        pt('M20 10 C38 58 14 108 32 160 C44 198 64 232 84 266', gUrl, '1.05'),
        pt('M32 24 C17 78 46 126 28 184 C20 212 24 238 34 264', gUrl, '0.78'),
        pt('M28 140 C48 146 66 161 82 182', gUrl, '0.74'),
        pg('29,134 33.4,140.5 29,147 24.6,140.5', '0.24', '0.88', '0.82'),
        star(29, 140.5, 5.8, '0.88', 'dss-star-twinkle-2'),
        dot('58', '160', '1.2', '0.62', O1),
        dot('24', '70', '1.1', '0.56', OH, 'dss-star-twinkle'),
        dot('44', '214', '1', '0.48', O3)
      )
    }

    const renderCornerSvg = (deg) =>
      h(
        'svg',
        { width: 22, height: 22, viewBox: '0 0 22 22', fill: 'none', style: deg ? { transform: 'rotate(' + deg + 'deg)' } : null, 'aria-hidden': 'true' },
        pt('M2 16 L2 6 Q2 2 6 2 L16 2', 'currentColor', '1'),
        dot('6', '6', '1.2', '0.55', 'currentColor')
      )

    const box = (cls, x, y, kid, side) =>
      h('div', Object.assign({ className: 'dss-' + cls, style: { left: x + 'px', top: y + 'px' } }, side ? { 'data-side': side, 'data-focused': focused } : cls === 'crown' ? { 'data-focused': focused } : null), kid)

    return h(
      'div',
      { className: 'dss-ui dss-ornament-layer' },
      showRails ? box('facet-rail', cr.x + 8, railY, renderRailSvg(false), 'left') : null,
      showRails ? box('facet-rail', cr.x + cr.w - 104, railY, renderRailSvg(true), 'right') : null,
      showCrown ? box('crown', geo.composerLeft + 10, geo.composerTop - 24, renderCrownSvg()) : null,
      showWings ? box('wing', Math.max(cr ? cr.x + 2 : 2, geo.composerLeft - 118), wingY, renderWingSvg(false), 'left') : null,
      showWings ? box('wing', geo.composerRight - 2, wingY, renderWingSvg(true), 'right') : null,
      showCorners && geo.isEmptyHome && !(prefs.dashboard && prefs.dashboardCollapsed) ? box('frame-corner', cr.x + 18, cr.y + 18, renderCornerSvg(0)) : null,
      showCorners ? box('frame-corner', cr.x + 18, cr.y + cr.h - 40, renderCornerSvg(-90)) : null,
      showCorners ? box('frame-corner', cr.x + cr.w - 40, cr.y + 52, renderCornerSvg(90)) : null
    )
  }

  /** 输入框上沿联动主角（运行时动态桥接本机 dsh-pet 透明动作，未安装自动降级蓝宝石鲸）+ 两只蓝宝石贴身跟宠。 */
  function PixelCompanions(props) {
    const prefs = props.prefs
    const geo = props.geo
    const lang = props.lang || 'zh'
    const btnRefs = useRef([null, null, null])
    const bodyRefs = useRef([null, null, null])
    const tipRefs = useRef([null, null, null])
    const vidRefs = useRef([null, null])
    const rippleHostRef = useRef(null)
    const stateRef = useRef(null)
    const boundsRef = useRef({ w: 680, railMin: 220, railMax: 580, dragMinX: 6, dragMaxX: 580, dragMinY: -160, dragMaxY: 4, animated: true, bridged: false })
    const dragRef = useRef(null)

    const PET_CLIPS = {
      idle: '待机呼吸休闲',
      walk: '开心小跑',
      drag: '被鼠标拖拽悬空反馈',
      tap1: '点击回应-开心跃动',
      tap2: '点击回应-元气挥手',
      nap: '原地小憩沉眠',
    }
    const petRoute = (() => {
      try {
        if (typeof document === 'undefined' || !document.baseURI) return ''
        const u = new URL(document.baseURI)
        const m = u.pathname.match(/^(.*)\/[^/]*$/)
        const pfx = m && m[1] && m[1] !== '/' ? m[1] : ''
        return pfx + '/dsh-pet-7340/thumb/main/'
      } catch (err) {
        return ''
      }
    })()
    const canBridge = Boolean(petRoute && typeof window !== 'undefined' && window.location && /^(https?|dsh-app|file):/.test(window.location.protocol || ''))
    const [bridge, setBridge] = useState(canBridge ? 'probing' : 'fallback')
    const [heroClip, setHeroClip] = useState('idle')
    const [frontSlot, setFrontSlot] = useState(0)
    const [slotClips, setSlotClips] = useState(['idle', ''])
    const heroClipRef = useRef('idle')
    const frontRef = useRef(0)
    const tapLockRef = useRef(0)

    const switchHeroClip = (next) => {
      if (heroClipRef.current === next) return
      heroClipRef.current = next
      setHeroClip(next)
    }

    useEffect(() => {
      if (bridge === 'fallback') return
      const curFront = frontRef.current
      if (slotClips[curFront] === heroClip) return
      const back = curFront === 0 ? 1 : 0
      setSlotClips((prev) => (back === 0 ? [heroClip, prev[1]] : [prev[0], heroClip]))
    }, [heroClip, bridge])

    const heroLines = lang === 'en' ? ['Sapphire Ready ✦', 'Let us explore~', 'Hey, not the tail!'] : ['蓝宝石算力就绪 ✦', '今天也要一起探索哦~', '尾巴别乱摸啦!']
    const sprites = [
      { id: 'whale', role: 'hero', comp: PixelWhale, msg: heroLines[0], grab: lang === 'en' ? 'Whoa~ put me down!' : '呀、别拎着晃啦~', spd: 38, g: 980, bnc: 0.42, bobA: 1.5, bobF: 2.1, hopW: 0, w: 100, floatY: 0 },
      { id: 'jelly', role: 'pet', comp: PixelJelly, msg: 'Crystal Jelly 💎', grab: lang === 'en' ? 'Floaty~' : '轻点飘呀~', spd: 46, g: 620, bnc: 0.56, bobA: 3.4, bobF: 2.1, hopW: 0, w: 46, floatY: -18, ox: -54 },
      { id: 'shard', role: 'pet', comp: PixelShard, msg: 'Star Shard ✦', grab: lang === 'en' ? 'Sparkle!' : '飞高高 ✦', spd: 52, g: 1180, bnc: 0.52, bobA: 2.0, bobF: 3.1, hopW: 4.5, w: 40, floatY: 0, ox: 58 },
    ]

    const active = Boolean(prefs.enabled && prefs.companions && geo && geo.hasComposer)
    const cw = Math.max(240, (geo && geo.composerWidth) || 680)
    const railMax = Math.max(80, cw - 112)
    const railMin = geo && geo.isEmptyHome ? Math.max(18, Math.min(railMax - 120, Math.round(cw * 0.48))) : Math.max(18, Math.min(railMax - 160, 224))
    boundsRef.current = {
      w: cw,
      railMin,
      railMax,
      dragMinX: 6,
      dragMaxX: Math.max(80, cw - 60),
      dragMinY: -Math.min(180, Math.max(68, ((geo && geo.composerTop) || 400) - 140)),
      dragMaxY: 4,
      animated: prefs.motion !== 'off',
      bridged: bridge === 'ready',
    }

    const showTip = (idx, text, dur) => {
      const p = stateRef.current && stateRef.current[idx]
      if (!p) return
      p.tip = text
      p.tipUntil = Date.now() + (dur || 1500)
      const el = tipRefs.current[idx]
      if (el) {
        el.textContent = text
        el.style.display = text ? 'block' : 'none'
      }
    }

    const spawnRipple = (x, w) => {
      const host = rippleHostRef.current
      if (!host || typeof document === 'undefined' || !document.createElement) return
      const ring = document.createElement('span')
      ring.className = 'dss-pet-ripple'
      ring.style.left = Math.round(x + (w || 50) * 0.5) + 'px'
      host.appendChild(ring)
      setTimeout(() => {
        if (ring.parentNode) ring.parentNode.removeChild(ring)
      }, 600)
    }

    const applyTransform = (idx, p, nowSec, bridged) => {
      const btnEl = btnRefs.current[idx]
      const bodyEl = bodyRefs.current[idx]
      if (!btnEl || !bodyEl) return
      const sp = sprites[idx]
      let bobY = sp.floatY || 0
      if (p.worry) bobY -= Math.abs(Math.sin(nowSec * 12 + idx * 1.3)) * 10
      else if (p.mode === 'idle') bobY += Math.sin(nowSec * sp.bobF + idx * 2.1) * (idx === 0 && bridged ? 0.6 : sp.bobA)
      else if (p.mode === 'walk') bobY += sp.hopW ? -Math.abs(Math.sin(nowSec * 9.5 + idx)) * sp.hopW : Math.sin(nowSec * 6.5 + idx) * (idx === 0 && bridged ? 0.8 : 1.5)
      btnEl.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + (p.y + bobY).toFixed(1) + 'px,0)'
      btnEl.setAttribute('data-dragging', p.mode === 'drag' ? 'true' : 'false')
      const sc = p.mode === 'drag' ? 1.08 : 1
      bodyEl.style.transform =
        'scaleX(' + p.facing + ') rotate(' + p.tilt.toFixed(1) + 'deg) scale(' + (p.sx * sc).toFixed(3) + ',' + (p.sy * sc).toFixed(3) + ')'
    }

    useEffect(() => {
      if (!active) return undefined
      const b0 = boundsRef.current
      if (!stateRef.current) {
        const hx = Math.max(b0.railMin, b0.railMax - 64)
        const mkP = (x, wait) => ({ x, y: 0, vx: 0, vy: 0, sx: 1, sy: 1, tilt: 0, facing: 1, mode: 'idle', targetX: x, wait: wait || 0, idleSec: 0, worry: false, worryCd: 0, tip: '', tipUntil: 0 })
        stateRef.current = [mkP(hx, 3.4), mkP(Math.max(b0.dragMinX, hx - 54)), mkP(Math.min(b0.dragMaxX, hx + 58))]
      }
      let rafId = 0
      let lastTs = 0
      let stopped = false

      const step = (ts) => {
        if (stopped) return
        if (typeof document !== 'undefined' && document.hidden) {
          lastTs = 0
          rafId = 0
          return
        }
        const dt = lastTs ? Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000)) : 0.016
        lastTs = ts
        const nowSec = ts * 0.001
        const nowMs = Date.now()
        const b = boundsRef.current
        const list = stateRef.current
        const hero = list[0]
        const heroDragged = hero.mode === 'drag'

        for (let i = 0; i < list.length; i++) {
          const p = list[i]
          const sp = sprites[i]
          const maxX = i === 0 ? b.railMax : b.dragMaxX
          p.sx += (1 - p.sx) * Math.min(1, dt * 14)
          p.sy += (1 - p.sy) * Math.min(1, dt * 14)
          if (p.mode !== 'drag') p.tilt += (0 - p.tilt) * Math.min(1, dt * 10)
          if (p.worryCd > 0) p.worryCd -= dt
          if (p.tip && nowMs > p.tipUntil) {
            p.tip = ''
            const el = tipRefs.current[i]
            if (el) el.style.display = 'none'
          }
          p.worry = false

          if (p.mode === 'drag') {
            p.x = clamp(p.x, b.dragMinX, maxX)
            p.y = clamp(p.y, b.dragMinY, b.dragMaxY)
            if (i === 0) switchHeroClip('drag')
          } else if (p.mode === 'fall') {
            p.vy += sp.g * dt
            p.x += p.vx * dt
            p.y += p.vy * dt
            if (p.x < b.dragMinX) {
              p.x = b.dragMinX
              p.vx = Math.abs(p.vx) * 0.52
            } else if (p.x > maxX) {
              p.x = maxX
              p.vx = -Math.abs(p.vx) * 0.52
            }
            if (p.y >= 0) {
              p.y = 0
              if (Math.abs(p.vy) > 68) {
                p.sx = 1.22
                p.sy = 0.78
                spawnRipple(p.x, sp.w)
                p.vy = -p.vy * sp.bnc
                p.vx *= 0.64
              } else {
                p.vy = 0
                p.vx = 0
                p.sx = 1.1
                p.sy = 0.9
                if (i === 0 && (p.x < b.railMin || p.x > b.railMax)) {
                  p.mode = 'walk'
                  p.targetX = clamp(p.x, b.railMin + 8, b.railMax - 8)
                } else {
                  p.mode = 'idle'
                  p.wait = 3.2 + Math.random() * 3.5
                  if (i === 0 && nowMs > tapLockRef.current) switchHeroClip('idle')
                }
                if (i === 0) {
                  for (let k = 1; k < list.length; k++) {
                    if (list[k].mode !== 'drag' && list[k].mode !== 'fall') {
                      list[k].mode = 'fall'
                      list[k].vy = -125
                      list[k].vx = 0
                    }
                  }
                }
              }
            }
          } else if (b.animated) {
            if (i === 0) {
              if (p.mode === 'walk') {
                const dx = p.targetX - p.x
                const dist = Math.abs(dx)
                if (dist <= 1.5) {
                  p.x = p.targetX
                  p.mode = 'idle'
                  p.wait = 4.6 + Math.random() * 4.2
                  p.idleSec = 0
                  if (nowMs > tapLockRef.current) switchHeroClip('idle')
                } else {
                  const dir = dx > 0 ? 1 : -1
                  p.facing = dir
                  p.x = clamp(p.x + dir * Math.min(dist, sp.spd * dt), b.dragMinX, b.railMax)
                  if (nowMs > tapLockRef.current) switchHeroClip('walk')
                }
              } else {
                p.x = clamp(p.x, b.railMin, b.railMax)
                p.wait -= dt
                p.idleSec += dt
                if (nowMs > tapLockRef.current) {
                  if (p.idleSec > 13 && heroClipRef.current === 'idle') switchHeroClip('nap')
                  else if (p.idleSec <= 13 && heroClipRef.current !== 'idle') switchHeroClip('idle')
                }
                if (p.wait <= 0 && nowMs > tapLockRef.current) {
                  const span = Math.max(24, b.railMax - b.railMin)
                  const tx = b.railMin + Math.random() * span
                  p.targetX = Math.abs(tx - p.x) < 42 ? clamp(p.x + (p.x > b.railMin + span * 0.5 ? -68 : 68), b.railMin, b.railMax) : tx
                  p.mode = 'walk'
                  p.idleSec = 0
                }
              }
            } else {
              const anchorX = clamp(hero.x + sp.ox * hero.facing, b.dragMinX, b.dragMaxX)
              const dx = anchorX - p.x
              const dist = Math.abs(dx)
              if (heroDragged) {
                p.worry = true
                p.mode = 'idle'
                p.facing = hero.x >= p.x ? 1 : -1
                if (p.worryCd <= 0) {
                  p.worryCd = 2.6
                  showTip(i, i === 1 ? '!?' : '✦!', 1100)
                }
              } else if (dist > 8) {
                const dir = dx > 0 ? 1 : -1
                p.facing = dir
                p.mode = 'walk'
                p.x = clamp(p.x + dir * Math.min(dist, sp.spd * (dist > 90 ? 1.75 : 1) * dt), b.dragMinX, b.dragMaxX)
              } else {
                p.mode = 'idle'
                p.facing = hero.facing
              }
            }
          } else {
            p.x = clamp(p.x, b.dragMinX, maxX)
            p.y = 0
          }
          applyTransform(i, p, nowSec, b.bridged)
        }

        if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(step)
      }

      const onVis = () => {
        if (!stopped && typeof document !== 'undefined' && !document.hidden && !rafId && typeof requestAnimationFrame === 'function') {
          lastTs = 0
          rafId = requestAnimationFrame(step)
        }
      }

      if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(step)
      if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('visibilitychange', onVis)
      return () => {
        stopped = true
        if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId)
        if (typeof document !== 'undefined' && document.removeEventListener) document.removeEventListener('visibilitychange', onVis)
      }
    }, [active])

    if (!active) return null

    const onPointerDown = (idx, e) => {
      if (e && e.button !== undefined && e.button !== 0) return
      const p = stateRef.current && stateRef.current[idx]
      if (!p) return
      if (e && e.preventDefault) e.preventDefault()
      if (e && e.currentTarget && typeof e.currentTarget.setPointerCapture === 'function' && e.pointerId !== undefined) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch (err) {
          /* ignore */
        }
      }
      dragRef.current = { idx, pid: e.pointerId, startClientX: e.clientX, startClientY: e.clientY, startX: p.x, startY: p.y, lastClientX: e.clientX, lastTs: Date.now(), vx: 0, moved: false }
      p.mode = 'drag'
      p.vx = 0
      p.vy = 0
      p.sx = 0.94
      p.sy = 1.08
      if (idx === 0) {
        tapLockRef.current = 0
        switchHeroClip('drag')
      }
      showTip(idx, sprites[idx].grab, 1300)
    }

    const onPointerMove = (idx, e) => {
      const d0 = dragRef.current
      if (!d0 || d0.idx !== idx) return
      const p = stateRef.current && stateRef.current[idx]
      if (!p) return
      const b = boundsRef.current
      const dx = e.clientX - d0.startClientX
      const dy = e.clientY - d0.startClientY
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d0.moved = true
      const now = Date.now()
      const dt = Math.max(8, now - d0.lastTs) / 1000
      const instVx = (e.clientX - d0.lastClientX) / dt
      d0.vx = d0.vx * 0.55 + instVx * 0.45
      d0.lastClientX = e.clientX
      d0.lastTs = now
      p.x = clamp(d0.startX + dx, b.dragMinX, idx === 0 ? b.railMax : b.dragMaxX)
      p.y = clamp(d0.startY + dy, b.dragMinY, b.dragMaxY)
      if (Math.abs(instVx) > 25) p.facing = instVx > 0 ? 1 : -1
      p.tilt = clamp(d0.vx * 0.032, -16, 16)
    }

    const onPointerUp = (idx, e) => {
      const d0 = dragRef.current
      if (!d0 || d0.idx !== idx) return
      dragRef.current = null
      if (e && e.currentTarget && typeof e.currentTarget.releasePointerCapture === 'function' && e.pointerId !== undefined) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId)
        } catch (err) {
          /* ignore */
        }
      }
      const p = stateRef.current && stateRef.current[idx]
      if (!p) return
      if (!d0.moved) {
        if (idx === 0 && bridge === 'ready') {
          p.mode = 'idle'
          p.y = 0
          p.sx = 1.08
          p.sy = 0.92
          tapLockRef.current = Date.now() + 2600
          switchHeroClip(Math.random() < 0.5 ? 'tap1' : 'tap2')
          showTip(0, heroLines[Math.floor(Math.random() * heroLines.length)], 1800)
        } else {
          p.mode = 'fall'
          p.vx = 0
          p.vy = -205
          p.sx = 0.86
          p.sy = 1.18
          showTip(idx, sprites[idx].msg, 1500)
        }
      } else {
        p.mode = 'fall'
        p.vx = clamp(d0.vx * 0.42, -220, 220)
        p.vy = 20
      }
    }

    const onHeroSlotReady = (slotIdx) => {
      const vid = vidRefs.current[slotIdx]
      if (vid && typeof vid.play === 'function') {
        try {
          const pr = vid.play()
          if (pr && typeof pr.catch === 'function') pr.catch(() => {})
        } catch (err) {
          /* ignore */
        }
      }
      if (bridge === 'probing') setBridge('ready')
      if (slotClips[slotIdx] === heroClipRef.current) {
        frontRef.current = slotIdx
        setFrontSlot(slotIdx)
      }
    }

    const onHeroSlotError = (slotIdx) => {
      if (bridge === 'probing' && slotIdx === 0) setBridge('fallback')
    }

    const onHeroSlotEnded = (slotIdx) => {
      if (slotIdx === frontRef.current && (heroClipRef.current === 'tap1' || heroClipRef.current === 'tap2')) {
        tapLockRef.current = 0
        switchHeroClip('idle')
      }
    }

    const renderHeroStage = () => {
      if (bridge === 'fallback') return h(PixelWhale, null)
      const isOnce = (c) => c === 'tap1' || c === 'tap2'
      return h(
        'span',
        { className: 'dss-hero-stage' },
        bridge === 'probing' ? h(PixelWhale, null) : null,
        [0, 1].map((slotIdx) => {
          const clipKey = slotClips[slotIdx]
          const clipName = clipKey && PET_CLIPS[clipKey]
          if (!clipName) return null
          return h('video', {
            key: slotIdx,
            ref: (el) => {
              vidRefs.current[slotIdx] = el
            },
            className: 'dss-hero-vid',
            src: petRoute + encodeURIComponent(clipName) + '.webm',
            muted: true,
            autoPlay: true,
            playsInline: true,
            loop: !isOnce(clipKey),
            style: { opacity: bridge === 'ready' && frontSlot === slotIdx ? 1 : 0 },
            onLoadedData: () => onHeroSlotReady(slotIdx),
            onEnded: () => onHeroSlotEnded(slotIdx),
            onError: () => onHeroSlotError(slotIdx),
          })
        })
      )
    }

    const initHeroX = Math.max(railMin, railMax - 64)
    const initX = [initHeroX, Math.max(6, initHeroX - 54), Math.min(cw - 60, initHeroX + 58)]

    return h(
      'div',
      {
        className: 'dss-ui dss-companions',
        style: { left: geo.composerLeft + 'px', top: geo.companionsTop + 'px', width: cw + 'px' },
      },
      h('div', { ref: rippleHostRef, style: { position: 'absolute', inset: 0, pointerEvents: 'none' } }),
      sprites.map((item, idx) =>
        h(
          'button',
          {
            key: item.id,
            ref: (el) => {
              btnRefs.current[idx] = el
            },
            type: 'button',
            className: 'dss-sprite-btn',
            'data-pet': item.id,
            'data-role': item.role,
            'data-bridge': idx === 0 && bridge === 'ready' ? 'dsh-pet' : 'native',
            'data-dragging': 'false',
            'aria-label': item.msg,
            style: { transform: 'translate3d(' + initX[idx] + 'px,0px,0)' },
            onPointerDown: (e) => onPointerDown(idx, e),
            onPointerMove: (e) => onPointerMove(idx, e),
            onPointerUp: (e) => onPointerUp(idx, e),
            onPointerCancel: (e) => onPointerUp(idx, e),
          },
          h('span', {
            ref: (el) => {
              tipRefs.current[idx] = el
            },
            className: 'dss-sprite-tip',
            style: { display: 'none' },
          }),
          h(
            'span',
            {
              ref: (el) => {
                bodyRefs.current[idx] = el
              },
              className: 'dss-sprite-body',
            },
            idx === 0 ? renderHeroStage() : h(item.comp, null)
          )
        )
      )
    )
  }

  /** 复用设置分区：外观 / 光学 / 挂件 / 系统（供悬浮控制中心与原生设置页共用）。 */
  function AppearanceSection(props) {
    const { prefs, setPrefs, lang, t } = props
    return d(
      'group',
      gt(t('sectionColorMode')),
      h(SegmentGroup, { options: opts(t, ['dark', 'modeDark'], ['light', 'modeLight'], ['system', 'modeSystem']), value: prefs.colorMode, onChange: (id) => setPrefs({ colorMode: id }) }),
      gt(t('sectionTheme')),
      h(ThemeGrid, { prefs, setPrefs, lang }),
      gt(t('sectionAccent')),
      h(AccentRow, { prefs, setPrefs, lang }),
      gt(t('sectionCorners')),
      h(SegmentGroup, { options: opts(t, ['sharp', 'cornerSharp'], ['balanced', 'cornerBalanced'], ['soft', 'cornerSoft']), value: prefs.corners, onChange: (id) => setPrefs({ corners: id }) })
    )
  }

  function CraftSection(props) {
    const { prefs, setPrefs, t, alwaysExpand } = props
    const showSub = alwaysExpand || prefs.surface
    return d(
      'group',
      gt(t('sectionCraft')),
      sw(prefs, setPrefs, t, 'toggleSurface', 'surface'),
      showSub ? sw(prefs, setPrefs, t, 'toggleCaustic', 'causticEdge') : null,
      showSub ? sw(prefs, setPrefs, t, 'togglePointerGlow', 'pointerGlow') : null,
      showSub ? sl(prefs, setPrefs, t, 'labelSurfaceIntensity', 'surfaceIntensity', Math.round(prefs.surfaceIntensity * 100) + '%', 0, 1, 0.02) : null,
      sw(prefs, setPrefs, t, 'toggleFont', 'font'),
      gt(t('sectionMotion')),
      h(SegmentGroup, { options: opts(t, ['full', 'motionFull'], ['subtle', 'motionSubtle'], ['off', 'motionOff']), value: prefs.motion, onChange: (id) => setPrefs({ motion: id }) })
    )
  }

  function WidgetsSection(props) {
    const { prefs, setPrefs, t } = props
    return d(
      'group',
      gt(t('sectionWidgets')),
      sw(prefs, setPrefs, t, 'toggleDashboard', 'dashboard', { dashboardCollapsed: false }),
      sw(prefs, setPrefs, t, 'toggleCompanions', 'companions'),
      sw(prefs, setPrefs, t, 'toggleOrnaments', 'ornaments')
    )
  }

  function SystemSection(props) {
    const { prefs, setPrefs, t, inlineRestore, showStorageHint } = props
    const [feedback, setFeedback] = useState('')
    const importRef = useRef(null)
    const onExport = () => {
      const json = store.exportJson()
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(json).catch(() => {})
      }
      setFeedback(t('copiedHint'))
    }
    const onImportFile = (event) => {
      const file = event && event.target && event.target.files && event.target.files[0]
      if (!file || typeof file.text !== 'function') return
      file.text().then((text) => setFeedback(store.importJson(text) ? t('importedHint') : t('importError')), () => setFeedback(t('importError')))
    }
    const restoreBtn = prefs.enabled ? b('btn btn-danger', () => setPrefs({ enabled: false }), t('restoreOfficial')) : null
    return d(
      'group',
      gt(t('sectionSystem')),
      d(
        'btn-row',
        b('btn', onExport, t('exportConfig')),
        h('input', { ref: importRef, type: 'file', accept: 'application/json,.json', className: 'dss-file-input', onChange: onImportFile }),
        b('btn', () => importRef.current && importRef.current.click(), t('importConfig')),
        b('btn', () => store.reset(), t('resetDefaults')),
        inlineRestore ? restoreBtn : null
      ),
      !inlineRestore ? restoreBtn : null,
      feedback ? d('notice', feedback) : null,
      showStorageHint && store.channel() === 'localStorage' ? d('notice', t('statusStorageLocal')) : null
    )
  }

  /** 右上角融合控制中心 + 首页概览卡 + 像素伴侣统一覆盖层。 */
  function StudioOverlay() {
    const [prefs, setPrefs] = usePrefs()
    const [tab, setTab] = useState('appearance')
    const [geo, setGeo] = useState(() => getComposerGeo())
    const lang = getLang()
    const t = createTranslator(lang)
    const diag = getDiagnostics()

    useEffect(() => {
      const update = () => {
        const next = getComposerGeo()
        setGeo((prev) =>
          'hasComposer isEmptyHome centerX dashBottom dashMaxHeight composerLeft composerWidth composerTop composerFocused companionsLeft companionsTop'
            .split(' ')
            .every((k) => prev[k] === next[k])
            ? prev
            : next
        )
      }
      update()
      const timer = setInterval(update, 500)
      const win = typeof window !== 'undefined' ? window : null
      if (win && typeof win.addEventListener === 'function') win.addEventListener('resize', update)
      return () => {
        clearInterval(timer)
        if (win && typeof win.removeEventListener === 'function') win.removeEventListener('resize', update)
      }
    }, [prefs.enabled, prefs.dashboard, prefs.dashboardCollapsed])

    const tabs = opts(t, ['appearance', 'tabAppearance'], ['craft', 'tabCraft'], ['ambient', 'tabAmbient'], ['widgets', 'tabWidgets'], ['system', 'tabSystem'])

    return d(
      null,
      h(OpticalOrnaments, { prefs, geo }),
      h(HomeDashboard, { prefs, setPrefs, geo, lang, t }),
      h(PixelCompanions, { prefs, geo, lang }),
      prefs.dockVisible
        ? d(
            'ui',
            h(
              'button',
              {
                type: 'button',
                className: 'dss-launcher',
                'data-enabled': String(Boolean(prefs.enabled)),
                title: t('dockTooltip'),
                'aria-label': t('dockTooltip'),
                onClick: () => setPrefs({ dockOpen: !prefs.dockOpen }),
              },
              h(GemIcon, { size: 16 })
            ),
            prefs.dockOpen
              ? h(
                  'div',
                  { className: 'dss-drawer', role: 'region', 'aria-label': t('pluginTitle') },
                  d(
                    'head',
                    d('brand', h(GemIcon, { size: 17 }), d(null, d('brand-title', t('pluginTitle')), d('brand-sub', 'v' + VERSION + ' · ' + t('shortcutHint')))),
                    h('button', { type: 'button', className: 'dss-icon-btn', title: t('dockClose'), 'aria-label': t('dockClose'), onClick: () => setPrefs({ dockOpen: false }) }, '×')
                  ),
                  diag && diag.conflict && diag.conflict.conflict
                    ? h('div', { className: 'dss-notice dss-warn', style: { marginBottom: '8px' } }, t('statusConflict'))
                    : null,
                  !prefs.enabled
                    ? d('group', d('notice', t('officialModeHint')), b('btn btn-primary', () => setPrefs({ enabled: true }), t('reEnableSkin')))
                    : d(
                        null,
                        d(
                          'tabs',
                          tabs.map((item) =>
                            h('button', { key: item.id, type: 'button', className: 'dss-tab', 'data-active': String(tab === item.id), onClick: () => setTab(item.id) }, item.label)
                          )
                        ),
                        tab === 'appearance' ? h(AppearanceSection, { prefs, setPrefs, lang, t }) : null,
                        tab === 'craft' ? h(CraftSection, { prefs, setPrefs, t, alwaysExpand: false }) : null,
                        tab === 'ambient' ? h(WallpaperSection, { prefs, setPrefs, t }) : null,
                        tab === 'widgets' ? h(WidgetsSection, { prefs, setPrefs, t }) : null,
                        tab === 'system' ? h(SystemSection, { prefs, setPrefs, t, inlineRestore: false, showStorageHint: false }) : null
                      )
                )
              : null
          )
        : null
    )
  }

  /** DSH 原生设置页分区（settings.section）。 */
  function SettingsSection() {
    const [prefs, setPrefs] = usePrefs()
    const lang = getLang()
    const t = createTranslator(lang)
    const diag = getDiagnostics()

    return d(
      'ui settings',
      diag && diag.conflict && diag.conflict.conflict ? d('notice warn', t('statusConflict')) : null,
      diag && diag.drift && diag.drift.drifted ? d('notice warn', t('statusDrift')) : null,
      d(
        'group',
        sw(prefs, setPrefs, t, 'masterEnable', 'enabled'),
        sw(prefs, setPrefs, t, 'toggleDock', 'dockVisible')
      ),
      prefs.enabled
        ? d(
            'settings',
            h(AppearanceSection, { prefs, setPrefs, lang, t }),
            h(CraftSection, { prefs, setPrefs, t, alwaysExpand: true }),
            h(WallpaperSection, { prefs, setPrefs, t }),
            h(WidgetsSection, { prefs, setPrefs, t })
          )
        : d('group', d('notice', t('officialModeHint')), b('btn btn-primary', () => setPrefs({ enabled: true }), t('reEnableSkin'))),
      h(SystemSection, { prefs, setPrefs, t, inlineRestore: true, showStorageHint: true })
    )
  }

  return { StudioOverlay, SettingsSection }
}
