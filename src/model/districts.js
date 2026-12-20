import * as T from 'three'
import {
  box,
  batch,
  mark,
  cyl,
  sphere,
  shadow,
  group,
  material,
  ivory,
  ink,
  dark,
  orange,
  metal,
} from './parts.js'
const white = 0xf9f7ed,
  tar = 0x474e56,
  glass = 0x305267,
  grass = 0x92b84f,
  roof = 0xe96430
const shades = [0x246044, 0x458341, 0x7ba630, 0x4b973e, 0x26784d]
const signs = [-1, 1]

function car(p, color, scale = 1) {
  const c = group(p)
  c.scale.setScalar(scale)
  box(c, color, 0, 0.104, 0, 0.485, 0.131, 0.225, 0.04)
  box(c, 0x233440, -0.025, 0.18, 0, 0.287, 0.113, 0.199, 0.039)
  box(c, color, -0.03, 0.235, 0, 0.19, 0.02, 0.196)
  for (const s of signs) {
    for (const x of [-0.148, 0.148])
      cyl(c, ink, x, 0.064, s * 0.108, 0.058, 0.033, 10).rotation.x = Math.PI / 2
    box(c, white, 0.241, 0.122, 0.066 * s, 0.01, 0.047, 0.049)
    box(c, 0xe43926, -0.241, 0.122, 0.066 * s, 0.01, 0.044, 0.051)
  }
  batch(c)
  return c
}

export function districts(deck) {
  const land = group(deck, 0, 0.076, 0)
  const downtown = group(land),
    park = group(land),
    garage = group(land)
  const roads = group(land)
  let seed = 921
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  const windows = material(0x5e8391)
  const lamps = new T.MeshBasicMaterial({ color: 0xfff5c6 })
  function tree(p, x, z, h = 0.8) {
    const y = 0.12
    cyl(p, 0x73463a, x, y + h * 0.29, z, 0.054, h * 0.57, 8)
    const r = 0.24 * h + 0.065
    const top = sphere(p, shades[Math.floor(random() * 5)], x, y + h * 0.78, z, r)
    top.scale.y *= 1 + random() * 0.68
    if (h > 0.8) {
      sphere(p, shades[1], x + r * 0.62, y + h * 0.67, z, r * 0.66)
      sphere(p, shades[2], x - r * 0.4, y + h * 0.97, z + r * 0.32, r * 0.6)
    }
  }
  function lawn(p, x, z, w, d) {
    box(p, white, x, 0.06, z, w, 0.105, d, 0.05)
    box(p, grass, x, 0.12, z, w - 0.14, 0.063, d - 0.14, 0.028)
  }
  // Rounded traffic circuit with two inner intersections.
  box(roads, tar, 0, 0.006, 0, 9.14, 0.035, 7.65)
  for (const s of signs) {
    for (let i = -8; i <= 8; i++) box(roads, white, i * 0.48, 0.032, s * 3.41, 0.238, 0.012, 0.036)
    for (let i = -6; i <= 6; i++) box(roads, white, s * 4.13, 0.032, i * 0.47, 0.036, 0.012, 0.23)
    for (let j = -3; j <= 3; j++) {
      box(roads, white, s * 3.12, 0.032, 1.29 + j * 0.099, 0.25, 0.01, 0.045)
      box(roads, white, -0.34 + j * 0.103, 0.032, s * 2.56, 0.054, 0.01, 0.25)
    }
    for (let i = -8; i <= 8; i++) box(roads, 0xffc654, i * 0.466, 0.032, s * 3.77, 0.46, 0.01, 0.025)
  }
  for (let i = -6; i <= 6; i++) box(roads, white, i * 0.426, 0.032, 1.29, 0.224, 0.01, 0.031)
  lawn(downtown, -2.22, -1, 2.96, 3.96)
  lawn(park, -2.22, 2.33, 2.96, 1.36)
  lawn(park, 1.84, -1, 3.74, 3.96)
  box(garage, 0xd5d6ce, 1.84, 0.06, 2.33, 3.74, 0.105, 1.36, 0.05)

  function tower(x, z, w, d, n, tone, bands, columns, antenna = false) {
    const p = downtown
    const h = n * 0.355
    box(p, tone, x, 0.15 + h / 2, z, w, h, d)
    for (let i = 0; i < n; i++) {
      const y = 0.155 + i * 0.355
      box(p, bands, x, y + 0.03, z, w + 0.055, 0.085, d + 0.055)
      for (const s of signs) {
        for (let j = 0; j < columns; j++) {
          const xx = x + ((j + 0.5) / columns - 0.5) * w
          if (random() < 0.34)
            box(p, windows, xx, y + 0.206, z + s * (d * 0.5 + 0.008), (w / columns) * 0.87, 0.26, 0.025)
        }
        if (random() < 0.42)
          box(p, windows, x + s * (w * 0.5 + 0.01), y + 0.206, z, 0.024, 0.252, d * 0.83)
      }
    }
    for (const s of signs)
      for (let j = 0; j <= columns; j++) {
        box(
          p,
          bands,
          x + (j / columns - 0.5) * w,
          h / 2 + 0.163,
          z + s * (d / 2 + 0.016),
          j === 0 || j === columns ? 0.067 : 0.033,
          h,
          0.051,
        )
        box(
          p,
          bands,
          x + s * (w / 2 + 0.023),
          h / 2 + 0.163,
          z + (j / columns - 0.5) * d,
          0.044,
          h,
          0.04,
        )
      }
    const y = 0.184 + h
    box(p, white, x, y, z, w + 0.114, 0.144, d + 0.108, 0.028)
    box(p, 0x8a9698, x, y + 0.071, z, w - 0.086, 0.024, d - 0.086)
    box(p, 0xdddcd4, x + 0.03, y + 0.164, z, w * 0.61, 0.18, d * 0.58)
    for (let k = -1; k <= 1; k++) box(p, dark, x + k * 0.116, y + 0.26, z, 0.062, 0.017, d * 0.32)
    if (antenna) {
      cyl(p, dark, x - 0.2, y + 0.52, z, 0.032, 0.75, 10)
      cyl(p, orange, x - 0.2, y + 0.92, z, 0.05, 0.117, 10)
    }
  }
  tower(-2.77, -1.92, 1.08, 1.15, 11, glass, white, 4, true)
  tower(-1.48, -1.79, 0.92, 1.27, 8, 0x336978, 0xb8d5d4, 3)
  tower(-3.01, -0.31, 0.79, 1.08, 6, 0x284959, 0xf1efe6, 3)
  tower(-1.76, -0.33, 1.22, 0.91, 4, glass, 0xe5e6e1, 4)
  for (let i = 0; i < 6; i++) tree(downtown, -3.4 + i * 0.475, 0.65, 0.49 + random() * 0.38)
  for (let i = 0; i < 4; i++) tree(downtown, -1, -2.68 + i * 0.77, 0.48)
  for (let i = 0; i < 2; i++) tree(downtown, -3.42, -2.69 + i * 1.57, 0.92)

  // A stand of trees, boardwalk and stream for RafflesGo.
  for (let i = 0; i < 17; i++)
    tree(park, -3.4 + random() * 1.63, 1.87 + random() * 0.91, 0.58 + random() * 0.84)
  box(park, 0x49a7ac, -1.36, 0.158, 2.34, 0.82, 0.055, 1.19, 0.025)
  for (let k = 0; k < 10; k++)
    box(park, 0xa4e4dc, -1.6 + random() * 0.5, 0.19, 1.9 + random() * 0.93, 0.083, 0.009, 0.021)
  for (let k = 0; k < 8; k++) box(park, 0xcb9565, -1.95 + 0.148 * k, 0.228, 2.55, 0.13, 0.068, 0.36)
  tree(park, -1.05, 1.97, 0.59)
  for (let i = 0; i < 7; i++) tree(park, 0.17 + i * 0.51, -2.7, 0.58 + random() * 0.42)
  for (let i = 0; i < 4; i++) tree(park, 3.35, 0.62 - i * 0.38, 0.65 + random() * 0.56)
  // Terracotta roofed shophouses beside the loading pad.
  for (let i = 0; i < 4; i++) {
    const x = 0.45 + i * 0.735
    box(park, [0xf8dca2, 0x9bcfce, 0xffb992, 0xffebc6][i], x, 0.522, 0.405, 0.704, 0.75, 0.73)
    for (const dx of [-0.16, 0.16]) {
      box(park, glass, x + dx, 0.674, 0.778, 0.185, 0.225, 0.036)
      box(park, glass, x + dx, 0.291, 0.778, 0.207, 0.28, 0.036)
    }
    box(park, ivory, x, 0.494, 0.844, 0.729, 0.056, 0.234)
    for (const side of signs)
      box(park, roof, x, 1, 0.41 + side * 0.217, 0.738, 0.093, 0.506).rotation.x = side * 0.455
  }
  // Multi-storey carpark, entrance barrier and illuminated sign.
  for (let j = 0; j < 3; j++) box(garage, ivory, 2.49, 0.17 + j * 0.414, 2.33, 1.94, 0.106, 1.19, 0.031)
  for (const s of signs)
    for (const x of [1.64, 2.49, 3.34]) {
      box(garage, 0xc4c8c8, x, 0.55, 2.33 + s * 0.48, 0.094, 0.91, 0.098)
    }
  for (let j = 0; j < 3; j++) {
    box(garage, 0x5587bd, 2.49, 0.164 + j * 0.414, 2.93, 1.85, 0.05, 0.011)
    if (j < 2) box(garage, 0x384a52, 2.49, 0.377 + j * 0.414, 2.33, 1.72, 0.329, 0.794)
  }
  for (let j = 0; j < 5; j++) box(garage, metal, 1.81 + j * 0.345, 1.054, 2.33, 0.023, 0.012, 0.89)
  for (let j = 0; j < 3; j++) {
    const c = car(garage, [orange, 0x4276b6, white][j], 1.08)
    c.position.set(1.984 + j * 0.345, 1.05, 2.34)
    c.rotation.y = -Math.PI / 2
  }
  for (let i = 0; i < 5; i++) box(garage, white, 0.16 + i * 0.284, 0.134, 2.33, 0.024, 0.013, 0.81)
  cyl(garage, ink, 0.76, 0.71, 2.14, 0.051, 1.17, 10)
  box(garage, ivory, 0.76, 1.34, 2.14, 0.68, 0.68, 0.093, 0.044)
  mark(garage, 'P', 0.76, 1.34, 2.19, 0.59, 0.59, '#fff', '#1854a6')
  for (const i of [0, 1, 2, 3, 4]) {
    const x = -3.75 + i * 1.88
    cyl(roads, dark, x, 0.4, 3.79, 0.024, 0.741, 8)
    box(roads, dark, x, 0.765, 3.67, 0.055, 0.045, 0.288)
    box(roads, lamps, x, 0.734, 3.565, 0.093, 0.04, 0.166)
  }
  for (const g of [roads, garage, downtown, park]) batch(g)
  const route = new T.CurvePath()
  const point = (x, z) => new T.Vector3(x, 0, z)
  const corners = [
    [4.16, 3.47],
    [-4.16, 3.47],
    [-4.16, -3.47],
    [4.16, -3.47],
  ].map(([x, z]) => point(x, z))
  for (let i = 0; i < 4; i++) {
    const v = corners[i],
      next = corners[(i + 1) % 4],
      prev = corners[(i + 3) % 4]
    const a = v.clone().lerp(prev, 0.078),
      b = v.clone().lerp(next, 0.078)
    route.add(new T.QuadraticBezierCurve3(a, v, b))
    route.add(new T.LineCurve3(b, next.clone().lerp(v, 0.078)))
  }
  const cars = [orange, 0x3472b9, ivory, 0xf6bb28, 0xc43022, white, 0x47898a].map((c) =>
    car(land, c, 1.1),
  )
  const places = { value: downtown, park: garage, forest: park }
  function animate(t, scale) {
    cars.forEach((obj, i) => {
      const f = (t * 0.044 + i / 7) % 1
      obj.position.copy(route.getPoint(f))
      obj.position.y = 0.031
      const a = route.getTangent(f)
      obj.rotation.y = -Math.atan2(a.z, a.x)
      obj.scale.setScalar(1.1 * scale)
    })
  }
  function illuminate(night) {
    windows.emissive.setHex(night ? 0xf9b959 : 0x000000)
    lamps.color.setHex(night ? 0xffbb43 : 0xfff1d4)
  }
  return { animate, illuminate, places, roads }
}
