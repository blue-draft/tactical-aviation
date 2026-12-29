import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'
import { models } from '../three/models'

const FIELD_OF_VIEW = 30
const STEP = 1.25
const TURN = Math.PI / 18

interface View {
  zoom: (factor: number) => void
  turn: (around: number, up: number) => void
}

function dispose(object: THREE.Object3D) {
  object.traverse((part) => {
    if (!(part instanceof THREE.Mesh || part instanceof THREE.Line)) return
    part.geometry.dispose()
    part.material.dispose()
  })
}

/** Модель, яку можна обертати. Малюється лише після змін, а не щокадру. */
export default function Model({ plane }: { plane: Aircraft }) {
  const { lang, t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const view = useRef<View>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = ref.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    host.append(renderer.domElement)

    const scene = new THREE.Scene()
    const generator = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const environment = generator.fromScene(room, 0.04)
    scene.environment = environment.texture
    scene.environmentIntensity = 0.55
    const sun = new THREE.DirectionalLight('#ffffff', 2.2)
    sun.position.set(-6, 14, 9)
    const grid = new THREE.GridHelper(30, 30, '#80848c', '#80848c')
    grid.material.transparent = true
    grid.material.opacity = 0.25
    scene.add(sun, grid)

    const camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 300)
    camera.position.set(-17, 8, 20)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enablePan = false
    controls.target.set(0, plane.height * 0.4, 0)
    // Пальцем угору й униз гортається картка, убік обертається літак.
    renderer.domElement.style.touchAction = 'pan-y'

    const render = () => {
      // Знизу сітка закривала б літак.
      grid.visible = camera.position.y > 0
      renderer.render(scene, camera)
    }
    controls.addEventListener('change', render)

    /** Відстань, з якої літак уміщується у вікно; 0, доки розмір вікна невідомий. */
    let fit = 0
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = host
      if (!width || !height) return
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const half = Math.tan((FIELD_OF_VIEW * Math.PI) / 360)
      const size = Math.hypot(plane.length, plane.span) / 2
      // Згори крило стоїть упоперек кадру, тож по висоті має вміститися весь розмах.
      const tall = Math.max(size * 0.6, (plane.span / 2) * 1.12)
      const next = Math.max(size / camera.aspect, tall) * (0.95 / half)
      const offset = camera.position.clone().sub(controls.target)
      offset.setLength(fit ? (offset.length() * next) / fit : next)
      fit = next
      controls.minDistance = fit * 0.35
      controls.maxDistance = fit * 1.8
      camera.position.copy(controls.target).add(offset)
      controls.update()
      render()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const place = (change: (s: THREE.Spherical) => void) => {
      const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
      change(s)
      s.radius = THREE.MathUtils.clamp(s.radius, controls.minDistance, controls.maxDistance)
      s.makeSafe()
      camera.position.setFromSpherical(s).add(controls.target)
      controls.update()
      render()
    }
    view.current = {
      zoom: (factor) => place((s) => (s.radius /= factor)),
      turn: (around, up) =>
        place((s) => {
          s.theta += around
          s.phi -= up
        }),
    }

    let closed = false
    let model: THREE.Group | undefined
    models[plane.id]!().then(
      (build) => {
        if (closed) return
        model = build()
        model.position.x = -plane.length / 2
        scene.add(model)
        render()
      },
      () => closed || setFailed(true),
    )

    return () => {
      closed = true
      view.current = null
      observer.disconnect()
      controls.dispose()
      if (model) dispose(model)
      grid.dispose()
      environment.dispose()
      room.dispose()
      generator.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [plane])

  if (failed) return <p role="alert">{t.modelFailed}</p>
  return (
    <div className="zoom">
      <div
        ref={ref}
        className="zoom-frame model"
        role="img"
        aria-label={`${plane.name[lang]}: ${t.model}`}
        tabIndex={0}
        onKeyDown={(e) => {
          const turns: Record<string, [number, number]> = {
            ArrowLeft: [-TURN, 0],
            ArrowRight: [TURN, 0],
            ArrowUp: [0, TURN],
            ArrowDown: [0, -TURN],
          }
          const turn = turns[e.key]
          if (!turn) return
          e.preventDefault()
          view.current?.turn(...turn)
        }}
      />
      <div className="zoom-buttons">
        <button
          type="button"
          className="button"
          aria-label={t.zoomOut}
          title={t.zoomOut}
          onClick={() => view.current?.zoom(1 / STEP)}
        >
          −
        </button>
        <button
          type="button"
          className="button"
          aria-label={t.zoomIn}
          title={t.zoomIn}
          onClick={() => view.current?.zoom(STEP)}
        >
          +
        </button>
      </div>
    </div>
  )
}
