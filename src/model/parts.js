import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const ink = 0x1e2227,
  dark = 0x343a42,
  metal = 0x9ca4a9,
  ivory = 0xf9f6e9,
  orange = 0xff580c,
  copper = 0xcf672a
export const clamp = (n) => Math.max(0, Math.min(1, n))
export const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t))
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}

const geometries = new Map(),
  materials = new Map()
function cached(key, create) {
  if (!geometries.has(key)) geometries.set(key, create())
  return geometries.get(key)
}
export function material(c) {
  if (c.isMaterial) return c
  if (!materials.has(c))
    materials.set(c, new T.MeshPhongMaterial({ color: c, shininess: 34, specular: 0x252525 }))
  return materials.get(c)
}
export function mesh(parent, geo, c, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, material(c))
  parent.add(m)
  m.castShadow = m.receiveShadow = true
  m.position.set(x, y, z)
  return m
}
export function box(p, c, x, y, z, w, h, d, r = 0) {
  const geo = r
    ? cached([w, h, d, r].join(), () => new RoundedBoxGeometry(w, h, d, 2, r))
    : cached('box', () => new T.BoxGeometry())
  const m = mesh(p, geo, c, x, y, z)
  if (!r) m.scale.set(w, h, d)
  return m
}
export function cyl(p, c, x, y, z, r, h, n = 36) {
  const m = mesh(
    p,
    cached('c' + n, () => new T.CylinderGeometry(1, 1, 1, n)),
    c,
    x,
    y,
    z,
  )
  m.scale.set(r, h, r)
  return m
}
export function sphere(p, c, x, y, z, r) {
  const m = mesh(
    p,
    cached('ball', () => new T.IcosahedronGeometry(1, 1)),
    c,
    x,
    y,
    z,
  )
  m.scale.setScalar(r)
  return m
}
export function tube(p, c, points, r) {
  const curve = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
  return mesh(p, new T.TubeGeometry(curve, 28, r, 10, false), c)
}
export function mark(p, text, x, y, z, w, h, fg, bg) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = Math.round((512 * h) / w)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, canvas.height)
  ctx.fillStyle = fg
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '900 ' + canvas.height * 0.83 + 'px Arial'
  ctx.fillText(text, 256, canvas.height * 0.54, 480)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const m = mesh(p, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }), x, y, z)
  m.castShadow = false
  m.userData.label = { text, fg, bg }
  return m
}
// Bake the local transforms of static parts. Moving joints, cars and labels stay separate.
export function batch(g) {
  const buckets = new Map()
  for (const m of [...g.children]) {
    if (!m.isMesh || m.material.map) continue
    if (!buckets.has(m.material)) buckets.set(m.material, [])
    buckets.get(m.material).push(m)
  }
  for (const [mat, list] of buckets) {
    if (list.length < 2) continue
    const parts = list.map((m) => {
      g.remove(m)
      m.updateMatrix()
      const geometry = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
      return geometry.applyMatrix4(m.matrix)
    })
    mesh(g, mergeGeometries(parts), mat)
    parts.forEach((geo) => geo.dispose())
  }
}
export function shadow(p, x, y, z, w, d, opacity) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d'),
    fill = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  fill.addColorStop(0, '#0d1217')
  fill.addColorStop(0.49, '#0d12178a')
  fill.addColorStop(1, '#0d121700')
  ctx.fillStyle = fill
  ctx.fillRect(0, 0, 128, 128)
  const m = mesh(
    p,
    new T.PlaneGeometry(w, d),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      opacity,
      depthWrite: false,
    }),
    x,
    y,
    z,
  )
  m.rotation.x = -Math.PI / 2
  m.castShadow = false
  return m
}
