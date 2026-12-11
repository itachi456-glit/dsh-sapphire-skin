/**
 * 假宿主：在 Node 里把 lib/client.js 当作真实宿主加载一遍。
 *
 * 覆盖三件事：
 * 1. window.__ModuleLoader__.load 的注册形态（id / factory）
 * 2. 工厂里的 require（宿主模块桩）
 * 3. 最小 DOM 与 ctx（theme / slots / configForms / effect）
 *
 * 目的是在不启动 DSH 的情况下证明：apply 可运行、重复加载不叠加、停用后无残留。
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CLIENT_PATH = resolve(root, 'lib/client.js')

function createElement(tag) {
  return {
    tagName: String(tag).toUpperCase(),
    attributes: {},
    children: [],
    parent: null,
    style: {},
    textContent: '',
    setAttribute(name, value) {
      this.attributes[name] = String(value)
    },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null
    },
    removeAttribute(name) {
      delete this.attributes[name]
    },
    appendChild(child) {
      this.children.push(child)
      child.parent = this
      return child
    },
    remove() {
      if (!this.parent) return
      const index = this.parent.children.indexOf(this)
      if (index >= 0) this.parent.children.splice(index, 1)
      this.parent = null
    },
  }
}

function matches(el, selector) {
  const match = /^\[([a-zA-Z0-9_-]+)\]$/.exec(selector)
  if (!match) return false
  return el.getAttribute(match[1]) !== null
}

function walk(el, visit) {
  visit(el)
  for (const child of el.children) walk(child, visit)
}

function createDocument() {
  const documentElement = createElement('html')
  const head = createElement('head')
  const body = createElement('body')
  documentElement.appendChild(head)
  documentElement.appendChild(body)
  return {
    documentElement,
    head,
    body,
    createElement,
    querySelectorAll(selector) {
      const found = []
      walk(documentElement, (el) => {
        if (matches(el, selector)) found.push(el)
      })
      return found
    },
  }
}

function defaultTheme() {
  const state = { layers: [], calls: [], registered: [] }
  return {
    state,
    // 形状对齐真实 ThemeSnapshot（preference / fontSize / active / themes / revision）
    getTheme: () => ({
      preference: 'system',
      fontSize: 14,
      active: { id: 'dark', colorScheme: 'dark', tokens: {} },
      themes: [
        { id: 'light', colorScheme: 'light', tokens: {} },
        { id: 'dark', colorScheme: 'dark', tokens: {} },
      ],
      revision: 1,
    }),
    exportInspectTokens: () => Array.from({ length: 107 }, (_, i) => ({ name: '--dsw-alias-token-' + i })),
    /**
     * 对齐真实宿主的 overrideTokens：
     * - 值必须是 `{ light, dark }` 字符串对，裸字符串直接抛错；
     * - 返回的 disposer 只撤销自己创建的那一层。
     */
    overrideTokens: (source, tokens) => {
      for (const [name, value] of Object.entries(tokens)) {
        if (typeof value === 'string') {
          throw new TypeError(`theme override "${name}" from "${source}" is a bare string`)
        }
        if (typeof value !== 'object' || value === null || typeof value.light !== 'string' || typeof value.dark !== 'string') {
          throw new TypeError(`theme override "${name}" from "${source}" must map to a { light, dark } pair`)
        }
      }
      const layer = { source, tokens }
      state.calls.push(layer)
      state.layers.push(layer)
      return () => {
        const index = state.layers.indexOf(layer)
        if (index >= 0) state.layers.splice(index, 1)
      }
    },
    register: (definition) => {
      state.registered.push(definition)
      return () => {}
    },
    setTheme: () => {},
  }
}

function defaultSlots() {
  return {
    registrations: [],
    register(slot, options, component) {
      this.registrations.push({ slot, options, component })
      return () => {}
    },
  }
}

function defaultModules() {
  return {
    react: { createElement: () => null, useState: () => [undefined, () => {}] },
    'react/jsx-runtime': { jsx: () => null, jsxs: () => null },
    '@deepseek-ai/dsh-client-ui-primitives': {},
  }
}

/**
 * @param {{ theme?: object, slots?: object, configForms?: object, modules?: Record<string, unknown> }} [options]
 */
export function createHost(options = {}) {
  const theme = 'theme' in options ? options.theme : defaultTheme()
  const slots = 'slots' in options ? options.slots : defaultSlots()
  const configForms = 'configForms' in options ? options.configForms : {}
  const modules = 'modules' in options ? options.modules : defaultModules()

  const loadCalls = []
  const storage = new Map()
  const window = {
    __ModuleLoader__: {
      load(payload) {
        loadCalls.push(payload)
      },
    },
    // 假 localStorage：主题偏好读写走这里
    localStorage: {
      getItem: (key) => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => {
        storage.set(key, String(value))
      },
      removeItem: (key) => {
        storage.delete(key)
      },
    },
  }

  const code = readFileSync(CLIENT_PATH, 'utf8')
  new Function('window', code)(window)

  if (loadCalls.length !== 1) {
    throw new Error('期望恰好一次 ModuleLoader.load 调用，实际 ' + loadCalls.length + ' 次')
  }

  const { id, factory } = loadCalls[0]
  const requireStub = (name) => {
    if (Object.prototype.hasOwnProperty.call(modules, name)) return modules[name]
    throw new Error('Cannot find module ' + name)
  }
  const exports = factory(requireStub)

  const document = createDocument()
  const effects = []

  /** 模拟 cordis 注册表：只包含真实提供的服务名。 */
  const store = {}
  if (theme) store.theme = {}
  if (slots) store.slots = {}
  if (configForms) store.configForms = {}

  const ctx = {
    theme,
    slots,
    configForms,
    reflect: { store },
    get(name) {
      return ctx[name]
    },
    /**
     * 真实宿主契约（dsh 0.2.2-rc.5 的 assets/index-*.js，fiber.effect）：
     * 立刻执行回调；只有回调**返回函数**才会被登记为 disposer，
     * 返回 undefined 等非函数值时宿主抛 TypeError('Invalid effect')。
     */
    effect(fn, label = 'anonymous') {
      const result = fn()
      if (typeof result !== 'function') throw new TypeError('Invalid effect')
      effects.push({ label, disposer: result })
      return result
    },
  }

  const previousDocument = globalThis.document
  globalThis.document = document

  return {
    id,
    exports,
    ctx,
    document,
    window,
    storage,
    themeState: theme ? theme.state : undefined,
    apply: () => exports.apply(ctx),
    /** 按宿主语义逆序执行已登记的 disposer（等价于停用插件）。 */
    dispose: () => {
      while (effects.length) {
        const entry = effects.pop()
        entry.disposer()
      }
    },
    /** 当前已登记的 effect 标签，便于断言"恰好登记一个回收函数"。 */
    registeredEffects: () => effects.map((entry) => entry.label),
    restore: () => {
      if (previousDocument === undefined) delete globalThis.document
      else globalThis.document = previousDocument
    },
  }
}
