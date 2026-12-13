/**
 * Low-frequency optical field. One full-screen triangle, no textures or readbacks.
 * UV runs from surface to abyss. Keep text and sharp silhouettes off this buffer.
 */
function oceanLight(el, scene) {
  let gl
  try {
    gl = el.getContext('webgl2', { antialias: false, depth: false, alpha: false, failIfMajorPerformanceCaveat: true })
  } catch (err) {
    return null
  }
  if (!gl) return null
  const prog = gl.createProgram()
  const shader = (kind, source) => {
    const sh = gl.createShader(kind)
    gl.shaderSource(sh, '#version 300 es\n' + source)
    gl.compileShader(sh)
    gl.attachShader(prog, sh)
    gl.deleteShader(sh)
  }
  shader(gl.VERTEX_SHADER, 'out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=vec2(p.x,1.-p.y);gl_Position=vec4(2.*p-1.,0,1);}')
  shader(gl.FRAGMENT_SHADER, [
    'precision highp float;in vec2 uv;out vec4 color;uniform float t;const int m=' + scene + ';',
    'void main(){float x=uv.x,y=uv.y;',
    // Project surface ripples into a shifting fan of light shafts.
    'float a=(x-.68+.39*y)/(1.+y)+.04*sin(t*.24);',
    'float r=a*94.+sin(38.*a+t*.6)+.4*sin(56.*a-t);',
    'float ray=.66+.071*sin(r)+.044*sin(r*2.4+t)+.027*sin(7.*r-t);',
    'float sun=exp(-9.*a*a-3.95*y)*ray;',
    // Advected, nested curves: tight refraction along the crests, broad shadows below.
    'float u=x*5.-.43*t,v=y*6.+.6*sin(u+.51*t)+.24*sin(2.*u+y*3.);',
    'float f=sin(v+.65*sin(u-v+.2*t))+ .26*sin(2.*v+u-.34*t);',
    'float edge=1./(1.+95.*f*f);float w=.55+.45*cos(2.*u+v);',
    'vec3 sea=vec3(.009,.036,.089)+vec3(.01,.15,.32)*exp(-3.1*y);',
    'vec3 glow=vec3(.018,.48,1.07)*sun+vec3(.62,1.,.95)*sun*sun;',
    'vec3 flow=m==1?vec3(.14,.18,.91):vec3(.02,.49,.78);',
    'if(m==5)flow=vec3(.01,.72,.63);',
    'float power=m==1?.48:m==3?.35:m==5?.19:.065;',
    'vec3 col=sea+glow*(m==4?1.2:m==1?.62:.21)+flow*power*(.36+.3*f+.68*edge)*(.28+.72*w);',
    'if(m==4)col+=vec3(.25,.42,.65)*sun*exp(-67.*y)*sin(y*490.+sin(u*3.+y*45.)*2.+t);',
    'if(m==3)col*=vec3(.6,.69,.78);',
    'color=vec4(col,1.);}',
  ].join(''))
  gl.linkProgram(prog)
  const dispose = () => {
    gl.deleteProgram(prog)
    const ext = gl.getExtension('WEBGL_lose_context')
    if (ext) ext.loseContext()
  }
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    dispose()
    return null
  }
  gl.useProgram(prog)
  const time = gl.getUniformLocation(prog, 't')
  return {
    dispose,
    draw(t) {
      gl.uniform1f(time, t)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    size(w, h) {
      el.width = w
      el.height = h
      gl.viewport(0, 0, w, h)
    },
  }
}

function startAmbientCanvas(doc, canvas, mode, seed, dark, animated, whaleOn, hooks) {
  if (!canvas.getContext) return () => {}
  const c = canvas.getContext('2d')
  if (!c) return () => {}
  const win = doc.defaultView || window
  const blue = mode === 'frost-caustic'
  const sonar = mode === 'matrix-mist'
  const bio = mode === 'starfield'
  const liquid = mode === 'liquid-sapphire'
  // Shader palette IDs are independent of the preference list order.
  const scene = liquid ? 1 : sonar ? 2 : blue ? 4 : bio ? 5 : 3
  const { sin, cos, PI, exp, min, max, random } = Math
  const make = () => doc.createElement('canvas')
  const field = make()
  field.className = 'dss-wp-canvas'
  field.style.opacity = dark ? liquid ? '.58' : '1' : '.19'
  canvas.parentNode.insertBefore(field, canvas)
  let gpu = animated && oceanLight(field, scene)
  const stats = { renderer: gpu ? 'WebGL2' : 'Canvas', fps: 0, frameMs: 0 }
  hooks.stats = stats
  const layer = (w, h) => {
    const el = make()
    el.width = w
    el.height = h
    return el.getContext('2d')
  }
  const grad = (ctx, x, y, u, v, ...colors) => {
    const z = ctx.createLinearGradient(x, y, u, v)
    colors.forEach((color, i) => z.addColorStop(i / (colors.length - 1), color))
    return z
  }
  // The fallback has its own canvas; a lost WebGL context can't switch to 2D.
  let rays
  const fallback = () => {
    if (rays) return
    if (gpu) gpu.dispose()
    gpu = null
    stats.renderer = 'Canvas'
    field.style.display = 'none'
    rays = layer(900, 450)
    rays.fillStyle = grad(rays, 0, 0, 0, 450, blue ? '#0856a3' : '#072957', '#041839', '#010919')
    rays.fillRect(0, 0, 900, 450)
    for (let i = 0; i < 165; i++) {
      const x = random() * 900
      rays.setTransform(1, 0, (x - 640) / 1300 - .32, 1, x, 0)
      rays.globalAlpha = (blue ? .13 : .046) * exp(-((x - 552) ** 2) / 74000)
      rays.fillStyle = grad(rays, 0, 0, 0, 160 + random() * 300, '#87ecff', '#0575ed00')
      rays.fillRect(0, 0, 2 + random() ** 2 * 60, 450)
    }
  }
  if (!gpu) fallback()
  // Precompute three ridges and an independent bathymetric point cloud once.
  const trench = !liquid && !bio
  const terrain = trench && layer(1440, 510)
  const scan = trench && layer(1440, 510)
  const ridge = (x, k) => 458 + k * 57 - (sonar ? 395 : 310) * ((x - 700) / 720) ** 2 * (1 + .09 * sin(x * .019 + k) + .027 * cos(x * .07) + .01 * sin(x * .26)) + 42 * sin(x * .008 + k)
  if (trench) {
    for (let k = 0; k < 3; k++) {
      terrain.fillStyle = grad(terrain, 0, 0, 0, 510, ['#0a438476','#073869a6','#041939'][k], '#01081a')
      terrain.beginPath()
      terrain.moveTo(0, 510)
      for (let x = 0; x <= 1440; x++) terrain.lineTo(x, ridge(x, k))
      terrain.lineTo(1440, 510)
      terrain.fill()
    }
    scan.fillStyle = dark ? '#65dfff' : seed.accentFill
    for (let x = 0; x < 1440; x += 4) {
      for (let j = 0; j < 86; j++) {
        const y = ridge(x + sin(x * .009 + j * .04) * j, 1) + j * 3.7 + 9 * sin(x * .022 + j * .16)
        if (y < 510 && random() > .17) {
          scan.globalAlpha = random() * (1 - j / 90)
          scan.fillRect(x, y, 1.8, 1.6)
        }
      }
    }
  }
  const paths = new Map()
  const path = (d, fill, stroke, weight, moving) => {
    let p = paths.get(d)
    if (!p) {
      p = new Path2D(d)
      if (!moving) paths.set(d, p)
    }
    if (fill) {
      c.fillStyle = fill
      c.fill(p)
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = weight
      c.stroke(p)
    }
    return p
  }

  // Left-facing humpback. Only the peduncle deforms; the two flukes lag the spine.
  function drawWhale(phase) {
    const tail = sin(phase - 1.2) * 32
    const tip = sin(phase - 2) * .25
    c.save()
    c.translate(271, 12 + tail)
    c.rotate(tip)
    path('M-20 -6 C18 -7 48 -45 123 -42 Q93 -36 70 -16 Q46 2 22 2 L28 8 C0 33 -34 25 -81 59 C-60 23 -29 13 -16 4 Z',grad(c,10,-42,24,51,'#3982ac','#0b325a','#041731','#071932','#123456'))
    path('M-5 -6 C31 -14 54 -46 123 -42 M-80 58 Q-60 29 -18 11',null,'#7ae1ff8c',1.6)
    c.restore()
    path('M-138 16 Q-100 78 -35 106 Q-51 92 -59 77 L-101 15Z','#09284b')
    const back = 'M-317 -9 Q-315 -18 -291 -24 Q-287 -28 -283 -26 Q-263 -34 -250 -35 Q-244 -39 -239 -37 Q-218 -39 -194 -46 Q-181 -53 -167 -52 C-91 -71 18 -48 86 -32 C111 -26 122 -42 141 -37 Q132 -24 153 -16'
    const body = back + ' C183 -5 223 ' + (tail - 2) + ' 273 ' + (tail + 2) +
      ' L278 ' + (tail + 19) + ' C219 ' + (tail + 21) +
      ' 187 30 115 39 C43 49 -25 73 -150 52 Q-203 47 -258 33 C-287 25 -307 15 -316 2 Q-319 -3 -317 -9Z'
    const shell = path(body,grad(c,0,-59,-8,59,'#3184ad','#0c395d','#061d3b','#03112b','#04132b','#173754'),null,0,true)
    c.save()
    c.clip(shell)
    path('M-317 -8 C-273 -5 -221 15 -180 13 C-152 14 -144 53 6 52 L-29 90 L-346 34Z',grad(c,-211,3,-216,60,'#02112a','#102746','#4e7891'))
    path('M-312 -11 Q-210 -52 -151 -45 Q-45 -68 76 -26 Q-35 -63 -139 -30 Q-219 -35 -312 -11','#6ecbfa28')
    path('M-316 -7 Q-253 -7 -190 12 Q-165 17 -146 11',null,'#010e21',2.7)
    path('M-303 -8 Q-226 -3 -191 11',null,'#4995b28a',1.3)
    path(back,null,grad(c,-290,0,166,0,'#7dd2ed','#d2ffff','#51b5e2','#017abe','#3a89b8'),4)
    for (let i = 0; i < 9; i++) {
      path('M' + (-316 + i * 2) + ' ' + (-2 + i * 2) + ' Q-190 ' + (14 + i * 8) + ' -70 61', null, '#071931b8', 1.5)
    }
    c.restore()
    path('M-183 8 Q-177 2 -164 7 Q-175 15 -183 8','#010a16','#175076',.9)
    c.fillStyle = '#8dcede'
    c.fillRect(-177, 6, 2.5, 1.3)
    c.save()
    c.translate(-119, 25)
    c.rotate(.09 * sin(phase - .9))
    const fin = path('M-8 11 Q-2 -13 30 -5 C63 2 83 33 106 49 Q139 75 191 95 C151 99 107 87 81 72 Q64 67 48 51 Q40 51 31 39 Q25 39 18 27 Q6 26 -8 11',grad(c,61,16,36,65,'#04142c','#09203a','#28577b','#8ab9c7'))
    c.clip(fin)
    path('M-4 0 Q53 58 113 76 Q157 91 192 95 Q106 98 5 77Z','#74d4ee38')
    c.restore()
  }

  // Time and direction belong to the encounter, not the palette or canvas.
  const sea = hooks.sea || (hooks.sea = { time: 0, next: 3, dir: 1 })
  if (!animated || (!whaleOn && sea.auto)) sea.dur = 0
  const launchWhale = (jump, auto) => {
    sea.auto = auto
    sea.start = sea.time
    sea.dir *= -1
    sea.jump = jump
    sea.dur = jump ? 7 : 24
    sea.next = sea.start + sea.dur + 32 + random() * 23
  }
  if (animated) hooks.triggerWhale = () => launchWhale(blue)
  let w, h, rafId, lastTs, stopped, focusX, focusY
  let typed = -10
  let ping = -15
  let poll = 0
  let busy = false
  let answered = -5
  let frames = 0
  let elapsed = 0
  const resize = () => {
    w = win.innerWidth || 1280
    h = win.innerHeight || 800
    const scale = min(win.devicePixelRatio || 1, 1.6, Math.sqrt(2200000 / (w * h)))
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    c.scale(scale, scale)
    const k = min(1, Math.sqrt(500000 / (w * h)))
    if (gpu) gpu.size(max(1, Math.round(w * k)), max(1, Math.round(h * k)))
    drawFrame()
  }
  const motes = Array.from({ length: bio ? 450 : 198 }, () => [random(), random(), random() ** 2, random() * 6])
  const ink = dark ? '#9beaff' : seed.accentFill
  const dot = (x, y, r) => {
    c.beginPath()
    c.arc(x, y, r, 0, PI * 2)
    c.fill()
  }
  function drawFrame() {
    const t = sea.time
    c.clearRect(0, 0, w, h)
    if (gpu) gpu.draw(t)
    else {
      c.globalAlpha = dark ? liquid ? .55 : 1 : .18
      c.drawImage(rays.canvas, (.07 * sin(t * .25) - .08) * w, 0, 1.16 * w, h)
      c.globalAlpha = dark ? .09 : .045
      c.fillStyle = bio ? '#15ffee' : '#388fff'
      for (let j = 0; j < 5; j++) {
        const y = h * (.1 + j * .21 + .13 * sin(j + t * .4))
        c.beginPath()
        c.moveTo(0, y)
        c.bezierCurveTo(w * .38, y + h * .36, w * .65, y - h * .54, w, y)
        c.bezierCurveTo(w * .58, y - h * .42, w * .3, y + h * .43, 0, y + 18)
        c.fill()
      }
    }
    if (whaleOn && animated && t >= sea.next) launchWhale(false, true)
    let wx = -5000, wy = 0, wakeStrength = 0
    if (sea.dur) {
      const p = (t - sea.start) / sea.dur
      if (p >= 1) sea.dur = 0
      else {
        const jump = sea.jump
        const arc = sin(PI * p)
        const span = jump ? .67 : 1.32
        const rise = jump ? .41 : .17
        const sc = min(w / 1440, h / 810) * (jump ? .68 : .94 + .06 * arc)
        wx = w * (.5 + sea.dir * span * (p - .5))
        wy = h * ((jump ? .59 : .38) - rise * arc)
        const fade = min(1, p * 6, (1 - p) * 5)
        wakeStrength = fade * (jump ? max(0, 1 - Math.abs(wy / h - .39) * 5) : 1)
        c.save()
        c.globalAlpha = fade * (dark ? 1 : .46)
        if (jump && blue) {
          const line = h * .39
          c.fillStyle = grad(c, 0, line, 0, line + h * .15, '#479dd3a3', '#07447666', '#05255a00')
          c.fillRect(0, line - 6, w, h * .16)
          c.beginPath()
          c.moveTo(0, 0)
          for (let x = 0; x <= w + 6; x += 6) {
            c.lineTo(x, line + 3 * sin(x * .02 + 2 * t) + sin(.14 * x - 4 * t))
          }
          c.lineTo(w, 0)
          c.fillStyle = grad(c, 0, 0, 0, line, '#061630', '#103977', '#266392', '#86c5e4')
          c.fill()
          c.clip()
        }
        // Artwork faces local -X. Mirror horizontally only, never rotate by PI.
        c.translate(wx, wy)
        c.scale(-sea.dir * sc, sc)
        c.rotate(Math.atan2(PI * rise * h * cos(PI * p), span * w))
        drawWhale(t * (jump ? 1.6 : .94))
        c.restore()
        if (jump && blue) {
          c.fillStyle = ink
          c.strokeStyle = ink
          c.lineWidth = 1
          for (const at of [.16, .84]) {
            const q = (p - at + .086) * 4
            if (q < 0 || q > 1) continue
            c.globalAlpha = .64 * sin(PI * q)
            c.beginPath()
            c.ellipse(w * (.5 + sea.dir * span * (at - .5)), h * .39 + 4, w * .14 * q, h * .011 * q, 0, 0, PI * 2)
            c.stroke()
            for (const [x, y, z] of motes) dot(w * (.5 + sea.dir * span * (at - .5) + (x - .5) * (.1 + q * .24)), h * (.39 - y * q * (1 - q) * .31), z * 2 + .55)
          }
        }
      }
    }
    // Use only explicit host signals. No access to prompt or reply text.
    if (animated && t >= poll) {
      poll = t + .5
      const active = !!readPhase(doc)
      if (active && !busy) ping = t
      if (!active && busy) answered = t
      busy = active
    }
    const age = busy ? (t - ping) % 5 : t - ping
    const probe = age < 5 ? age / 5 : ((t + 3.7) % 15) / 15
    const sx = 1800 - 2160 * probe
    if (trench) {
      c.globalAlpha = dark ? 1 : .14
      c.drawImage(terrain.canvas, 0, h * .37, w, h * .63)
      c.globalAlpha = (sonar ? .41 : .105) + .33 * max(0, 1 - (t - answered) / 2)
      c.drawImage(scan.canvas, 0, h * .37, w, h * .63)
      for (let x = Math.floor(sx / 24) * 24 - 312; x <= sx + 312; x += 24) {
        if (x < 0 || x >= 1440) continue
        c.globalAlpha = exp(-((x - sx) ** 2) / 22000)
        c.drawImage(scan.canvas, x, 0, 24, 510, x * w / 1440, h * .37, w / 60, h * .63)
      }
    }
    if (bio) {
      for (let j = 0; j < 3; j++) {
        const a = t * 1.4 + j * 2
        const pulse = sin(a)
        c.save()
        c.translate(w * (.15 + .35 * j + .06 * cos(a / 5)), h * (.45 + .18 * sin(a * .21 + j)) - pulse * 7)
        const size = min(w, h) / (750 + 250 * j)
        c.scale(size * (1 - pulse * .11), size * (1 + pulse * .1))
        c.globalAlpha = .58
        path('M-43 0 C-42 -58 42 -58 43 0 Q0 15 -43 0', grad(c, 0, -43, 0, 6, ink, '#196cee18', '#36e5ce88'), ink, 1)
        for (let k = -3; k <= 3; k++) {
          c.beginPath()
          c.moveTo(9 * k, 2)
          c.bezierCurveTo(k * 6, 32, k * 12 + 11 * pulse, 44, k * 14 + 21 * cos(a), 99 - 5 * k * k)
          c.stroke()
        }
        c.restore()
      }
    }
    const pull = max(0, 1 - (t - typed) / 3) ** 2 * min(1, (t - typed) * 4)
    c.fillStyle = ink
    for (const [u, v, z, a] of motes) {
      let x = ((u + t * (.007 + z * .024)) % 1) * (w + 100) - 50
      let y = ((v + t * (.004 + z * .009)) % 1) * (h + 150) - 75 + 46 * sin(x * .006 - t * .43 + a)
      const wake = !wakeStrength ? 0 : wakeStrength * exp(-(((x - wx) / (.26 * w)) ** 2 + ((y - wy) / (.14 * h)) ** 2))
      y += (y - wy) * wake * 1.7
      if (pull) {
        x += (focusX - x) * pull * z * .18
        y += (focusY - y) * pull * z * .18
      }
      const glow = max(wake, 1 - Math.abs(x / w - sx / 1440) * 6)
      c.globalAlpha = (.12 + z * .37 + glow * .4) * (.75 + .25 * sin(t + a))
      dot(x, y, .52 + z * 1.42)
      if (bio || z > .93) {
        c.globalAlpha *= .14
        dot(x, y, 2 + z * 3 + glow * 4)
      }
    }
    c.globalAlpha = 1
  }
  const loop = (ts) => {
    if (stopped || doc.hidden) return
    if (lastTs != null) {
      const dt = ts - lastTs
      sea.time += min(80, dt) / 1000
      frames++
      elapsed += dt
      if (elapsed >= 1000) {
        stats.fps = Math.round(1000 * frames / elapsed)
        stats.frameMs = Math.round(10 * elapsed / frames) / 10
        frames = elapsed = 0
      }
    }
    lastTs = ts
    drawFrame()
    rafId = rAF(loop)
  }
  const onVis = () => {
    cAF(rafId)
    lastTs = null
    frames = elapsed = stats.fps = stats.frameMs = 0
    if (animated && !doc.hidden && !stopped) rafId = rAF(loop)
  }
  const off = animated && watchComposer(doc, (card, send) => {
    if (send) ping = sea.time
    else if (sea.time - typed > .5) {
      const box = card.getBoundingClientRect()
      focusX = box.left + box.width / 2
      focusY = box.top + box.height / 2
      typed = sea.time
    }
  })
  const events = (rm) => {
    onEv(win, 'resize', resize, rm)
    onEv(doc, 'visibilitychange', onVis, rm)
    onEv(field, 'webglcontextlost', fallback, rm)
  }
  resize()
  events(0)
  onVis()
  return () => {
    stopped = true
    hooks.stats = hooks.triggerWhale = null
    cAF(rafId)
    events(1)
    if (off) off()
    if (gpu) gpu.dispose()
  }
}
