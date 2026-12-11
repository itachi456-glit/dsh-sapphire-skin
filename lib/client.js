;(() => {
'use strict'

/**
 * dsh-skin 浏览器半（手写 bundle，v1 不引入打包器）。
 *
 * 形态约束（由 scripts/verify-bundle.mjs 守住）：
 * - 最外层是 IIFE，末尾用 window.__ModuleLoader__.load({ id, factory }) 注册
 * - 工厂签名是 (require) => module，宿主模块通过 require 获取
 * - 不得出现 import / export 语句与 node: 内置模块
 * - 所有副作用登记到 ctx.effect，停用后必须完全还原
 *
 * 两个 inject 千万不要混淆（阶段 1 真机踩到的坑）：
 * - package.json 的 `dsh.client.inject` 写的是**包名**，宿主用它把依赖行提前加载进模块图；
 * - 这里 `module.exports.inject` 写的是**客户端 ctx 的服务名**，客户端 Loader 会等这些服务
 *   全部就绪才激活本插件。写错成包名会让 fiber 永远 pending，apply 永不执行。
 *
 * 阶段 1 的内容只有"宿主契约探针"：确认主题 / slot / 设置 / locale / React
 * 这些能力在真实宿主里的可用性，并把结果暴露成可读报告。主题与质感在阶段 2、3 接入。
 */

const PROBE_ATTR = 'data-dsh-skin-probe'
const MARKER_ATTR = 'data-dsh-skin-probe-marker'
const PROBE_KEY = '__dshSkinProbe'
const VERSION = '0.1.0'

/** 阶段 1 不声明任何服务依赖，保证 fiber 立即激活；探针自己记录哪些服务真实存在。 */
const SERVICE_INJECT = []

/** 只用于探针报告：真实宿主里可能存在的服务名。 */
const SERVICE_CANDIDATES = [
  'theme',
  'slots',
  'configForms',
  'locale',
  'settings',
  'modules',
  'connection',
  'remote',
]

function makeFactory() {
  return (require) => {
    const module = { exports: {} }

    /** 上一次 apply 的清理函数；重复加载时先还原，保证不叠加。 */
    let activeTeardown = null

    function createLedger() {
      const cleanups = []
      return {
        add(fn) {
          if (typeof fn === 'function') cleanups.push(fn)
        },
        run() {
          while (cleanups.length) {
            const fn = cleanups.pop()
            try {
              fn()
            } catch (error) {
              console.warn('[dsh-skin] cleanup failed', error)
            }
          }
        },
      }
    }

    function describe(error) {
      return error instanceof Error ? error.message : String(error)
    }

    function check(report, name, ok, detail) {
      report.checks.push({ name, ok: Boolean(ok), detail: detail === undefined ? '' : String(detail) })
    }

    /** 读服务：优先用 cordis 的 ctx.get，再退回属性访问；任何异常都当作"不存在"。 */
    function readService(ctx, name) {
      if (!ctx) return undefined
      try {
        if (typeof ctx.get === 'function') {
          const value = ctx.get(name)
          if (value !== undefined) return value
        }
      } catch (error) {
        /* 服务未注册时 ctx.get 可能抛错，按不存在处理 */
      }
      try {
        return ctx[name]
      } catch (error) {
        return undefined
      }
    }

    function probeTheme(ctx, report) {
      const theme = readService(ctx, 'theme')
      check(report, 'theme.service', Boolean(theme), theme ? 'ctx.theme present' : 'ctx.theme missing')
      if (!theme) return

      try {
        const snapshot = typeof theme.getTheme === 'function' ? theme.getTheme() : undefined
        check(report, 'theme.getTheme', Boolean(snapshot), snapshot ? 'snapshot ok' : 'no snapshot')
      } catch (error) {
        check(report, 'theme.getTheme', false, describe(error))
      }

      try {
        const tokens = typeof theme.exportInspectTokens === 'function' ? theme.exportInspectTokens() : undefined
        const count = Array.isArray(tokens) ? tokens.length : -1
        report.tokens = count
        check(report, 'theme.exportInspectTokens', count >= 0, 'tokens=' + count)
      } catch (error) {
        check(report, 'theme.exportInspectTokens', false, describe(error))
      }

      // 传空覆盖层：只验证 API 形态与 disposer，不产生任何外观改动
      try {
        const dispose = typeof theme.overrideTokens === 'function' ? theme.overrideTokens('dsh-skin', {}) : undefined
        const ok = typeof dispose === 'function'
        if (ok) dispose()
        check(report, 'theme.overrideTokens', ok, ok ? 'empty layer applied and disposed' : 'no disposer returned')
      } catch (error) {
        check(report, 'theme.overrideTokens', false, describe(error))
      }

      check(report, 'theme.register', typeof theme.register === 'function', 'typeof register')
      check(report, 'theme.setTheme', typeof theme.setTheme === 'function', 'typeof setTheme')
    }

    function probeServices(ctx, report) {
      const slots = readService(ctx, 'slots')
      check(report, 'slots.register', Boolean(slots) && typeof slots.register === 'function', 'ctx.slots.register')
      check(report, 'settings.configForms', Boolean(readService(ctx, 'configForms')), 'ctx.configForms')

      for (const name of SERVICE_CANDIDATES) {
        report.services[name] = Boolean(readService(ctx, name))
      }
      // locale 的上下文属性名尚未在真机确认，这里只做信息性记录，不作为失败项
      report.locale = Boolean(readService(ctx, 'locale') || readService(ctx, 'i18n'))
    }

    function probeModules(require, report) {
      const ids = ['react', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives']
      for (const id of ids) {
        try {
          const mod = require(id)
          check(report, 'require:' + id, Boolean(mod), 'resolved')
        } catch (error) {
          check(report, 'require:' + id, false, describe(error))
        }
      }
    }

    function mountMarker(ledger) {
      const doc = typeof document === 'undefined' ? null : document
      if (!doc || !doc.body || typeof doc.createElement !== 'function') return false

      // 保险：先清掉任何历史标记，保证重复加载不叠加
      // 只匹配标记元素本身（用独立属性，避免误伤带状态属性的根元素）
      if (typeof doc.querySelectorAll === 'function') {
        const stale = doc.querySelectorAll('[' + MARKER_ATTR + ']')
        for (let i = 0; i < stale.length; i++) {
          if (stale[i] && typeof stale[i].remove === 'function') stale[i].remove()
        }
      }

      const el = doc.createElement('div')
      el.setAttribute(MARKER_ATTR, '1')
      el.textContent = 'dsh-skin probe ' + VERSION
      el.style.cssText =
        'position:fixed;right:12px;bottom:12px;z-index:2147483000;padding:6px 10px;' +
        'border-radius:999px;background:#0B2A6F;color:#E6F0FF;font:12px/1.4 system-ui,sans-serif;' +
        'box-shadow:0 0 0 1px rgba(120,170,255,.35),0 6px 18px rgba(3,10,30,.45);pointer-events:none'
      doc.body.appendChild(el)
      ledger.add(() => {
        if (typeof el.remove === 'function') el.remove()
      })
      return true
    }

    function apply(ctx) {
      if (activeTeardown) {
        try {
          activeTeardown()
        } catch (error) {
          console.warn('[dsh-skin] previous teardown failed', error)
        }
      }

      const ledger = createLedger()
      const report = {
        version: VERSION,
        loadedAt: new Date().toISOString(),
        checks: [],
        services: {},
        tokens: -1,
        locale: false,
        marker: false,
      }

      const doc = typeof document === 'undefined' ? null : document
      const root = doc && doc.documentElement
      if (root && typeof root.setAttribute === 'function') {
        root.setAttribute(PROBE_ATTR, 'loaded')
        ledger.add(() => root.removeAttribute(PROBE_ATTR))
      }

      report.marker = mountMarker(ledger)

      probeTheme(ctx, report)
      probeServices(ctx, report)
      probeModules(require, report)

      window[PROBE_KEY] = report
      ledger.add(() => {
        if (window[PROBE_KEY] === report) delete window[PROBE_KEY]
      })

      console.info('[dsh-skin] probe', report)

      const teardown = () => {
        ledger.run()
        if (activeTeardown === teardown) activeTeardown = null
      }
      activeTeardown = teardown

      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(teardown, 'dsh-skin: teardown')
      }

      return report
    }

    module.exports = { name: 'dsh-skin', inject: SERVICE_INJECT, apply }
    return module.exports
  }
}

window.__ModuleLoader__.load({
  id: 'dsh-skin',
  factory: makeFactory(),
})
})()
