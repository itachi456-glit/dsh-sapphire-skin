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
  const state = { overrideLayers: 0, registered: [] }
  return {
    state,
    getTheme: () => ({ id: 'light', colorScheme: 'light', revision: 1 }),
    exportInspectTokens: () => Array.from({ length: 107 }, (_, i) => ({ name: '--dsw-alias-token-' + i })),
    overrideTokens: () => {
      state.overrideLayers += 1
      return () => {
        state.overrideLayers -= 1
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
  const window = {
    __ModuleLoader__: {
      load(payload) {
        loadCalls.push(payload)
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
  const ctx = {
    theme,
    slots,
    configForms,
    effect(fn) {
      effects.push(fn)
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
    themeState: theme ? theme.state : undefined,
    apply: () => exports.apply(ctx),
    dispose: () => {
      while (effects.length) effects.pop()()
    },
    restore: () => {
      if (previousDocument === undefined) delete globalThis.document
      else globalThis.document = previousDocument
    },
  }
}
