import test from 'node:test'
import assert from 'node:assert/strict'
import { collectText, createHost, findNodes, renderTree } from './harness.mjs'

test('悬浮工作台、空会话首页蓝宝石仪表盘（126 格热力图）与 3 只原创像素伴侣真实渲染无报错', () => {
  const host = createHost()
  try {
    const report = host.apply()
    assert.equal(report.ui, true)
    assert.equal(host.slotsState.length, 2)

    const studioSlot = host.slotsState.find((s) => s.options.id === 'dsh-sapphire-skin-studio')
    const settingsSlot = host.slotsState.find((s) => s.options.id === 'dsh-sapphire-skin-settings')
    assert.ok(studioSlot && settingsSlot)

    // 默认收起态：渲染右上角微按钮 + 首页蓝宝石概览卡（含 18x7=126 格热力图）+ 3 只原创像素伴侣，抽屉未展开
    const collapsedTree = renderTree({ type: studioSlot.component, props: {} })
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-launcher').length, 1)
    assert.equal(findNodes(collapsedTree, (n) => String(n.props.className || '').includes('dss-drawer')).length, 0)
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-dash').length, 1)
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-dash-pill').length, 5, '效率指挥台应包含 5 个功能标签（概览/待办/专注/快捷词/更多）')
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-heat-cell').length, 126)
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-heat-cell' && n.props['data-today'] === 'true').length, 1, '热力图应高亮标出今天')
    assert.ok(findNodes(collapsedTree, (n) => n.props.className === 'dss-heat-m').length >= 3, '热力图上方应渲染月份标尺')
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-heat-days').length, 1, '热力图左侧应渲染星期标尺')
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-heat-info').length, 1, '热力图应具备即时日期详情信息栏')
    const petBtns = findNodes(collapsedTree, (n) => n.props.className === 'dss-sprite-btn')
    assert.equal(petBtns.length, 3)
    assert.equal(petBtns.filter((n) => n.props['data-role'] === 'hero').length, 1, '应有 1 位主角（支持动态联动 dsh-pet）')
    assert.equal(petBtns.filter((n) => n.props['data-role'] === 'pet').length, 2, '应有 2 只贴身蓝宝石跟宠')
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-sprite-body').length, 3, '每只伴侣应具备独立形变体层以保持气泡正向')
    assert.equal(typeof petBtns[0].props.onPointerDown, 'function', '像素伴侣应绑定指针抓取事件')
    assert.equal(typeof petBtns[0].props.onPointerMove, 'function', '像素伴侣应绑定限位拖动事件')
    assert.equal(typeof petBtns[0].props.onPointerUp, 'function', '像素伴侣应绑定松手重力下落事件')
    const wings = findNodes(collapsedTree, (n) => n.props.className === 'dss-wing')
    assert.equal(wings.length, 2, '输入框两侧应保留折光')
    const rays = findNodes(wings, (n) => String(n.props.className || '').includes('dss-filigree-pulse'))
    assert.equal(rays.length, 2)
    assert.notEqual(rays[0].props.d, rays[1].props.d, '两侧光路不应简单镜像')
    const layer = findNodes(collapsedTree, (n) => n.props.className === 'dss-ui dss-ornament-layer')[0]
    assert.equal(layer.props['aria-hidden'], true)
    assert.equal(findNodes(layer, (n) => ['dss-crystal', 'dss-heart', 'dss-star-twinkle', 'dss-orbit'].includes(n.props.className)).length, 0, '不应再渲染悬浮宝石、星芒或轨道')
    const underlight = findNodes(layer, (n) => n.props.className === 'dss-underlight')[0]
    assert.equal(underlight.props.style.top, host.parts.composer.rect.height)
    assert.ok(underlight.props.height <= 18, '仅保留紧贴输入框下沿的微光')
    assert.equal(findNodes(collapsedTree, (n) => n.props.className === 'dss-frame-corner').length, 3, '应渲染主画布光学取景角标')

    // 连续多次重渲染：验证绝不出现状态震荡闪烁，且概览卡底边严格在输入框上方 >= 58px、像素伴侣紧贴输入框上沿
    for (let round = 0; round < 5; round++) {
      const t = renderTree({ type: studioSlot.component, props: {} })
      const wrap = findNodes(t, (n) => String(n.props.className || '').includes('dss-dash-wrap'))[0]
      const comp = findNodes(t, (n) => String(n.props.className || '').includes('dss-companions'))[0]
      assert.ok(wrap && comp, '第 ' + round + ' 轮应稳定渲染概览卡与像素伴侣')
      const dashBottomPx = parseInt(wrap.props.style.bottom, 10)
      const composerTop = host.parts.composer.getBoundingClientRect().top
      assert.ok(820 - dashBottomPx <= composerTop - 88, '概览卡底边必须严格高于输入框 88px 以上，绝不遮挡工作区、主角与对话框')
      assert.equal(parseInt(comp.props.style.top, 10), composerTop - 102, '联动主角与贴身双宠必须精准贴合输入框真实上沿')
    }

    // 收起首页概览卡后：「展开概览」应停靠在右上角工具栏蓝宝石按钮左侧（不依赖主列左边界、绝不漂移到左上角遮挡侧栏 Logo）
    host.window.__dshSapphireSkin.setPrefs({ dashboardCollapsed: true })
    const miniTree = renderTree({ type: studioSlot.component, props: {} })
    const miniWrap = findNodes(miniTree, (n) => String(n.props.className || '').includes('dss-dash-mini-wrap'))[0]
    assert.ok(miniWrap, '收起概览后应渲染右上角停靠的 dss-dash-mini-wrap')
    assert.equal(miniWrap.props['data-dock'], 'true')
    assert.equal(miniWrap.props.style, undefined, '不应再写死内联 left 定位，避免漂移到左上角')
    const uiStyleText = host.document.getElementById('dsh-sapphire-skin-ui-style').textContent
    assert.ok(uiStyleText.includes('.dss-dash-mini-wrap{position:fixed;top:51px;right:calc(var(--dss-right-offset,14px) + 110px)') || uiStyleText.includes('.dss-dash-mini-wrap { position: fixed; top: 51px; right: calc(var(--dss-right-offset, 14px) + 110px)'), '展开概览应固定在右上角蓝宝石按钮左侧')
    assert.equal(findNodes(miniTree, (n) => n.props.className === 'dss-frame-corner').length, 3, '展开概览移至右上角后保留 3 个主画布取景角标')
    host.window.__dshSapphireSkin.setPrefs({ dashboardCollapsed: false })

    // 展开态：5 标签控制面板 + 4 套蓝宝石主题 + 5 档强调色
    host.window.__dshSapphireSkin.setPrefs({ dockOpen: true })
    const expandedTree = renderTree({ type: studioSlot.component, props: {} })
    assert.equal(findNodes(expandedTree, (n) => String(n.props.className || '').includes('dss-drawer')).length, 1)
    assert.equal(findNodes(expandedTree, (n) => n.props.className === 'dss-tab').length, 5)
    assert.equal(findNodes(expandedTree, (n) => n.props.className === 'dss-theme-card').length, 4)
    assert.equal(findNodes(expandedTree, (n) => n.props.className === 'dss-accent-chip').length, 5)

    // 当输入框沉到底部（处于活跃对话页而非空会话首页）时，自动隐藏首页仪表盘，渲染输入框上沿及两侧折光，像素伴侣继续紧贴输入框
    host.parts.composer.rect = { x: 419, y: 690, width: 712, height: 116 }
    const chatTree = renderTree({ type: studioSlot.component, props: {} })
    assert.equal(findNodes(chatTree, (n) => n.props.className === 'dss-dash').length, 0)
    assert.equal(findNodes(chatTree, (n) => n.props.className === 'dss-sprite-btn').length, 3)
    assert.equal(findNodes(chatTree, (n) => n.props.className === 'dss-crown').length, 1, '对话页应渲染输入框上沿微光')
    assert.equal(findNodes(chatTree, (n) => n.props.className === 'dss-facet-rail').length, 2, '宽屏应渲染输入框两侧折光')
    assert.equal(findNodes(chatTree, (n) => n.props.className === 'dss-frame-corner').length, 2, '对话页应隐藏左上角标避免贴近会话标题')

    // 原生设置页渲染
    const settingsTree = renderTree({ type: settingsSlot.component, props: {} })
    const settingsText = collectText(settingsTree)
    assert.ok(settingsText.includes('启用蓝宝石皮肤'))
    assert.ok(settingsText.includes('输入框蓝宝石棱镜顶光折射边'))
    assert.ok(settingsText.includes('一键还原官方外观'))
  } finally {
    host.restore()
  }
})

test('中英文双语自动跟随宿主 locale', () => {
  const host = createHost({ locale: { current: 'en-US' } })
  try {
    host.apply()
    const settingsSlot = host.slotsState.find((s) => s.options.id === 'dsh-sapphire-skin-settings')
    assert.equal(settingsSlot.options.label(), 'Sapphire Optical Studio')
    const tree = renderTree({ type: settingsSlot.component, props: {} })
    const text = collectText(tree)
    assert.ok(text.includes('Sapphire Themes'))
    assert.ok(text.includes('Composer Sapphire Caustic Top Edge'))
    assert.ok(text.includes('Restore Official Look'))
  } finally {
    host.restore()
  }
})

test('配置 JSON 导出、导入与非法数据防御', () => {
  const host = createHost()
  try {
    host.apply()
    const api = host.window.__dshSapphireSkin
    api.setPrefs({ theme: 'glacier-mist', accent: 'indigo', corners: 'soft', wallpaper: 'starfield', dashboard: false })
    const json = api.exportPreset()

    api.reset()
    assert.equal(api.getTheme(), 'sapphire-abyss')

    assert.equal(api.importPreset(json), true)
    assert.equal(api.getTheme(), 'glacier-mist')
    assert.equal(api.prefs().accent, 'indigo')
    assert.equal(api.prefs().corners, 'soft')
    assert.equal(api.prefs().wallpaper, 'starfield')
    assert.equal(api.prefs().dashboard, false)

    assert.equal(api.importPreset('{broken json'), false)
    assert.equal(api.importPreset('{"unrelated": 1}'), false)
  } finally {
    host.restore()
  }
})

test('双通道持久化：优先读写可用的 ctx.configForms', () => {
  let saved = { theme: 'cobalt-slate', corners: 'sharp' }
  const configForms = {
    get(id) {
      if (id !== 'dsh-sapphire-skin') return null
      return {
        status: 'ready',
        getValue: () => saved,
        setValue: (next) => {
          saved = next
        },
      }
    },
  }
  const host = createHost({ configForms })
  try {
    const report = host.apply()
    assert.equal(report.theme, 'cobalt-slate')
    assert.equal(report.corners, 'sharp')
    host.window.__dshSapphireSkin.setPrefs({ accent: 'royal' })
    assert.equal(saved.accent, 'royal')
  } finally {
    host.restore()
  }
})

test('冲突检测白名单：绝不误报官方 @deepseek-ai/* 样式，精准告警第三方皮肤与令牌漂移', () => {
  const cleanHost = createHost({
    preDom: (parts, createEl) => {
      const officialStyle = createEl('style')
      officialStyle.setAttribute('data-plugin', '@deepseek-ai/dsh-client-ui-theme')
      parts.head.appendChild(officialStyle)
    },
  })
  try {
    const cleanReport = cleanHost.apply()
    assert.equal(cleanReport.conflict.conflict, false, '官方主题包不应触发冲突告警')
  } finally {
    cleanHost.restore()
  }

  const conflictHost = createHost({
    inspectTokens: [{ name: '--dsw-alias-bg-base' }, { name: '--dsw-alias-label-primary' }],
    preDom: (parts) => {
      parts.body.setAttribute('data-ds-skin', 'other-community-skin')
    },
  })
  try {
    const report = conflictHost.apply()
    assert.equal(report.conflict.conflict, true)
    assert.ok(report.conflict.reasons.some((r) => r.includes('other-community-skin')))
    assert.equal(report.drift.drifted, true)
    const settingsSlot = conflictHost.slotsState.find((s) => s.options.id === 'dsh-sapphire-skin-settings')
    const text = collectText(renderTree({ type: settingsSlot.component, props: {} }))
    assert.ok(text.includes('检测到其他第三方皮肤'))
    assert.ok(text.includes('宿主令牌目录变动'))
  } finally {
    conflictHost.restore()
  }
})
