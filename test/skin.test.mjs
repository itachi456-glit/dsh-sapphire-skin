import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

const STYLE_ID = 'dsh-sapphire-skin-style'
const UI_STYLE_ID = 'dsh-sapphire-skin-ui-style'
const WP_SELECTOR = '[data-dsh-sapphire-wallpaper]'

function skinCss(host) {
  const el = host.document.getElementById(STYLE_ID)
  return el ? el.textContent : ''
}

function uiCss(host) {
  const el = host.document.getElementById(UI_STYLE_ID)
  return el ? el.textContent : ''
}

test('光学质感层包含棱镜顶光输入框、鼠标边缘光刃、精密科技晶格、代码块、键帽、毛玻璃与右上角微按钮', () => {
  const host = createHost()
  try {
    host.apply()
    const css = skinCss(host)
    const ucss = uiCss(host)
    assert.ok(css.includes('[data-composer-card]'))
    assert.ok(css.includes('[data-composer-card]::before'), '应包含输入框蓝宝石棱镜顶光折射边')
    assert.ok(css.includes('[data-composer-card]::after'), '应包含输入框鼠标跟随边缘光刃')
    assert.ok(css.includes('mask-composite:exclude') || css.includes('mask-composite: exclude'))
    assert.ok(css.includes('.dss-wp-grid'), '应包含精密科技光学晶格')
    assert.ok(css.includes('inset 0 1px 0 var(--dss-spec)'))
    assert.match(css, /pre\s*\{/)
    assert.match(css, /kbd\s*\{/)
    assert.ok(css.includes('[role="menu"]'))
    assert.ok(css.includes('button[aria-label*="Send"]'))
    assert.ok(ucss.includes('top:51px;') || ucss.includes('top: 51px;'), '快捷控制按钮应位于右上角顶栏而非右下角')
    assert.ok(ucss.includes('.dss-wing'), '应包含对话框蓝宝石衍生光脉样式')
    assert.ok(ucss.includes('.dss-crown'), '应包含对话框上沿双丝延伸带样式')
    assert.ok(ucss.includes('.dss-facet-rail'), '应包含主画布双侧纵贯柔弧流线样式')
    assert.ok(ucss.includes('.dss-filigree-pulse'), '应包含衍生光脉缓慢流光动画')
    assert.ok(ucss.includes('.dss-pet-ripple'), '应包含伴侣落边蓝宝石涟漪样式')
    assert.ok(ucss.includes('@keyframes dss-ripple-out'), '应包含落边水波扩散动画')
    assert.ok(css.includes('.dss-wp-flow'), '应包含液态蓝宝石流动极光层样式')
    assert.ok(css.includes('@keyframes dss-flow-1'), '应包含异步流光云动画')
    assert.ok(ucss.includes('.dss-frame-corner'), '应包含主画布取景角标样式')
    assert.ok(!/\[data-sidebar-right-panel\][^{]*\{[^}]*backdrop-filter/.test(css), '绝不对宿主大布局容器强加 backdrop-filter')
    assert.ok(!css.includes('!important'))
    assert.ok(!css.includes(':has('))
  } finally {
    host.restore()
  }
})

test('鼠标跟随边缘光刃实时更新 --dss-mx/--dss-my/--dss-ma，停用后 100% 清理干净', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.document.documentElement.getAttribute('data-dsh-sapphire-pointer-glow'), 'on')
    // 鼠标移动到对话框顶部边缘附近 (500, 425)
    host.window.dispatchEvent('pointermove', { clientX: 500, clientY: 425 })
    assert.equal(host.parts.composer.style.getPropertyValue('--dss-mx'), '81px')
    assert.equal(host.parts.composer.style.getPropertyValue('--dss-my'), '3px')
    assert.ok(parseFloat(host.parts.composer.style.getPropertyValue('--dss-ma')) > 0.5)
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-gx'), '500px')
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-gy'), '425px')
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-ga'), '1')

    // 停用后彻底清理属性与监听
    host.dispose()
    assert.equal(host.parts.composer.style.getPropertyValue('--dss-mx'), '')
    assert.equal(host.parts.composer.style.getPropertyValue('--dss-ma'), '')
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-gx'), '')
    assert.equal(host.document.documentElement.style.getPropertyValue('--dss-ga'), '')
    assert.equal(host.liveWindowListeners('pointermove'), 0)
  } finally {
    host.restore()
  }
})

test('禁止全树高频 MutationObserver（不观察 subtree）', () => {
  const host = createHost()
  try {
    host.apply()
    for (const obs of host.observers) {
      for (const entry of obs.targets) {
        assert.notEqual(entry.opts && entry.opts.subtree, true, '禁止开启 subtree 全树 DOM 观察')
      }
    }
  } finally {
    host.restore()
  }
})

test('关闭质感与棱镜顶光、切换圆角与动效档位立即生效', () => {
  const host = createHost()
  try {
    host.apply()
    const uiBefore = host.document.getElementById(UI_STYLE_ID).textContent
    assert.ok(uiBefore.includes('--o-hi:') && uiBefore.includes('--o-c1:') && uiBefore.includes('--o-c3:'), '高定雕花应注入多色标棱镜色散变量')
    assert.ok(uiBefore.includes('@keyframes dss-twinkle') && uiBefore.includes('.dss-pulse-2'), '动效开启时应生成星芒呼吸与双轨流光脉冲动画')

    host.window.__dshSapphireSkin.setPrefs({ surface: false, causticEdge: false, corners: 'sharp', motion: 'off' })
    const css = skinCss(host)
    const uiAfter = host.document.getElementById(UI_STYLE_ID).textContent
    assert.ok(!css.includes('[data-composer-card]'))
    assert.ok(css.includes('--dss-r-xl:12px;') || css.includes('--dss-r-xl: 12px;'))
    assert.ok(css.includes('--dss-dur-micro:0ms;') || css.includes('--dss-dur-micro: 0ms;'))
    assert.ok(!uiAfter.includes('@keyframes dss-twinkle'), '关闭动效后星芒呼吸与流光脉冲应自动静止')
    assert.equal(host.document.documentElement.getAttribute('data-dsh-sapphire-caustic'), null)
  } finally {
    host.restore()
  }
})

test('一键还原官方外观彻底移除覆盖层、宿主样式表与壁纸，随时可重新启用', () => {
  const host = createHost()
  try {
    host.apply()
    assert.equal(host.themeState.layers.length, 1)
    assert.equal(host.document.querySelectorAll(WP_SELECTOR).length, 1)

    host.window.__dshSapphireSkin.restoreOfficial()

    assert.equal(host.themeState.layers.length, 0)
    assert.equal(host.document.getElementById(STYLE_ID), null)
    assert.equal(host.document.querySelectorAll(WP_SELECTOR).length, 0)
    assert.equal(host.document.documentElement.getAttribute('data-dsh-sapphire-skin'), null)
    assert.ok(host.document.getElementById(UI_STYLE_ID))
    assert.equal(
      host.parts.body.style.getPropertyValue('--dsw-font-family'),
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    )

    host.window.__dshSapphireSkin.enable()
    assert.equal(host.themeState.layers.length, 1)
    assert.ok(host.document.getElementById(STYLE_ID))
  } finally {
    host.restore()
  }
})

test('氛围背景切换：默认开启流光蓝宝动态流动半透明层，切换纯净无纹后表面令牌恢复纯实色', () => {
  const host = createHost()
  try {
    host.apply()
    const wp = host.document.querySelector(WP_SELECTOR)
    assert.ok(wp)
    assert.equal(wp.getAttribute('data-dsh-sapphire-wallpaper'), 'liquid-sapphire')
    assert.equal(host.document.querySelectorAll('.dss-flow-orb').length, 3, '流光蓝宝应挂载 3 层异步流动光云')
    assert.equal(host.document.querySelectorAll('.dss-wp-probe').length, 1, '应挂载鼠标光学探针晶格层')
    assert.equal(host.document.querySelectorAll('.dss-wp-sweep').length, 1, '应挂载斜向蓝宝石棱镜扫描层')
    const css = skinCss(host)
    assert.ok(css.includes('128px 128px'), '双阶精密光学坐标应包含 128px 主格')
    assert.ok(css.includes('--dss-gx') && css.includes('@keyframes dss-optic-sweep'), '应包含鼠标光学探针与光学扫光动画')
    const glassy = host.themeState.layers[0].tokens['--dsw-alias-bg-base'].dark
    assert.ok(glassy.includes('transparent'))

    host.window.__dshSapphireSkin.setPrefs({ wallpaper: 'none' })
    assert.equal(host.document.querySelectorAll(WP_SELECTOR).length, 0)
    const solid = host.themeState.layers[0].tokens['--dsw-alias-bg-base'].dark
    assert.ok(!solid.includes('transparent'))
  } finally {
    host.restore()
  }
})

test('字体管理器在宿主切换字号后更新原始值，还原时不会冲回旧字号', () => {
  const host = createHost()
  try {
    host.apply()
    assert.ok(host.parts.body.style.getPropertyValue('--dsw-font-s-14').includes('Segoe UI Variable Text'))

    host.parts.body.style.setProperty('--dsw-font-s-14', '16px/24px -apple-system, "Segoe UI", sans-serif')
    host.mutate(host.parts.body)
    assert.ok(host.parts.body.style.getPropertyValue('--dsw-font-s-14').startsWith('16px/24px '))

    host.window.__dshSapphireSkin.setPrefs({ font: false })
    assert.equal(
      host.parts.body.style.getPropertyValue('--dsw-font-s-14'),
      '16px/24px -apple-system, "Segoe UI", sans-serif'
    )
  } finally {
    host.restore()
  }
})

test('跟随系统模式下明暗切换自动更新根属性与样式表', () => {
  const host = createHost({ scheme: 'light' })
  try {
    host.apply()
    host.window.__dshSapphireSkin.setPrefs({ colorMode: 'system' })
    assert.equal(host.document.documentElement.getAttribute('data-dsh-sapphire-scheme'), 'light')

    host.setScheme('dark')
    host.mutate(host.document.documentElement)
    assert.equal(host.document.documentElement.getAttribute('data-dsh-sapphire-scheme'), 'dark')
  } finally {
    host.restore()
  }
})
