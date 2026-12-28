import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { f16Model } from './f16'

/** Пробна сторінка `trial/model.html`: модель F-16, яку можна крутити. На сайт не потрапляє. */
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.toneMapping = THREE.ACESFilmicToneMapping
document.body.append(renderer.domElement)

const scene = new THREE.Scene()
scene.background = new THREE.Color('#121317')
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture
scene.environmentIntensity = 0.55
const sun = new THREE.DirectionalLight('#ffffff', 2.2)
sun.position.set(-6, 14, 9)
scene.add(sun)

const model = f16Model()
model.position.set(-7.5, 0, 0)
const grid = new THREE.GridHelper(30, 30, '#3a3d45', '#24262c')
scene.add(model, grid)

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
// Напрям погляду можна задати в адресі: ?from=x,y,z
const [x = -17, y = 9, z = 20] = (new URLSearchParams(location.search).get('from') ?? '').split(',').filter(Boolean).map(Number)
camera.position.set(x, y, z)
const controls = new OrbitControls(camera, renderer.domElement)
controls.target.set(0, 1.9, 0)
controls.enableDamping = true
controls.minDistance = 6
controls.maxDistance = 60

function resize() {
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
addEventListener('resize', resize)
resize()
renderer.setAnimationLoop(() => {
  controls.update()
  // Знизу сітка закривала б літак.
  grid.visible = camera.position.y > 0
  renderer.render(scene, camera)
})
