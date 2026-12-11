import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

const MARKER_SELECTOR = '[data-dsh-skin-probe-marker]'
const LAYER_SOURCE = 'dsh-skin'

/** 必须被覆盖的令牌分组代表（QUAL-01 的最小集合）。 */
const REQUIRED_TOKENS = [
  '--dsw-alias-bg-base',
  '--dsw-alias-bg-layer-1',
  '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-layer-3',
  '--dsw-alias-bg-overlay',
  '--dsw-alias-border-l1',
  '--dsw-alias-border-l2',
  '--dsw-alias-label-primary',
  '--dsw-alias-label-secondary',
  '--dsw-alias-label-tertiary',
  '--dsw-alias-brand-primary',
  '--dsw-alias-button-primary-fill',
  '--dsw-alias-button-primary-hover',
  '--dsw-alias-interactive-bg-hover',
  '--dsw-alias-state-business-primary',
  '--dsw-alias-markdown-code-block',
  '--dsw-alias-scrollbar-bg-l1',
  '--dsw-alias-tooltip-bg',
  '--dsw-alias-toast-bg',
  '--dsw-alias-menu-group-header-fill',
  '--dsw-specific-bubble',
  '--dsw-specific-sidebar-fill',
  '--dsw-specific-input-major',
]

function activeLayer(host) {
  return host.themeState.layers.find((layer) => layer.source === LAYER_SOURCE)
}

function markerText(host) {
  const found = host.document.querySelectorAll(MARKER_SELECTOR)
  return found.length === 1 ? found[0].textContent : null
}

test('apply 叠一层主题覆盖，source 为 dsh-skin', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.equal(report.layer, true)
    assert.equal(report.theme, 'sapphire-deep')
    assert.equal(host.themeState.layers.length, 1)
    const layer = activeLayer(host)
    assert.ok(layer, '应当存在 dsh-skin 覆盖层')
    assert.equal(report.layerTokens, Object.keys(layer.tokens).length)
    assert.ok(report.layerTokens >= 60, '覆盖令牌数量应当足够覆盖主要分组，实际 ' + report.layerTokens)
  } finally {
    host.restore()
  }
})

test('每个覆盖令牌都提供 light / dark 两个非空字符串', () => {
  const host = createHost()
  try {
    host.apply()
    const layer = activeLayer(host)
    for (const [name, value] of Object.entries(layer.tokens)) {
      assert.equal(typeof value, 'object', name + ' 必须是对象')
      assert.equal(typeof value.light, 'string', name + '.light 必须是字符串')
      assert.equal(typeof value.dark, 'string', name + '.dark 必须是字符串')
      assert.ok(value.light.length > 0, name + '.light 不能为空')
      assert.ok(value.dark.length > 0, name + '.dark 不能为空')
    }
  } finally {
    host.restore()
  }
})

test('覆盖层包含背景 / 描边 / 文字 / 按钮 / 状态 / 代码 / 滚动条 / 菜单各分组', () => {
  const host = createHost()
  try {
    host.apply()
    const names = Object.keys(activeLayer(host).tokens)
    for (const required of REQUIRED_TOKENS) {
      assert.ok(names.includes(required), '缺少令牌 ' + required)
    }
  } finally {
    host.restore()
  }
})

test('覆盖值不使用 !important', () => {
  const host = createHost()
  try {
    host.apply()
    const layer = activeLayer(host)
    for (const value of Object.values(layer.tokens)) {
      assert.ok(!value.light.includes('!important'))
      assert.ok(!value.dark.includes('!important'))
    }
  } finally {
    host.restore()
  }
})

test('主题引擎暴露 4 套自研蓝宝石主题', () => {
  const host = createHost()
  try {
    host.apply()
    const api = host.window.__dshSkin
    assert.ok(api, '应当暴露 window.__dshSkin')
    assert.deepEqual(
      api.themes.map((theme) => theme.id),
      ['sapphire-deep', 'cobalt-midnight', 'dawn-facet', 'glacier-mist'],
    )
    assert.equal(api.getTheme(), 'sapphire-deep')
    // 命名不得出现参考项目的字样
    for (const theme of api.themes) {
      assert.ok(!/prism|obsidian/i.test(theme.id))
      assert.ok(!/prism|obsidian/i.test(theme.label.zh))
      assert.ok(!/prism|obsidian/i.test(theme.label.en))
    }
  } finally {
    host.restore()
  }
})

test('setTheme 切换主题时替换同一层并更新标记与偏好', () => {
  const host = createHost()
  try {
    host.apply()
    const before = activeLayer(host)
    const beforeTokens = JSON.stringify(before.tokens)

    const ok = host.window.__dshSkin.setTheme('glacier-mist')
    assert.equal(ok, true)

    // 同一 source 只能有一层，旧层必须已经被撤销
    assert.equal(host.themeState.layers.length, 1)
    const after = activeLayer(host)
    assert.notEqual(after, before)
    assert.notEqual(JSON.stringify(after.tokens), beforeTokens)
    assert.equal(host.window.__dshSkin.getTheme(), 'glacier-mist')
    assert.equal(markerText(host), 'dsh-skin · 冰川雾蓝')
    assert.equal(host.storage.get('dsh-skin:theme'), 'glacier-mist')
  } finally {
    host.restore()
  }
})

test('未知主题 id 返回 false，不抛错也不动覆盖层', () => {
  const host = createHost()
  try {
    host.apply()
    const before = activeLayer(host)
    assert.equal(host.window.__dshSkin.setTheme('not-a-theme'), false)
    assert.equal(host.themeState.layers.length, 1)
    assert.equal(activeLayer(host), before)
    assert.equal(host.window.__dshSkin.getTheme(), 'sapphire-deep')
  } finally {
    host.restore()
  }
})

test('停用后主题层、标记与调试接口全部还原', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.themeState.layers.length, 1)

    host.dispose()

    assert.equal(host.themeState.layers.length, 0)
    assert.equal(host.document.querySelectorAll(MARKER_SELECTOR).length, 0)
    assert.equal(host.window.__dshSkin, undefined)
    assert.equal(host.window.__dshSkinProbe, undefined)
  } finally {
    host.restore()
  }
})

test('主题选择跨重新加载保留', () => {
  const host = createHost()
  try {
    host.apply()
    host.window.__dshSkin.setTheme('cobalt-midnight')
    host.dispose()

    const report = host.apply()
    assert.equal(report.theme, 'cobalt-midnight')
    assert.equal(host.window.__dshSkin.getTheme(), 'cobalt-midnight')
  } finally {
    host.restore()
  }
})

test('重复 apply 不叠加主题层', () => {
  const host = createHost()
  try {
    host.apply()
    host.apply()
    host.apply()
    assert.equal(host.themeState.layers.length, 1)
    assert.equal(host.document.querySelectorAll(MARKER_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})

test('缺少主题服务时插件仍可加载，只是没有覆盖层', () => {
  const host = createHost({ theme: undefined })
  try {
    const report = host.apply()
    assert.equal(report.layer, false)
    assert.equal(host.document.querySelectorAll(MARKER_SELECTOR).length, 1)
  } finally {
    host.restore()
  }
})
