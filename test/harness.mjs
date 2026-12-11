/**
 * 假宿主测试夹具：在 Node 中完整模拟 DSH 客户端加载链、DOM、React.createElement、
 * 主题服务、插槽生命周期、configForms、locale、keydown 与 MutationObserver。
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CLIENT_PATH = resolve(root, 'lib/client.js')

/* ------------------------------------------------------------------ *
 * 迷你选择器引擎
 * ------------------------------------------------------------------ */

function parseCompound(part) {
  const out = { tag: null, id: null, classes: [], attrs: [] }
  const re = /(^[a-zA-Z][a-zA-Z0-9-]*)|#([a-zA-Z0-9_-]+)|\.([a-zA-Z0-9_-]+)|\[([a-zA-Z0-9_-]+)(?:([*^$]?=)"([^"]*)")?\]/g
  let match
  while ((match = re.exec(part))) {
    if (match[1]) out.tag = match[1].toUpperCase()
    else if (match[2]) out.id = match[2]
    else if (match[3]) out.classes.push(match[3])
    else if (match[4]) out.attrs.push({ name: match[4], op: match[5] || null, value: match[6] })
  }
  return out
}

function matchCompound(el, compound) {
  if (compound.tag && el.tagName !== compound.tag) return false
  if (compound.id && el.getAttribute('id') !== compound.id) return false
  if (compound.classes.length > 0) {
    const cls = String(el.getAttribute('class') || '').split(/\s+/)
    for (const c of compound.classes) if (!cls.includes(c)) return false
  }
  for (const attr of compound.attrs) {
    const value = el.getAttribute(attr.name)
    if (value === null) return false
    if (attr.op === '=' && value !== attr.value) return false
    if (attr.op === '*=' && !value.includes(attr.value)) return false
  }
  return true
}

function walk(el, visit) {
  visit(el)
  for (const child of el.children) walk(child, visit)
}

function queryAll(rootEl, selector) {
  const groups = String(selector).split(',').map((g) => g.trim()).filter(Boolean)
  const results = []
  for (const group of groups) {
    const parts = group.split(/\s+/)
    let current = [rootEl]
    for (const part of parts) {
      const compound = parseCompound(part)
      const next = []
      for (const el of current) {
        walk(el, (node) => {
          if (node !== el && matchCompound(node, compound)) next.push(node)
        })
      }
      current = next
    }
    for (const item of current) {
      if (!results.includes(item)) results.push(item)
    }
  }
  return results
}

/* ------------------------------------------------------------------ *
 * 假 DOM
 * ------------------------------------------------------------------ */

function createStyle() {
  const props = new Map()
  const style = {
    setProperty(name, value) {
      props.set(name, String(value))
      sync()
    },
    getPropertyValue(name) {
      return props.has(name) ? props.get(name) : ''
    },
    removeProperty(name) {
      const value = props.get(name) || ''
      props.delete(name)
      sync()
      return value
    },
    get cssText() {
      return [...props].map(([name, value]) => name + ': ' + value).join('; ')
    },
  }
  Object.defineProperty(style, 'length', { get: () => props.size, enumerable: false })
  function sync() {
    let i = 0
    for (const name of props.keys()) {
      style[i] = name
      i++
    }
  }
  return style
}

function createElement(tag) {
  const classes = new Set()
  const el = {
    tagName: String(tag).toUpperCase(),
    attributes: {},
    children: [],
    parent: null,
    style: createStyle(),
    textContent: '',
    rect: null,
    classList: {
      add(name) {
        classes.add(name)
        el.attributes.class = [...classes].join(' ')
      },
      remove(name) {
        classes.delete(name)
        el.attributes.class = [...classes].join(' ')
      },
      contains(name) {
        return classes.has(name)
      },
    },
    setAttribute(name, value) {
      el.attributes[name] = String(value)
      if (name === 'class') {
        classes.clear()
        for (const item of String(value).split(/\s+/)) if (item) classes.add(item)
      }
    },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(el.attributes, name) ? el.attributes[name] : null
    },
    removeAttribute(name) {
      delete el.attributes[name]
    },
    appendChild(child) {
      if (child.parent) child.remove()
      el.children.push(child)
      child.parent = el
      return child
    },
    insertBefore(child, ref) {
      if (child.parent) child.remove()
      const index = ref ? el.children.indexOf(ref) : -1
      if (index >= 0) el.children.splice(index, 0, child)
      else el.children.push(child)
      child.parent = el
      return child
    },
    removeChild(child) {
      const index = el.children.indexOf(child)
      if (index >= 0) el.children.splice(index, 1)
      child.parent = null
      return child
    },
    remove() {
      if (el.parent) el.parent.removeChild(el)
    },
    get firstChild() {
      return el.children[0] || null
    },
    querySelector(selector) {
      return queryAll(el, selector)[0] || null
    },
    querySelectorAll(selector) {
      return queryAll(el, selector)
    },
    getBoundingClientRect() {
      const r = el.rect || { x: 0, y: 0, width: 0, height: 0 }
      return {
        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
        left: r.x,
        top: r.y,
        right: r.x + r.width,
        bottom: r.y + r.height,
      }
    },
  }
  Object.defineProperty(el, 'parentNode', { get: () => el.parent })
  Object.defineProperty(el, 'parentElement', { get: () => el.parent })
  return el
}

function buildDefaultDom() {
  const html = createElement('html')
  const head = createElement('head')
  const body = createElement('body')
  html.appendChild(head)
  html.appendChild(body)

  body.style.setProperty('--dsw-font-family', '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
  body.style.setProperty('--dsh-font-family-text-default', '-apple-system, "Segoe UI", sans-serif')
  body.style.setProperty('--dsw-font-s-14', '14px/22px -apple-system, "Segoe UI", sans-serif')
  body.style.setProperty('--dsw-font-s-14-font-size', '14px')
  body.style.setProperty('--ds-font-family-code', '"SF Mono", Consolas, monospace')
  body.style.setProperty('--dsw-font-family-brand', '"Montserrat", -apple-system, sans-serif')

  const rootEl = createElement('div')
  rootEl.setAttribute('id', 'root')
  body.appendChild(rootEl)

  const frame = createElement('div')
  frame.setAttribute('data-rightbar-collapsed', 'true')
  frame.rect = { x: 0, y: 0, width: 1280, height: 820 }
  rootEl.appendChild(frame)

  const main = createElement('div')
  main.setAttribute('data-dsh-center-col', 'true')
  main.rect = { x: 280, y: 40, width: 1000, height: 780 }
  frame.appendChild(main)

  const composer = createElement('div')
  composer.setAttribute('data-composer-card', 'true')
  composer.rect = { x: 419, y: 422, width: 712, height: 116 }
  main.appendChild(composer)

  return { html, head, body, rootEl, frame, main, composer }
}

function createDocument(parts, schemeRef) {
  const documentElement = parts.html
  return {
    documentElement,
    head: parts.head,
    body: parts.body,
    createElement,
    createElementNS: (_ns, tag) => createElement(tag),
    querySelector: (selector) => queryAll(documentElement, selector)[0] || null,
    querySelectorAll: (selector) => queryAll(documentElement, selector),
    getElementById: (id) => queryAll(documentElement, '#' + id)[0] || null,
    defaultView: {
      innerHeight: 820,
      innerWidth: 1280,
      getComputedStyle: () => ({ colorScheme: schemeRef.value }),
    },
  }
}

/* ------------------------------------------------------------------ *
 * 迷你 React.createElement 渲染器（真正执行组件树，捕获 API 误用）
 * ------------------------------------------------------------------ */

function createMiniReact() {
  const createElementFn = (type, props, ...children) => ({
    type,
    props: Object.assign({}, props || {}, {
      children: children.length === 0 ? undefined : children.length === 1 ? children[0] : children,
    }),
  })
  return {
    createElement: createElementFn,
    useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
    useEffect: () => {},
    useRef: (val) => ({ current: val }),
    useCallback: (fn) => fn,
  }
}

/** 将 React 元素树递归展开为可断言的虚拟节点树。 */
export function renderTree(node) {
  if (node === null || node === undefined || typeof node === 'boolean') return null
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(renderTree).filter((x) => x !== null)
  if (typeof node === 'object' && typeof node.type === 'function') {
    return renderTree(node.type(node.props || {}))
  }
  if (typeof node === 'object' && typeof node.type === 'string') {
    const rawChildren = node.props ? node.props.children : undefined
    const kids = rawChildren === undefined ? [] : Array.isArray(rawChildren) ? rawChildren : [rawChildren]
    const children = []
    for (const kid of kids) {
      const rendered = renderTree(kid)
      if (Array.isArray(rendered)) children.push(...rendered)
      else if (rendered !== null) children.push(rendered)
    }
    return { tag: node.type, props: node.props || {}, children }
  }
  return null
}

/** 收集渲染树中的所有纯文本。 */
export function collectText(tree) {
  if (tree === null || tree === undefined) return ''
  if (typeof tree === 'string') return tree
  if (Array.isArray(tree)) return tree.map(collectText).join(' ')
  return (tree.children || []).map(collectText).join(' ')
}

/** 在渲染树中查找所有符合条件的节点。 */
export function findNodes(tree, predicate, acc = []) {
  if (!tree || typeof tree !== 'object') return acc
  if (Array.isArray(tree)) {
    for (const item of tree) findNodes(item, predicate, acc)
    return acc
  }
  if (predicate(tree)) acc.push(tree)
  if (Array.isArray(tree.children)) {
    for (const child of tree.children) findNodes(child, predicate, acc)
  }
  return acc
}

/* ------------------------------------------------------------------ *
 * 假服务
 * ------------------------------------------------------------------ */

function defaultTheme(customInspectTokens) {
  const state = { layers: [], calls: [], registered: [], setThemeCalls: [] }
  let preference = 'system'
  let activeId = 'dark'
  return {
    state,
    getTheme: () => ({
      preference,
      fontSize: 14,
      active: { id: activeId, colorScheme: activeId, tokens: {} },
      themes: [
        { id: 'light', colorScheme: 'light', tokens: {} },
        { id: 'dark', colorScheme: 'dark', tokens: {} },
      ],
      revision: 1,
    }),
    exportInspectTokens: () =>
      customInspectTokens || Array.from({ length: 107 }, (_, i) => ({ name: '--dsw-alias-token-' + i })),
    overrideTokens: (source, tokens) => {
      for (const [name, value] of Object.entries(tokens)) {
        if (typeof value === 'string') {
          throw new TypeError(`theme override "${name}" from "${source}" is a bare string`)
        }
        if (
          typeof value !== 'object' ||
          value === null ||
          typeof value.light !== 'string' ||
          typeof value.dark !== 'string'
        ) {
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
    setTheme: (next) => {
      state.setThemeCalls.push(next)
      preference = next
      if (next === 'dark' || next === 'light') activeId = next
    },
  }
}

function defaultSlots() {
  const registrations = []
  return {
    registrations,
    register(options, component) {
      const entry = { slot: options && options.name, options, component }
      registrations.push(entry)
      return () => {
        const idx = registrations.indexOf(entry)
        if (idx >= 0) registrations.splice(idx, 1)
      }
    },
    inject(_slotName, generator) {
      const disposers = []
      const iterator = generator()
      let step = iterator.next()
      while (!step.done) {
        if (typeof step.value === 'function') disposers.push(step.value)
        step = iterator.next()
      }
      return () => {
        while (disposers.length) disposers.pop()()
      }
    },
  }
}

function defaultModules() {
  return {
    react: createMiniReact(),
    '@deepseek-ai/dsh-client-ui-primitives': {},
  }
}

export function createHost(options = {}) {
  const theme = 'theme' in options ? options.theme : defaultTheme(options.inspectTokens)
  const slots = 'slots' in options ? options.slots : defaultSlots()
  const configForms = 'configForms' in options ? options.configForms : {}
  const locale = 'locale' in options ? options.locale : { current: 'zh-CN' }
  const modules = 'modules' in options ? options.modules : defaultModules()
  const schemeRef = { value: options.scheme === 'dark' ? 'dark' : 'light' }

  const loadCalls = []
  const storage = new Map()
  const winListeners = new Map()

  const window = {
    __ModuleLoader__: {
      load(payload) {
        loadCalls.push(payload)
      },
    },
    localStorage: {
      getItem: (key) => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key),
    },
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, new Set())
      winListeners.get(type).add(fn)
    },
    removeEventListener(type, fn) {
      if (winListeners.has(type)) winListeners.get(type).delete(fn)
    },
    dispatchEvent(type, payload) {
      const set = winListeners.get(type)
      if (!set) return
      for (const fn of set) fn(payload)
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

  const parts = buildDefaultDom()
  if (options.preDom) options.preDom(parts, createElement)
  const document = createDocument(parts, schemeRef)
  const effects = []
  const observers = []

  class FakeMutationObserver {
    constructor(callback) {
      this.callback = callback
      this.targets = []
      observers.push(this)
    }
    observe(target, opts) {
      this.targets.push({ target, opts })
    }
    disconnect() {
      this.targets = []
    }
  }

  const store = {}
  if (theme) store.theme = {}
  if (slots) store.slots = {}
  if (configForms) store.configForms = {}
  if (locale) store.locale = {}

  const ctx = {
    theme,
    slots,
    configForms,
    locale,
    reflect: { store },
    get(name) {
      return ctx[name]
    },
    effect(fn, label = 'anonymous') {
      const result = fn()
      if (typeof result !== 'function') throw new TypeError('Invalid effect')
      effects.push({ label, disposer: result })
      return result
    },
  }

  const previousDocument = globalThis.document
  const previousObserver = globalThis.MutationObserver
  const previousWindow = globalThis.window
  globalThis.document = document
  globalThis.MutationObserver = FakeMutationObserver
  globalThis.window = window

  return {
    id,
    exports,
    ctx,
    document,
    window,
    storage,
    parts,
    themeState: theme ? theme.state : undefined,
    slotsState: slots && slots.registrations ? slots.registrations : [],
    apply: () => exports.apply(ctx),
    dispose: () => {
      while (effects.length) {
        effects.pop().disposer()
      }
    },
    registeredEffects: () => effects.map((entry) => entry.label),
    setScheme: (value) => {
      schemeRef.value = value === 'dark' ? 'dark' : 'light'
    },
    mutate: (target) => {
      for (const observer of observers) {
        if (observer.targets.some((entry) => entry.target === target)) observer.callback([], observer)
      }
    },
    observers,
    liveObservers: () => observers.filter((observer) => observer.targets.length > 0).length,
    liveWindowListeners: (type) => (winListeners.has(type) ? winListeners.get(type).size : 0),
    restore: () => {
      if (previousDocument === undefined) delete globalThis.document
      else globalThis.document = previousDocument
      if (previousObserver === undefined) delete globalThis.MutationObserver
      else globalThis.MutationObserver = previousObserver
      if (previousWindow === undefined) delete globalThis.window
      else globalThis.window = previousWindow
    },
  }
}
