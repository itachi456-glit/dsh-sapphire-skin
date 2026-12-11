import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

const LAYER_SOURCE = 'dsh-sapphire-skin'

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
  return host.themeState.layers.find((l) => l.source === LAYER_SOURCE)
}

test('覆盖层包含全部必要分组且每个令牌均为非空 { light, dark } 双值', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.equal(report.layer, true)
    const layer = activeLayer(host)
    assert.ok(layer)
    const keys = Object.keys(layer.tokens)
    assert.ok(keys.length >= 80)
    for (const req of REQUIRED_TOKENS) {
      assert.ok(keys.includes(req), '缺少必要令牌 ' + req)
    }
    for (const [name, val] of Object.entries(layer.tokens)) {
      assert.equal(typeof val.light, 'string', name + '.light')
      assert.equal(typeof val.dark, 'string', name + '.dark')
      assert.ok(val.light.length > 0 && val.dark.length > 0)
      assert.ok(!val.light.includes('!important') && !val.dark.includes('!important'))
    }
  } finally {
    host.restore()
  }
})

test('4 套原创蓝宝石主题联动明暗模式，5 档强调色即时切换且不叠加图层', () => {
  const host = createHost()
  try {
    host.apply()
    const api = host.window.__dshSapphireSkin
    assert.deepEqual(
      api.themes.map((t) => t.id),
      ['sapphire-abyss', 'cobalt-slate', 'crystal-porcelain', 'glacier-mist']
    )
    assert.deepEqual(
      api.accents.map((a) => a.id),
      ['auto', 'royal', 'cyan', 'indigo', 'titanium']
    )

    const beforeBrand = activeLayer(host).tokens['--dsw-alias-brand-primary'].dark
    api.setPrefs({ accent: 'cyan' })
    const afterBrand = activeLayer(host).tokens['--dsw-alias-brand-primary'].dark
    assert.notEqual(afterBrand, beforeBrand)
    assert.equal(host.themeState.layers.length, 1)

    assert.equal(api.setTheme('crystal-porcelain'), true)
    assert.equal(api.getTheme(), 'crystal-porcelain')
    assert.equal(api.prefs().colorMode, 'light')
    assert.equal(host.themeState.setThemeCalls[host.themeState.setThemeCalls.length - 1], 'light')
    assert.equal(api.setTheme('non-existent'), false)
    assert.equal(host.themeState.layers.length, 1)
  } finally {
    host.restore()
  }
})

test('WCAG 2.1 对比度门禁：4 主题 × 2 明暗 × 5 强调色全量达标', () => {
  const host = createHost()
  try {
    host.apply()
    const api = host.window.__dshSapphireSkin
    // 切换纯净无纹模式读取真实实色令牌
    api.setPrefs({ wallpaper: 'none' })
    const schemes = ['light', 'dark']

    for (const theme of api.themes) {
      for (const accent of api.accents) {
        api.setPrefs({ theme: theme.id, accent: accent.id, wallpaper: 'none' })
        const layer = activeLayer(host).tokens
        for (const scheme of schemes) {
          const canvas = layer['--dsw-alias-bg-base'][scheme]
          const surface1 = layer['--dsw-alias-bg-layer-1'][scheme]
          const bubble = layer['--dsw-specific-bubble'][scheme]
          const text1 = layer['--dsw-alias-label-primary'][scheme]
          const text2 = layer['--dsw-alias-label-secondary'][scheme]
          const text3 = layer['--dsw-alias-label-tertiary'][scheme]
          const accentFill = layer['--dsw-alias-button-primary-fill'][scheme]
          const onAccent = layer['--dsw-alias-label-primary-foreground'][scheme]
          const link = layer['--dsw-alias-link'][scheme]

          const tag = `${theme.id}/${accent.id}/${scheme}`
          assert.ok(api.contrastRatio(text1, canvas) >= 7.0, `${tag} text1/canvas`)
          assert.ok(api.contrastRatio(text1, surface1) >= 7.0, `${tag} text1/surface1`)
          assert.ok(api.contrastRatio(text1, bubble) >= 7.0, `${tag} text1/bubble`)
          assert.ok(api.contrastRatio(text2, canvas) >= 4.5, `${tag} text2/canvas`)
          assert.ok(api.contrastRatio(text2, surface1) >= 4.5, `${tag} text2/surface1`)
          assert.ok(api.contrastRatio(text3, canvas) >= 4.2, `${tag} text3/canvas`)
          assert.ok(api.contrastRatio(onAccent, accentFill) >= 4.5, `${tag} 按钮文字`)
          assert.ok(api.contrastRatio(link, canvas) >= 4.5, `${tag} 链接文字`)
        }
      }
    }
  } finally {
    host.restore()
  }
})
