import test from 'node:test'
import assert from 'node:assert/strict'
import { createHost } from './harness.mjs'

// Exercise lib/client.js including the minifier. Capture the actual transform of
// the head, rather than trusting an internal heading flag or a screenshot.
function runOcean(hz, run, reduced = false) {
  const host = createHost()
  const { document: doc, window: win } = host
  const create = doc.createElement
  const events = new Map()
  const frames = new Map()
  const original = new Map()
  let id = 0, tick = 0, pose, drawings = 0
  const mock = (name, value) => {
    original.set(name, Object.getOwnPropertyDescriptor(globalThis, name))
    globalThis[name] = value
  }
  mock('matchMedia', () => ({ matches: reduced }))
  mock('Path2D', class { constructor(d) { this.d = d } })
  mock('requestAnimationFrame', (fn) => { frames.set(++id, fn); return id })
  mock('cancelAnimationFrame', (id) => frames.delete(id))
  doc.addEventListener = (name, fn) => events.set(name, fn)
  doc.removeEventListener = (name, fn) => { if (events.get(name) === fn) events.delete(name) }
  doc.createElement = (tag) => {
    const el = create(tag)
    if (tag !== 'canvas') return el
    const stack = []
    let m = [1, 0, 0, 1, 0, 0]
    const ctx = {
      canvas: el,
      save() { stack.push(m.slice()) },
      restore() { m = stack.pop(); assert.ok(m) },
      translate(x, y) {
        m[4] += x * m[0] + y * m[2]
        m[5] += x * m[1] + y * m[3]
      },
      scale(x, y) { m[0] *= x; m[1] *= x; m[2] *= y; m[3] *= y },
      rotate(t) {
        const [a, b, c, d, x, y] = m
        const s = Math.sin(t), k = Math.cos(t)
        m = [a*k+c*s, b*k+d*s, c*k-a*s, d*k-b*s, x, y]
      },
      clearRect() { assert.equal(stack.length, 0); pose = null; drawings++ },
      fill(p) {
        if (p?.d.startsWith('M-317 -9')) {
          pose = { x: m[4], y: m[5], noseX: -317*m[0]-9*m[2], dorsalY: -m[3] }
        }
      },
      createLinearGradient() { return { addColorStop() {} } },
      setTransform() {}, fillRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
      arc() {}, ellipse() {}, bezierCurveTo() {}, stroke() {}, clip() {}, drawImage() {},
    }
    el.getContext = (type) => type === '2d' ? ctx : null
    return el
  }
  const step = (n = 1) => {
    for (let i = 0; i < n; i++) {
      const fs = [...frames.values()]
      frames.clear()
      for (const fn of fs) fn(tick * 1000 / hz)
      tick++
    }
    return pose
  }
  try {
    host.apply()
    const api = win.__dshSapphireSkin
    api.setPrefs({ wallpaper: 'frost-caustic' })
    step()
    return run({ api, step, doc, events, frames, drawings: () => drawings })
  } finally {
    host.dispose()
    host.restore()
    for (const [k, desc] of original) {
      if (desc) Object.defineProperty(globalThis, k, desc)
      else delete globalThis[k]
    }
    assert.equal(frames.size, 0)
    assert.ok(!events.has('visibilitychange'))
  }
}

test('whale faces its displacement on both halves of both arcs, including a style switch', () => {
  runOcean(90, ({ api, step }) => {
    for (const dir of [-1, 1]) {
      assert.ok(api.triggerWhale())
      const up = step(180)
      const before = step(1)
      api.setPrefs({ wallpaper: 'aurora' })
      const after = step(2)
      assert.ok(Math.abs(after.x - before.x) < 6)
      api.setPrefs({ wallpaper: 'frost-caustic' })
      const peak = step(132)
      const down = step(155)
      for (const s of [up, before, after, peak, down]) {
        assert.equal(Math.sign(s.noseX), dir)
        assert.ok(s.dorsalY < 0)
      }
      assert.equal(Math.sign(peak.x - up.x), dir)
      assert.equal(Math.sign(down.x - peak.x), dir)
      assert.ok(peak.y < up.y && peak.y < down.y)
    }
  })
})

test('turning off automatic visits leaves manual whales active across palette changes', () => {
  runOcean(90, ({ api, step }) => {
    assert.ok(step(360))
    api.setPrefs({ whaleBreach: false })
    assert.equal(step(), null)
    assert.ok(api.triggerWhale())
    const before = step(90)
    api.setPrefs({ colorMode: 'light' })
    assert.deepEqual(step(), before)
    assert.ok(step().x > before.x)
  })
})

test('60/90/144 Hz advance by wall time, not frame count; hiding suspends the clock', () => {
  const positions = [60, 90, 144].map(hz => runOcean(hz, ({ api, step, doc, events, frames }) => {
    api.triggerWhale()
    const p = step(2 * hz)
    assert.equal(api.oceanStats().fps, hz)
    doc.hidden = true
    events.get('visibilitychange')()
    assert.equal(frames.size, 0)
    step(hz * 60)
    doc.hidden = false
    events.get('visibilitychange')()
    assert.deepEqual(step(), p)
    return p.x
  }))
  assert.ok(Math.max(...positions) - Math.min(...positions) < .001)
})

test('all scenes draw without WebGL, preserve unrelated settings and release resources', () => {
  runOcean(120, ({ api, step, doc, frames, drawings, events }) => {
    for (const wallpaper of ['matrix-mist', 'starfield', 'aurora', 'liquid-sapphire', 'frost-caustic']) {
      api.setPrefs({ wallpaper })
      const stats = api.oceanStats()
      assert.equal(stats.renderer, 'Canvas')
      api.setPrefs({ dockOpen: !api.prefs().dockOpen })
      assert.equal(api.oceanStats(), stats)
      const n = drawings()
      step(3)
      assert.equal(drawings() - n, 3)
      assert.equal(doc.querySelectorAll('canvas').length, 2)
    }
    api.setPrefs({ wallpaper: 'none' })
    assert.equal(frames.size, 0)
    assert.equal(doc.querySelectorAll('canvas').length, 0)
    assert.equal(api.oceanStats(), null)
    assert.ok(!events.has('input'))
  })
})

test('reduced motion draws a still and disables manual playback', () => {
  runOcean(144, ({ api, frames, drawings, step }) => {
    assert.equal(api.triggerWhale(), false)
    assert.equal(frames.size, 0)
    const n = drawings()
    assert.ok(n > 0)
    step(144)
    assert.equal(drawings(), n)
  }, true)
})
