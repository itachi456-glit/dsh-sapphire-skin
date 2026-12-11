import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

const ROOT_ATTR = 'data-dsh-sapphire-skin'
const SCHEME_ATTR = 'data-dsh-sapphire-scheme'
const CORNERS_ATTR = 'data-dsh-sapphire-corners'
const MOTION_ATTR = 'data-dsh-sapphire-motion'
const CAUSTIC_ATTR = 'data-dsh-sapphire-caustic'
const STYLE_ID = 'dsh-sapphire-skin-style'
const UI_STYLE_ID = 'dsh-sapphire-skin-ui-style'

function byName(report) {
  return Object.fromEntries(report.checks.map((check) => [check.name, check]))
}

test('bundle 以 id dsh-sapphire-skin 注册并导出 apply 与 ctx 服务名 inject', () => {
  const host = createHost()
  try {
    assert.equal(host.id, 'dsh-sapphire-skin')
    assert.equal(typeof host.exports.apply, 'function')
    assert.equal(host.exports.name, 'dsh-sapphire-skin')
    assert.deepEqual(host.exports.inject, ['theme', 'slots'])
  } finally {
    host.restore()
  }
})

test('apply 默认开启深海蓝宝暗夜光学态、微晶矩阵暗幕、棱镜顶光与收起的右上角控制入口', () => {
  const host = createHost()
  try {
    const report = host.apply()
    const html = host.document.documentElement
    assert.equal(html.getAttribute(ROOT_ATTR), report.version)
    assert.equal(html.getAttribute(SCHEME_ATTR), 'dark')
    assert.equal(html.getAttribute(CORNERS_ATTR), 'balanced')
    assert.equal(html.getAttribute(MOTION_ATTR), 'full')
    assert.equal(html.getAttribute(CAUSTIC_ATTR), 'on')
    assert.equal(host.window.__dshSapphireSkinProbe, report)
    assert.ok(host.document.getElementById(STYLE_ID))
    assert.ok(host.document.getElementById(UI_STYLE_ID))
    assert.equal(host.document.querySelectorAll('[data-dsh-sapphire-wallpaper]').length, 1)
    assert.equal(host.window.__dshSapphireSkin.prefs().dockOpen, false)
    // 智能联动宿主切换到 dark
    assert.ok(host.themeState.setThemeCalls.includes('dark'))
  } finally {
    host.restore()
  }
})

test('探针验证主题服务并立即撤销空覆盖层', () => {
  const host = createHost()
  try {
    const report = host.apply()
    const checks = byName(report)
    assert.equal(checks['theme.service'].ok, true)
    assert.equal(checks['theme.getTheme'].ok, true)
    assert.equal(checks['theme.exportInspectTokens'].ok, true)
    assert.equal(checks['theme.overrideTokens'].ok, true)
    assert.equal(report.tokens, 107)
    assert.equal(host.themeState.layers.filter((l) => l.source === 'dsh-sapphire-skin:probe').length, 0)
  } finally {
    host.restore()
  }
})

test('重复 apply 幂等：不叠加样式表、覆盖层、插槽、壁纸或快捷键监听', () => {
  const host = createHost()
  try {
    host.apply()
    host.apply()
    host.apply()

    assert.equal(host.themeState.layers.length, 1)
    assert.equal(host.slotsState.length, 2)
    assert.equal(host.document.querySelectorAll('[data-dsh-sapphire-wallpaper]').length, 1)
    assert.equal(host.document.querySelectorAll('#' + STYLE_ID).length, 1)
    assert.equal(host.document.querySelectorAll('#' + UI_STYLE_ID).length, 1)
    assert.equal(host.liveWindowListeners('keydown'), 1)
  } finally {
    host.restore()
  }
})

test('停用后 DOM、属性、CSS 变量、插槽、监听器、宿主主题偏好与全局对象 100% 零残留', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.document.querySelectorAll('[data-dsh-sapphire-wallpaper]').length, 1)
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-right-offset'), '14px')
    assert.equal(host.slotsState.length, 2)

    host.dispose()

    const html = host.document.documentElement
    assert.equal(host.themeState.layers.length, 0)
    assert.equal(host.slotsState.length, 0)
    assert.equal(host.document.querySelectorAll('[data-dsh-sapphire-wallpaper]').length, 0)
    assert.equal(host.document.querySelectorAll('#' + STYLE_ID).length, 0)
    assert.equal(host.document.querySelectorAll('#' + UI_STYLE_ID).length, 0)
    assert.equal(html.getAttribute(ROOT_ATTR), null)
    assert.equal(html.getAttribute(SCHEME_ATTR), null)
    assert.equal(html.getAttribute(CORNERS_ATTR), null)
    assert.equal(html.getAttribute(MOTION_ATTR), null)
    assert.equal(html.getAttribute(CAUSTIC_ATTR), null)
    assert.equal(html.style.getPropertyValue('--dss-right-offset'), '')
    assert.equal(host.window.__dshSapphireSkin, undefined)
    assert.equal(host.window.__dshSapphireSkinProbe, undefined)
    assert.equal(host.liveObservers(), 0)
    assert.equal(host.liveWindowListeners('keydown'), 0)
    // 卸载时自动恢复进入前的宿主 preference（system）
    assert.equal(host.themeState.setThemeCalls[host.themeState.setThemeCalls.length - 1], 'system')
  } finally {
    host.restore()
  }
})

test('快捷键 Alt+Shift+S 可切换悬浮工作台开关', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.window.__dshSapphireSkin.prefs().dockOpen, false)
    host.window.dispatchEvent('keydown', { altKey: true, shiftKey: true, key: 'S', preventDefault() {} })
    assert.equal(host.window.__dshSapphireSkin.prefs().dockOpen, true)
    host.window.dispatchEvent('keydown', { altKey: true, shiftKey: true, key: 's', preventDefault() {} })
    assert.equal(host.window.__dshSapphireSkin.prefs().dockOpen, false)
  } finally {
    host.restore()
  }
})

test('ctx.effect 严格遵循立即执行并返回 disposer 契约', () => {
  const host = createHost()
  try {
    host.apply()
    assert.deepEqual(host.registeredEffects(), ['dsh-sapphire-skin: teardown'])
    assert.throws(() => host.ctx.effect(() => undefined), /Invalid effect/)
  } finally {
    host.restore()
  }
})

test('缺少主题服务或 React 模块时降级运行不抛错', () => {
  const host = createHost({ theme: undefined, modules: {} })
  try {
    const report = host.apply()
    const checks = byName(report)
    assert.equal(checks['theme.service'].ok, false)
    assert.equal(checks['require:react'].ok, false)
    assert.equal(report.layer, false)
    assert.equal(report.ui, false)
    assert.ok(host.document.getElementById(STYLE_ID))
  } finally {
    host.restore()
  }
})
