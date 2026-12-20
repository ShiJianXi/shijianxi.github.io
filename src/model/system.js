import * as T from 'three'
import { group, smooth, shadow } from './parts.js'
import { hardware } from './hardware.js'
import { districts } from './districts.js'
import { robot } from './arm.js'

export function assembly() {
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-7, 7, 6, -5, 0.1, 90)
  const root = group(scene)
  const { deck, base, fins, pcb } = hardware(root)
  const city = districts(deck)
  const pose = robot(deck)
  const layers = [deck, fins, pcb, base]
  const floor = group(root)
  shadow(floor, 0, 0, 0, 15.3, 13.9, 0.31)
  shadow(floor, 0, 0.01, 0, 13, 11.68, 0.46)
  const light = new T.HemisphereLight(0xfffdfa, 0xb4bed3, 1.39)
  scene.add(light)
  function sun(x, y, z, color, power) {
    const dir = new T.DirectionalLight(color, power)
    dir.position.set(x, y, z)
    scene.add(dir)
    return dir
  }
  const main = sun(-5, 12, 7, 0xffefd9, 2.12)
  const edge = sun(1, 3, -7, 0xdcecff, 1.68)
  const fill = sun(6, 5, 2, 0xf3f6ff, 0.52)
  main.castShadow = true
  Object.assign(main.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.3, far: 27 })
  main.shadow.camera.updateProjectionMatrix()
  main.shadow.mapSize.set(1536, 1536)
  main.shadow.normalBias = 0.016
  main.shadow.bias = -0.00018
  main.shadow.radius = 3
  function theme(night) {
    light.intensity = night ? 0.75 : 1.39
    light.color.setHex(night ? 0xbaccff : 0xfffdfa)
    main.intensity = night ? 1.36 : 2.12
    edge.intensity = night ? 2.83 : 1.68
    fill.intensity = night ? 0.48 : 0.52
    fill.color.setHex(night ? 0xff9944 : 0xf3f6ff)
    city.illuminate(night)
  }
  function update({ aspect = 1.28, rotation = 0, explode = 0, t = 0, build = 1 } = {}) {
    const gap = explode * 2.44
    root.rotation.y = -0.601 + rotation
    layers.forEach((p, i) => (p.position.y = -gap * i))
    floor.position.y = base.position.y - 1.59
    main.target.position.y = -gap
    main.target.updateMatrixWorld()
    const angle = 0.48 - explode * 0.2
    // Keep the elbow and antenna in frame as the arm swings to the back.
    const extra = Math.max(0, Math.sin(rotation)) * 1.24
    const focus = 1.09 - gap * 1.33 + extra * 0.5
    const height = Math.max(11.46 + gap * 2.54 + extra, 14.25 / aspect)
    const width = aspect * height
    Object.assign(camera, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 })
    camera.position.set(0, focus + 32 * Math.sin(angle), 32 * Math.cos(angle))
    camera.lookAt(0, focus, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const rise = (start, duration) => smooth((build - start) / duration)
    const retract = 1 - rise(0, 0.18)
    city.places.value.scale.y = 0.001 + 0.999 * (retract + rise(0.24, 0.225))
    city.places.forest.scale.y = 0.001 + 0.999 * (retract + rise(0.34, 0.21))
    city.places.park.scale.y = 0.001 + 0.999 * (retract + rise(0.49, 0.17))
    city.animate(t, retract + rise(0.5, 0.16))
    const travel = rise(0.41, 0.27) - rise(0.81, 0.19)
    pose(t, travel, rise(0.68, 0.054) - rise(0.75, 0.06))
    root.updateMatrixWorld()
  }
  return { scene, camera, update, theme, layers, places: city.places }
}
