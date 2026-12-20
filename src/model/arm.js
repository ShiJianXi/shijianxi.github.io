import * as T from 'three'
import { box, cyl, group, mark, tube, batch, orange, ink, metal, dark, ivory, shadow } from './parts.js'

export function robot(deck) {
  const unit = group(deck, 2.856, 0.22, -1.86)
  unit.rotation.y = 0.536
  const X = -2.9
  const mount = group(unit)
  cyl(mount, dark, 0, 0.05, 0, 0.911, 0.22, 64)
  cyl(mount, ink, 0, 0.197, 0, 0.735, 0.084, 56)
  cyl(mount, orange, 0, 0.392, 0, 0.667, 0.312, 56)
  cyl(mount, dark, 0, 0.592, 0, 0.615, 0.135, 56)
  cyl(mount, orange, 0, 0.719, 0, 0.566, 0.12, 56)
  for (let j = 0; j < 12; j++)
    cyl(
      mount,
      metal,
      0.818 * Math.cos((j * Math.PI) / 6),
      0.174,
      0.818 * Math.sin((j * Math.PI) / 6),
      0.046,
      0.063,
      6,
    )
  box(mount, orange, 0, 1, 0, 0.971, 0.86, 0.78, 0.11)
  box(mount, metal, X, 0.075, 0, 1.55, 0.145, 1.55, 0.053)
  box(mount, dark, X, 0.15, 0, 1.41, 0.068, 1.41, 0.033)
  for (let i = -3; i <= 3; i++) box(mount, orange, X + i * 0.17, 0.187, 0, 0.09, 0.011, 1.13)
  batch(mount)
  function joint(r) {
    const g = group(unit)
    cyl(g, orange, 0, 0, 0, r, 0.824, 56).rotation.x = Math.PI / 2
    for (const s of [-1, 1]) {
      for (const [f, z, c, len] of [
        [0.87, 0.42, ink, 0.102],
        [0.655, 0.485, dark, 0.054],
        [0.4, 0.525, metal, 0.048],
        [0.27, 0.55, ink, 0.042],
      ]) {
        cyl(g, c, 0, 0, s * z, r * f, len, 44).rotation.x = Math.PI / 2
      }
      for (let i = 0; i < 8; i++)
        cyl(
          g,
          metal,
          r * 0.748 * Math.cos((i * Math.PI) / 4),
          r * 0.748 * Math.sin((i * Math.PI) / 4),
          s * 0.482,
          0.026,
          0.034,
          6,
        ).rotation.x = Math.PI / 2
    }
    batch(g)
    return g
  }
  function link(len, width, lower) {
    const g = group(unit)
    const side = lower ? 1 : -1
    box(g, orange, 0, len * 0.5, 0, width, len, 0.69, 0.106)
    box(g, 0xeb4b07, 0, len * 0.48, -0.343, width * 0.55, len * 0.74, 0.06, 0.029)
    box(g, ink, -width * 0.39, len * 0.48, 0, width * 0.306, len * 0.57, 0.736, 0.073)
    box(g, 0x44474a, -width * 0.375, len * 0.48, 0.37, width * 0.15, len * 0.41, 0.023)
    cyl(g, ink, width * 0.6, len * 0.304, 0, 0.112, len * 0.41)
    cyl(g, metal, width * 0.6, len * 0.685, 0, 0.071, len * 0.375)
    for (let j = 0; j < 6; j++)
      box(g, ink, width * 0.095, len * 0.253 + j * 0.101, 0.349, width * 0.44, 0.045, 0.019).rotation.z =
        -0.18
    tube(
      g,
      ink,
      [
        [0, 0.08, -0.17],
        [side * width * 0.788, 0.43, -0.22],
        [side * width * 0.985, len * 0.5, -0.25],
        [side * width * 0.819, len - 0.517, -0.24],
        [0, len - 0.03, -0.152],
      ],
      0.084,
    )
    if (!lower) {
      mark(g, 'JX', 0.068, len * 0.695, 0.35, 0.54, 0.34, '#16191b', '#ff6414').rotation.z = -Math.PI / 2
    }
    batch(g)
    return g
  }
  const l1 = 3.55,
    l2 = 3.44
  const shoulder = joint(0.608),
    elbow = joint(0.514),
    wrist = joint(0.377)
  shoulder.position.y = 1.347
  const lower = link(l1, 0.861, true),
    upper = link(l2, 0.738, false)
  lower.position.copy(shoulder.position)
  const hand = group(unit)
  cyl(hand, ink, 0, -0.419, 0, 0.245, 0.364)
  cyl(hand, metal, 0, -0.614, 0, 0.203, 0.17)
  box(hand, dark, 0, -0.79, 0, 1.244, 0.243, 0.745, 0.061)
  box(hand, metal, 0, -0.914, 0, 1.064, 0.069, 0.715)
  for (let k = 0; k < 6; k++)
    box(hand, k % 2 ? ink : 0xffbc32, k * 0.156 - 0.39, -0.774, 0.38, 0.145, 0.154, 0.022).rotation.z =
      -0.35
  const fingers = [-1, 1].map((s) => {
    const p = group(hand)
    box(p, ink, 0, -1.063, 0, 0.134, 0.516, 0.516, 0.045)
    box(p, metal, 0, -1.306, 0, 0.101, 0.142, 0.436)
    cyl(p, metal, 0, -0.899, 0.258, 0.053, 0.024, 12).rotation.x = Math.PI / 2
    return p
  })
  const load = group(unit)
  box(load, orange, 0, 0, 0, 1.11, 1.11, 1.11, 0.109)
  for (let i = 0; i < 4; i++) {
    const theta = (i * Math.PI) / 2
    const m = mark(
      load,
      '</>',
      Math.sin(theta) * 0.561,
      0,
      Math.cos(theta) * 0.561,
      0.94,
      0.58,
      '#ffffff',
      '#ff620e',
    )
    m.rotation.y = theta
  }
  const contact = shadow(unit, X, 0.207, 0, 2.2, 2.2, 0.5)
  // Solve the two fixed-length links in the local shoulder plane. Keep the
  // wrist upright so the payload always lands squarely on the receiving pad.
  return (t, travel, release) => {
    const x = X + 0.24 * Math.sin(t * 0.66) * (1 - travel)
    const lift = 3.33 + 0.12 * Math.sin(t * 1.33)
    const y = 2.243 + lift * (1 - travel) + release * 0.82
    const dy = y - shoulder.position.y
    const a =
      Math.atan2(dy, x) -
      Math.acos(
        T.MathUtils.clamp((x * x + dy * dy + l1 * l1 - l2 * l2) / (2 * l1 * Math.hypot(x, dy)), -1, 1),
      )
    elbow.position.set(l1 * Math.cos(a), shoulder.position.y + l1 * Math.sin(a), 0)
    lower.rotation.z = a - Math.PI / 2
    upper.position.copy(elbow.position)
    upper.rotation.z = Math.atan2(y - elbow.position.y, x - elbow.position.x) - Math.PI / 2
    wrist.position.set(x, y, 0)
    hand.position.copy(wrist.position)
    load.position.set(x, y - 1.5 - release * 0.82, 0)
    fingers.forEach((p, i) => (p.position.x = (2 * i - 1) * (0.627 + release * 0.154)))
    contact.material.opacity = 0.22 + 0.55 * travel
  }
}
