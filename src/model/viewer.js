import * as T from 'three'
import { smooth } from './parts.js'
import { assembly } from './system.js'

export function mountModel(host, open) {
  const viewport = host.querySelector('.viewport')
  const canvas = host.querySelector('canvas')
  const explodeButton = host.querySelector('#explode'),
    playButton = host.querySelector('#motion')
  const rebuildButton = host.querySelector('#rebuild')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const model = assembly()
  const ray = new T.Raycaster(),
    point = new T.Vector2()
  const tip = viewport.querySelector('.tooltip')
  const links = host.querySelector('.layers')
  const anchors = [
    [-4.4, 0],
    [4.4, -0.12],
    [-4.4, -0.48],
    [4.4, -1.08],
  ]
  const projected = new T.Vector3()
  function locateLinks() {
    links.hidden = !expanded || amount < 0.965
    if (links.hidden) return
    // Keep leaders on the screen-facing side of each plate at every azimuth.
    anchors.forEach(([x, y], index) => {
      projected.set(x, y + model.layers[index].position.y, 0).project(model.camera)
      const el = links.children[index]
      el.style.top = (1 - projected.y) * 50 + '%'
      el.style.width = (1 - Math.abs(projected.x)) * 50 + '%'
    })
  }
  const labels = { value: 'IntraValue', forest: 'RafflesGo', park: 'ParkCastSG' }
  let angle = 0,
    target = 0,
    expanded = false,
    amount = 0,
    visible = false,
    request = 0,
    last = 0,
    time = 0
  let paused = reduced.matches,
    build = 1,
    aspect = 1,
    held = null,
    startAmount = 0,
    beforeBuild = false
  let previous, previousAspect, previousAngle, previousExpanded
  function draw() {
    model.update({ aspect, rotation: angle, explode: amount, build, t: time })
    if (
      amount !== previous ||
      aspect !== previousAspect ||
      angle !== previousAngle ||
      expanded !== previousExpanded
    ) {
      locateLinks()
      previous = amount
      previousAspect = aspect
      previousAngle = angle
      previousExpanded = expanded
      tip.hidden = true
    }
    renderer.render(model.scene, model.camera)
  }
  function wake() {
    if (!visible || request || document.hidden || document.querySelector('dialog[open]')) return
    request = requestAnimationFrame(tick)
  }
  function tick(now) {
    request = 0
    // Idle traffic and arm motion need fewer frames than direct manipulation.
    if (last && !paused && build === 1 && angle === target && amount === +expanded && now - last < 31) {
      wake()
      return
    }
    const dt = last ? Math.min((now - last) / 1000, 0.08) : 0
    last = now
    if (!paused) time += dt
    const rebuilding = build < 1
    if (rebuilding) {
      if (!paused) build = Math.min(1, build + dt / 6)
      amount = T.MathUtils.lerp(startAmount, 1, smooth(build / 0.21)) - smooth((build - 0.225) / 0.25)
      if (build === 1) {
        host.classList.remove('building')
        paused = beforeBuild
        controls()
      }
    } else {
      amount = T.MathUtils.damp(amount, +expanded, 6, dt)
      if (Math.abs(amount - +expanded) < 0.001 || reduced.matches) amount = +expanded
    }
    angle = T.MathUtils.damp(angle, target, 13, dt)
    if (Math.abs(angle - target) < 0.001 || reduced.matches) angle = target
    draw()
    if (!paused || angle !== target || (!rebuilding && amount !== +expanded)) wake()
  }
  function controls() {
    host.classList.toggle('paused', paused)
    host.classList.toggle('expanded', expanded)
    playButton.title = paused ? 'Play motion' : 'Pause motion'
    playButton.setAttribute('aria-label', playButton.title)
    explodeButton.setAttribute('aria-pressed', String(expanded))
    explodeButton.querySelector('span').textContent = expanded ? 'Assemble' : 'Explode'
    rebuildButton.querySelector('span').textContent = build < 1 ? 'Finish' : 'Rebuild'
    tip.hidden = true
    wake()
  }
  function size() {
    const { clientWidth: w, clientHeight: h } = viewport
    if (!h || !w) return
    aspect = w / h
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, 1400 / w))
    renderer.setSize(w, h, false)
    wake()
  }
  function toggleMotion() {
    paused = !paused
    controls()
  }
  function finish() {
    if (build !== 1) paused = beforeBuild
    build = 1
    host.classList.remove('building')
  }
  explodeButton.onclick = () => {
    finish()
    expanded = !expanded
    controls()
  }
  playButton.onclick = toggleMotion
  rebuildButton.onclick = () => {
    if (build !== 1) {
      finish()
      amount = 0
    } else {
      startAmount = amount
      beforeBuild = paused
      build = 0
      paused = false
      expanded = false
      target = 2 * Math.PI * Math.round(angle / (2 * Math.PI))
      host.classList.add('building')
    }
    controls()
  }
  function place(e) {
    const rect = canvas.getBoundingClientRect()
    point.set(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height,
    )
    ray.setFromCamera(point, model.camera)
    let hit = ray
      .intersectObjects(model.layers, true)
      .find((i) => !i.object.material.transparent)?.object
    while (hit) {
      for (const key in model.places) if (model.places[key] === hit) return key
      hit = hit.parent
    }
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    held = { x: e.clientX, y: e.clientY, start: target, dragged: false }
    canvas.setPointerCapture(e.pointerId)
    tip.hidden = true
  }
  canvas.onpointermove = (e) => {
    if (held) {
      const dx = e.clientX - held.x
      if (Math.abs(dx) > 4) held.dragged = true
      if (held.dragged) {
        target = held.start + (dx * 5) / canvas.clientWidth
        wake()
      }
    } else if (e.pointerType === 'mouse') {
      const key = build === 1 && angle === target && amount === +expanded ? place(e) : null
      canvas.classList.toggle('active', !!key)
      tip.hidden = !key
      if (key) {
        tip.textContent = labels[key] + ' ↗'
        const r = canvas.getBoundingClientRect()
        tip.style.left = Math.min(r.width - 80, Math.max(80, e.clientX - r.left)) + 'px'
        tip.style.top = Math.max(38, e.clientY - r.top - 13) + 'px'
      }
    }
  }
  canvas.onpointerleave = () => {
    tip.hidden = true
  }
  canvas.onpointercancel = () => {
    held = null
  }
  canvas.onpointerup = (e) => {
    if (build === 1 && held && !held.dragged && Math.abs(e.clientY - held.y) < 8) {
      const key = place(e)
      if (key) {
        tip.hidden = true
        open(key)
      }
    }
    held = null
  }
  canvas.onkeydown = (e) => {
    if (e.key === 'ArrowRight') target += Math.PI / 6
    else if (e.key === 'ArrowLeft') target -= Math.PI / 6
    else if (e.key === 'Home') target = Math.round(target / (Math.PI * 2)) * Math.PI * 2
    else return
    e.preventDefault()
    wake()
  }
  function syncTheme() {
    model.theme(document.documentElement.dataset.theme === 'night')
    wake()
  }
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  new ResizeObserver(size).observe(viewport)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    last = 0
    wake()
  }).observe(viewport)
  document.addEventListener('visibilitychange', wake)
  document.querySelector('dialog').addEventListener('close', wake)
  reduced.addEventListener('change', () => {
    paused = reduced.matches
    controls()
  })
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    host.classList.remove('ready')
    visible = false
  })
  canvas.addEventListener('webglcontextrestored', () => {
    visible = true
    host.classList.add('ready')
    wake()
  })
  syncTheme()
  size()
  controls()
  draw()
  host.classList.add('ready')
}
