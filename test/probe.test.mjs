import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

const PROBE_SELECTOR = '[data-dsh-skin-probe-marker]'

function byName(report) {
  return Object.fromEntries(report.checks.map((check) => [check.name, check]))
}

test('bundle 以 id dsh-skin 注册并导出 apply', () => {
  const host = createHost()
  try {
    assert.equal(host.id, 'dsh-skin')
    assert.equal(typeof host.exports.apply, 'function')
    assert.equal(host.exports.name, 'dsh-skin')
    // 客户端模块导出的 inject 必须是 ctx 服务名，不是包名；阶段 1 只依赖主题服务
    assert.ok(Array.isArray(host.exports.inject))
    assert.deepEqual(host.exports.inject, ['theme'])
  } finally {
    host.restore()
  }
})

test('apply 挂出唯一标记并发布探针报告', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
    assert.equal(host.document.documentElement.getAttribute('data-dsh-skin-probe'), 'loaded')
    assert.equal(host.window.__dshSkinProbe, report)
    assert.ok(report.checks.length > 0)
    assert.equal(report.marker, true)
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
    // 探针自己的空覆盖层必须已经撤销，不留任何外观改动
    assert.equal(host.themeState.layers.filter((layer) => layer.source === 'dsh-skin:probe').length, 0)
  } finally {
    host.restore()
  }
})

test('探针记录 slot 与设置能力', () => {
  const host = createHost()
  try {
    const checks = byName(host.apply())
    assert.equal(checks['slots.register'].ok, true)
    assert.equal(checks['settings.configForms'].ok, true)
  } finally {
    host.restore()
  }
})

test('重复 apply 不叠加标记', () => {
  const host = createHost()
  try {
    host.apply()
    host.apply()
    host.apply()
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})

test('停用后 DOM、属性与全局报告全部还原', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)

    host.dispose()

    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 0)
    assert.equal(host.document.documentElement.getAttribute('data-dsh-skin-probe'), null)
    assert.equal(host.window.__dshSkinProbe, undefined)
  } finally {
    host.restore()
  }
})

test('停用后再 apply 仍然只有一个标记', () => {
  const host = createHost()
  try {
    host.apply()
    host.dispose()
    host.apply()
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})

test('缺少主题服务时不抛错，报告标记失败', () => {
  const host = createHost({ theme: undefined })
  try {
    const report = host.apply()
    const checks = byName(report)
    assert.equal(checks['theme.service'].ok, false)
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})

test('宿主模块缺失只记录不抛出', () => {
  const host = createHost({ modules: {} })
  try {
    const report = host.apply()
    const checks = byName(report)
    assert.equal(checks['require:react'].ok, false)
    assert.equal(checks['require:react/jsx-runtime'].ok, false)
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})

test('ctx.effect 回调必须返回 disposer（真实宿主会立刻执行回调）', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.equal(report.marker, true)
    // 恰好登记一个回收函数；标记仍在，说明回调没有被当成清理函数立刻执行
    assert.deepEqual(host.registeredEffects(), ['dsh-skin: teardown'])
    assert.equal(host.document.querySelectorAll(PROBE_SELECTOR).length, 1)
    assert.equal(host.document.documentElement.getAttribute('data-dsh-skin-probe'), 'loaded')
  } finally {
    host.restore()
  }
})

test('假宿主拒绝不返回 disposer 的 effect（防止把 teardown 当回调传进去）', () => {
  const host = createHost()
  try {
    // 这正是阶段 1 真机踩到的坑：宿主立刻执行回调并要求返回函数，
    // 传清理函数本身会让标记在同一毫秒被撤掉，界面上什么都看不到。
    assert.throws(() => host.ctx.effect(() => {}), /Invalid effect/)
    assert.throws(() => host.ctx.effect(() => undefined), /Invalid effect/)
    assert.deepEqual(host.registeredEffects(), [])
  } finally {
    host.restore()
  }
})

test('主题服务就绪时记录 API 形态、快照与令牌目录', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.ok(report.themeApi.includes('overrideTokens'))
    assert.ok(report.themeApi.includes('exportInspectTokens'))
    assert.ok(report.themeApi.includes('register'))
    assert.ok(report.themeApi.includes('setTheme'))
    assert.equal(report.themeTokens, 107)
    assert.equal(report.themeTokenNames.length, 107)
    assert.equal(report.themeSnapshot.activeId, 'dark')
    assert.equal(report.themeSnapshot.preference, 'system')
    // 不允许把 Object.prototype 的通用方法当成主题 API
    assert.ok(!report.themeApi.includes('hasOwnProperty'))
  } finally {
    host.restore()
  }
})

test('报告记录 cordis 注册表里的服务名', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.deepEqual(report.registry, ['configForms', 'slots', 'theme'])
  } finally {
    host.restore()
  }
})
