import { box, group, batch, cyl, mark, ink, dark, metal, orange, copper } from './parts.js'

const silver = 0xc3c7c9,
  gold = 0xe9b456
function bolts(p, y, h) {
  for (const x of [-4.45, 4.45])
    for (const z of [-3.7, 3.7]) {
      cyl(p, ink, x, y, z, 0.142, h)
      cyl(p, metal, x, y + h / 2 + 0.011, z, 0.118, 0.024, 8)
      cyl(p, ink, x, y + h / 2 + 0.028, z, 0.053, 0.02, 6)
    }
}

export function hardware(root) {
  const base = group(root),
    pcb = group(root),
    fins = group(root),
    deck = group(root)
  box(base, ink, 0, -1.46, 0, 9.1, 0.25, 7.45, 0.12)
  box(base, dark, 0, -1.22, 0, 9.6, 0.42, 8.1, 0.19)
  box(base, ink, 0, -0.96, 0, 9.64, 0.47, 8.14, 0.14)
  box(base, metal, 0, -0.731, 0, 9.55, 0.07, 8.06, 0.035)
  box(base, ink, 0, -0.65, 0, 9.45, 0.12, 7.97, 0.056)
  // Side vents, contacts and the etched nameplate.
  for (let s of [-1, 1]) {
    for (let i = -14; i <= 14; i++) {
      box(base, 0x0d1014, 4.821 * s, -1.024, i * 0.21, 0.028, 0.391, 0.122).rotation.x = -0.23
    }
    for (let i = 0; i < 10; i++)
      box(base, 0x090b0c, 1.43 + i * 0.242, -1.03, 4.084 * s, 0.144, 0.32, 0.016).rotation.z = -0.22
    box(base, 0x111416, -2.7, -1.04, 4.077 * s, 2.47, 0.355, 0.024, 0.012)
    for (let i = 0; i < 6; i++)
      box(base, orange, -3.71 + i * 0.156, -1.03, s * 4.101, 0.088, 0.192, 0.019).rotation.z = -0.34
    for (let i = 0; i < 3; i++)
      box(
        base,
        i === 0 ? 0xbfff76 : orange,
        0.21 + i * 0.21,
        -1.014,
        s * 4.083,
        0.108,
        0.106,
        0.028,
        0.014,
      )
    for (const x of [-4.28, -1.04, 1.05, 4.28]) {
      cyl(base, metal, x, -1.02, 4.08 * s, 0.081, 0.033, 8).rotation.x = Math.PI / 2
      cyl(base, ink, x, -1.02, 4.106 * s, 0.041, 0.021, 6).rotation.x = Math.PI / 2
    }
  }
  mark(base, 'JX–01', -2.245, -1.026, 4.102, 1.2, 0.297, '#f2f2ec', '#131619')
  bolts(base, -0.548, 0.14)
  box(pcb, 0x1b4741, 0, -0.49, 0, 9.4, 0.135, 7.98, 0.06)
  box(pcb, ink, 0, -0.339, 0, 3.3, 0.17, 3.3, 0.06)
  box(pcb, silver, 0, -0.23, 0, 2.9, 0.09, 2.9, 0.045)
  mark(pcb, 'JX', 0, -0.182, 0, 2.2, 1.32, '#22272c', '#c3c7c9').rotation.x = -Math.PI / 2
  for (const s of [-1, 1]) {
    for (let i = -18; i <= 18; i++) {
      box(pcb, gold, i * 0.224, -0.419, 3.78 * s, 0.135, 0.03, 0.266)
      box(pcb, gold, i * 0.224, -0.477, 3.998 * s, 0.135, 0.068, 0.036)
      box(pcb, 0x398578, i * 0.204, -0.417, s * 2.61, 0.025, 0.025, 1.86)
      box(pcb, gold, s * 4.69, -0.465, i * 0.19, 0.043, 0.09, 0.102)
    }
    for (let i = -3; i <= 3; i++) {
      box(pcb, ink, i * 1.08, -0.328, s * 2.874, 0.85, 0.18, 0.66)
      box(pcb, ink, s * 3.5, -0.31, i * 0.698, 0.85, 0.203, 0.495)
      for (let j = -2; j <= 2; j++) {
        box(pcb, metal, i * 1.08 + j * 0.137, -0.37, s * 2.49, 0.061, 0.069, 0.189)
        box(pcb, gold, 3.01 * s, -0.37, i * 0.692 + j * 0.1, 0.154, 0.054, 0.054)
      }
    }
  }
  bolts(pcb, -0.35, 0.15)
  box(fins, copper, 0, -0.365, 0, 9, 0.106, 7.52, 0.045)
  for (let i = -21; i <= 21; i++) box(fins, 0xe07437, i * 0.209, -0.23, 0, 0.11, 0.196, 7.5)
  bolts(fins, -0.22, 0.16)
  box(deck, 0x494e52, 0, -0.18, 0, 9.67, 0.18, 8.16, 0.087)
  box(deck, 0xe4e3dc, 0, -0.062, 0, 9.72, 0.22, 8.2, 0.102)
  box(deck, 0x838888, 0, 0.048, 0, 9.37, 0.043, 7.87, 0.02)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) box(deck, orange, s * 4.861, -0.056, 0.12 + i * 0.18, 0.018, 0.11, 0.08)
  }
  ;[base, pcb, fins, deck].forEach(batch)
  return { deck, pcb, fins, base }
}
