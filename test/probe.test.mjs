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
    // 客户端模块导出的 inject 必须是 ctx 服务名，不是包名；阶段 1 不依赖任何服务
    assert.ok(Array.isArray(host.exports.inject))
    assert.deepEqual(host.exports.inject, [])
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
    // 空覆盖层必须已经撤销，宿主外观不受影响
    assert.equal(host.themeState.overrideLayers, 0)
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
