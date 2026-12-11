/**
 * 兼容性诊断层（含真实宿主白名单修复）：
 * - 跳过官方 @deepseek-ai/* 样式表，不再把官方主题包误报为第三方冲突皮肤；
 * - 提供只读会话与工作区统计采集器，用于驱动首页蓝宝石数据概览卡与热力图。
 */

function describeError(error) {
  return error instanceof Error ? error.message : String(error)
}

function readService(ctx, name) {
  if (!ctx) return undefined
  try {
    if (typeof ctx.get === 'function') {
      const value = ctx.get(name)
      if (value !== undefined) return value
    }
  } catch (err) {
    /* ignore */
  }
  try {
    return ctx[name]
  } catch (err) {
    return undefined
  }
}

function listRegistry(ctx) {
  try {
    const store = ctx && ctx.reflect && ctx.reflect.store
    if (!store) return []
    return Reflect.ownKeys(store)
      .map((key) => String(key))
      .sort()
  } catch (err) {
    return []
  }
}

function addCheck(report, name, ok, detail) {
  report.checks.push({ name, ok: Boolean(ok), detail: detail === undefined ? '' : String(detail) })
}

function checkTokenDrift(themeService, overrideKeys) {
  const result = { checked: false, hostCount: -1, unknownAlias: [], drifted: false }
  if (!themeService || typeof themeService.exportInspectTokens !== 'function') return result
  try {
    const inspect = themeService.exportInspectTokens()
    if (!Array.isArray(inspect)) return result
    result.checked = true
    result.hostCount = inspect.length
    const hostNames = new Set()
    for (let i = 0; i < inspect.length; i++) {
      if (inspect[i] && typeof inspect[i].name === 'string') hostNames.add(inspect[i].name)
    }
    const realCatalog = Array.from(hostNames).some((n) => n === '--dsw-alias-bg-base' || n === '--dsw-alias-label-primary')
    if (!realCatalog) return result
    for (let i = 0; i < overrideKeys.length; i++) {
      const key = overrideKeys[i]
      if (key.indexOf('--dsw-alias-') === 0 && !hostNames.has(key)) {
        result.unknownAlias.push(key)
      }
    }
    result.drifted = result.unknownAlias.length > 0
  } catch (err) {
    /* ignore */
  }
  return result
}

/**
 * 检测第三方皮肤插件冲突（白名单排除官方 @deepseek-ai/* 与本插件自身）。
 */
function detectSkinConflict(doc) {
  const seen = new Set()
  if (!doc) return { conflict: false, reasons: [] }
  try {
    const html = doc.documentElement
    const body = doc.body
    if (html && html.getAttribute) {
      const legacy = html.getAttribute('data-dsh-skin')
      if (legacy) seen.add('html[data-dsh-skin=' + legacy + ']')
    }
    if (body && body.getAttribute) {
      const dsSkin = body.getAttribute('data-ds-skin')
      if (dsSkin) seen.add('body[data-ds-skin=' + dsSkin + ']')
    }
    if (doc.querySelectorAll) {
      const styles = doc.querySelectorAll('style[data-plugin]')
      for (let i = 0; i < styles.length; i++) {
        const plugin = styles[i].getAttribute && styles[i].getAttribute('data-plugin')
        if (plugin && plugin !== PLUGIN_ID && plugin.indexOf('@deepseek-ai/') !== 0 && /skin|theme|appearance/i.test(plugin)) {
          seen.add('style[data-plugin=' + plugin + ']')
        }
      }
    }
  } catch (err) {
    /* ignore */
  }
  const reasons = Array.from(seen)
  return { conflict: reasons.length > 0, reasons }
}

/** 从可能是数组/Map/getter/snapshot 的对象里安全提取条目数组。 */
function extractList(svc, propNames) {
  if (!svc) return []
  for (let i = 0; i < propNames.length; i++) {
    const k = propNames[i]
    try {
      const v = typeof svc[k] === 'function' ? svc[k]() : svc[k]
      if (Array.isArray(v)) return v
      if (v && typeof v === 'object') {
        if (Array.isArray(v.items)) return v.items
        if (Array.isArray(v.list)) return v.list
        if (Array.isArray(v.sessions)) return v.sessions
        if (Array.isArray(v.workspaces)) return v.workspaces
        if (v instanceof Map) return Array.from(v.values())
      }
    } catch (err) {
      /* ignore */
    }
  }
  return []
}

/** 从侧栏时间文案（如 "16h" / "2d" / "1个月" / "刚刚"）估算大致毫秒时间戳。 */
function parseRelativeAgeMs(text, nowMs) {
  if (!text) return null
  const s = String(text).trim()
  const rules = [
    [/(\d+)\s*(?:m|min|分钟)/i, 6e4],
    [/(\d+)\s*(?:h|hr|小时)/i, 36e5],
    [/(\d+)\s*(?:d|天)/i, 864e5],
    [/(\d+)\s*(?:w|周)/i, 6048e5],
    [/(\d+)\s*(?:mo|个月)/i, 2592e6],
  ]
  for (let i = 0; i < rules.length; i++) {
    const m = s.match(rules[i][0])
    if (m) return nowMs - Number(m[1]) * rules[i][1]
  }
  if (/刚刚|just now|今天|today/i.test(s)) return nowMs
  if (/昨天|yesterday/i.test(s)) return nowMs - 864e5
  return null
}

/**
 * 采集真实本地工作台统计（严格只读，零数据上传，无服务时自动降级到侧栏 DOM 统计）。
 */
function collectWorkspaceStats(ctx, doc) {
  const now = new Date()
  const nowMs = now.getTime()
  const dayMs = 86400 * 1000
  const dayKey = (ts) => {
    const d = new Date(ts)
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
  }

  const sessionsSvc = readService(ctx, 'sessions')
  const workspacesSvc = readService(ctx, 'workspaces')

  const rawSessions = extractList(sessionsSvc, ['getSessions', 'list', 'getSnapshot', 'snapshot', 'sessions', 'items'])
  const rawWorkspaces = extractList(workspacesSvc, ['getWorkspaces', 'list', 'getSnapshot', 'snapshot', 'workspaces', 'items'])

  const timestamps = []
  for (let i = 0; i < rawSessions.length; i++) {
    const item = rawSessions[i]
    if (!item || typeof item !== 'object') continue
    const ts = item.updatedAt || item.lastActiveAt || item.createdAt || item.timestamp
    if (typeof ts === 'number' && ts > 1e12) timestamps.push(ts)
    else if (typeof ts === 'number' && ts > 1e9) timestamps.push(ts * 1000)
    else if (typeof ts === 'string') {
      const parsed = Date.parse(ts)
      if (!isNaN(parsed)) timestamps.push(parsed)
    }
  }

  const workspaceNames = []
  for (let i = 0; i < rawWorkspaces.length; i++) {
    const w = rawWorkspaces[i]
    const label = (w && (w.name || w.title || w.label || w.path)) || ''
    if (label && workspaceNames.indexOf(String(label)) < 0) workspaceNames.push(String(label))
  }

  // 若服务未返回列表，优雅降级读取侧栏 DOM 中已渲染的树项与时间标签
  let sessionCount = rawSessions.length
  if (sessionCount === 0) {
    const port = qs(doc, '[data-sidebar-scrollport]')
    if (port && port.querySelectorAll) {
      const rows = port.querySelectorAll('[role="treeitem"], [data-slot="sidebar.session.row.leading"]')
      if (rows.length > 0) {
        sessionCount = rows.length
        for (let i = 0; i < rows.length; i++) {
          const txt = rows[i].textContent || ''
          const ts = parseRelativeAgeMs(txt, nowMs)
          if (ts) timestamps.push(ts)
        }
      }
      if (workspaceNames.length === 0) {
        const wsNodes = port.querySelectorAll('[data-slot="sidebar.workspaces"] button, [data-slot="sidebar.workspaces"] [role="treeitem"]')
        for (let i = 0; i < wsNodes.length && workspaceNames.length < 12; i++) {
          const line = String(wsNodes[i].textContent || '').trim().split('\n')[0].trim()
          if (line && line.length <= 42 && workspaceNames.indexOf(line) < 0) workspaceNames.push(line)
        }
      }
    }
  }

  const dayCounts = new Map()
  let recent7d = 0
  let recent30d = 0
  for (let i = 0; i < timestamps.length; i++) {
    const ts = timestamps[i]
    const key = dayKey(ts)
    dayCounts.set(key, (dayCounts.get(key) || 0) + 1)
    if (nowMs - ts <= 7 * dayMs) recent7d++
    if (nowMs - ts <= 30 * dayMs) recent30d++
  }

  // 读取并合并本地活跃日记（仅存日期计数，零隐私上传），使热力图真实累加每天使用轨迹
  const todayKey = dayKey(nowMs)
  try {
    const ls = typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
    if (ls) {
      const kAct = 'dsh-sapphire-skin:activity:v1'
      const saved = JSON.parse(ls.getItem(kAct) || '{}')
      if (saved && typeof saved === 'object') {
        if (!saved[todayKey]) {
          saved[todayKey] = 1
          const keys = Object.keys(saved).sort()
          while (keys.length > 180) delete saved[keys.shift()]
          ls.setItem(kAct, JSON.stringify(saved))
        }
        for (const dk of Object.keys(saved)) {
          const n = Number(saved[dk]) || 0
          if (n > 0) dayCounts.set(dk, Math.max(dayCounts.get(dk) || 0, n))
        }
      }
    }
  } catch (err) {
    /* ignore */
  }
  if (!dayCounts.has(todayKey)) dayCounts.set(todayKey, 1)

  // 计算连续活跃天数（Streak）
  let streak = 0
  for (let d0 = 0; d0 < 180; d0++) {
    const k = dayKey(nowMs - d0 * dayMs)
    if ((dayCounts.get(k) || 0) > 0) streak++
    else break
  }

  // 生成严格对齐周一→周日的 18 周 × 7 天 = 126 格日历矩阵 + 顶部月份标尺
  const weeks = 18
  const totalDays = weeks * 7
  const todayDow = (now.getDay() + 6) % 7
  const endSundayMs = nowMs + (6 - todayDow) * dayMs
  const startMondayMs = endSundayMs - (totalDays - 1) * dayMs
  const cells = []
  const months = []
  let maxCount = 1
  let totalHits = 0
  let lastMCol = -3
  for (let idx = 0; idx < totalDays; idx++) {
    const ts = startMondayMs + idx * dayMs
    const dtObj = new Date(ts)
    const key = dayKey(ts)
    const future = key > todayKey
    const count = future ? 0 : dayCounts.get(key) || 0
    if (count > maxCount) maxCount = count
    totalHits += count
    const col = Math.floor(idx / 7)
    const dow = idx % 7
    if (dow === 0) {
      const m = dtObj.getMonth() + 1
      const prevM = idx >= 7 ? new Date(ts - 7 * dayMs).getMonth() + 1 : 0
      if ((col === 0 || m !== prevM) && col - lastMCol >= 2) {
        months.push({ col, month: m })
        lastMCol = col
      }
    }
    cells.push({ date: key, count, dow, isToday: key === todayKey, future })
  }
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i].count
    cells[i].level = c === 0 ? 0 : Math.min(4, Math.max(1, Math.ceil((c / maxCount) * 4)))
  }

  return {
    sessions: Math.max(sessionCount, timestamps.length),
    workspaces: workspaceNames.length,
    workspaceNames: workspaceNames.slice(0, 8),
    activeDays: dayCounts.size,
    streak: Math.max(streak, 1),
    todayCount: dayCounts.get(todayKey) || 1,
    totalHits,
    recent7d: Math.max(recent7d, 1),
    recent30d: Math.max(recent30d, recent7d, 1),
    months,
    heatmap: cells,
  }
}

function runHostProbe(ctx, requireFn, doc, overrideKeys, report) {
  const theme = readService(ctx, 'theme')
  addCheck(report, 'theme.service', Boolean(theme), theme ? 'ctx.theme present' : 'ctx.theme missing')

  if (theme) {
    try {
      const snap = typeof theme.getTheme === 'function' ? theme.getTheme() : undefined
      addCheck(report, 'theme.getTheme', Boolean(snap), snap ? 'snapshot ok' : 'no snapshot')
      if (snap) {
        report.themeSnapshot = {
          preference: snap.preference,
          fontSize: snap.fontSize,
          activeId: snap.active && snap.active.id,
          activeColorScheme: snap.active && snap.active.colorScheme,
          themeIds: Array.isArray(snap.themes) ? snap.themes.map((item) => item && item.id) : [],
          revision: snap.revision,
        }
      }
    } catch (err) {
      addCheck(report, 'theme.getTheme', false, describeError(err))
    }

    try {
      const tokens = typeof theme.exportInspectTokens === 'function' ? theme.exportInspectTokens() : undefined
      const count = Array.isArray(tokens) ? tokens.length : -1
      report.tokens = count
      report.themeTokens = count
      if (Array.isArray(tokens)) {
        report.themeTokenNames = tokens.slice(0, TOKEN_NAME_LIMIT).map((tok) => tok && tok.name)
      }
      addCheck(report, 'theme.exportInspectTokens', count >= 0, 'tokens=' + count)
    } catch (err) {
      addCheck(report, 'theme.exportInspectTokens', false, describeError(err))
    }

    try {
      const dispose = typeof theme.overrideTokens === 'function' ? theme.overrideTokens(PROBE_LAYER_SOURCE, {}) : undefined
      const ok = typeof dispose === 'function'
      if (ok) dispose()
      addCheck(report, 'theme.overrideTokens', ok, ok ? 'empty layer ok' : 'no disposer')
    } catch (err) {
      addCheck(report, 'theme.overrideTokens', false, describeError(err))
    }

    addCheck(report, 'theme.register', typeof theme.register === 'function', 'typeof register')
    addCheck(report, 'theme.setTheme', typeof theme.setTheme === 'function', 'typeof setTheme')

    const apiNames = new Set()
    try {
      const proto = Object.getPrototypeOf(theme)
      if (proto && proto !== Object.prototype) {
        Object.getOwnPropertyNames(proto).forEach((n) => apiNames.add(n))
      }
    } catch (err) {
      /* ignore */
    }
    try {
      Object.keys(theme).forEach((n) => {
        if (typeof theme[n] === 'function') apiNames.add(n)
      })
    } catch (err) {
      /* ignore */
    }
    report.themeApi = Array.from(apiNames)
      .filter((n) => n !== 'constructor')
      .sort()
  }

  const slots = readService(ctx, 'slots')
  addCheck(report, 'slots.register', Boolean(slots) && typeof slots.register === 'function', 'ctx.slots.register')
  addCheck(report, 'slots.inject', Boolean(slots) && typeof slots.inject === 'function', 'ctx.slots.inject')
  addCheck(report, 'settings.configForms', Boolean(readService(ctx, 'configForms')), 'ctx.configForms')

  for (let i = 0; i < SERVICE_CANDIDATES.length; i++) {
    const s = SERVICE_CANDIDATES[i]
    report.services[s] = Boolean(readService(ctx, s))
  }
  report.locale = Boolean(readService(ctx, 'locale') || readService(ctx, 'i18n'))
  report.registry = listRegistry(ctx)

  const modIds = ['react', '@deepseek-ai/dsh-client-ui-primitives']
  for (let i = 0; i < modIds.length; i++) {
    const id = modIds[i]
    try {
      const mod = requireFn(id)
      addCheck(report, 'require:' + id, Boolean(mod), 'resolved')
    } catch (err) {
      addCheck(report, 'require:' + id, false, describeError(err))
    }
  }

  report.drift = checkTokenDrift(theme, overrideKeys)
  report.conflict = detectSkinConflict(doc)
}
