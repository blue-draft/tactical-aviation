import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { useLang } from '../i18n'

const LEVELS = [1, 1.5, 2, 3, 4]

/** Збільшення кнопками; збільшене креслення гортається або тягнеться мишею. */
export function Zoom({ children }: { children: (scale: number) => ReactNode }) {
  const { t } = useLang()
  const [level, setLevel] = useState(0)
  const frame = useRef<HTMLDivElement>(null)
  /** Точка креслення в центрі вікна, частки ширини й висоти; початок угорі ліворуч. */
  const centre = useRef({ x: 0.5, y: 0.5 })
  const drag = useRef<{ x: number; y: number } | null>(null)
  const scale = LEVELS[level]!

  const change = (next: number) => {
    const f = frame.current!
    centre.current = {
      x: (f.scrollLeft + f.clientWidth / 2) / f.scrollWidth,
      y: (f.scrollTop + f.clientHeight / 2) / f.scrollHeight,
    }
    setLevel(next)
  }

  // Після збільшення в центрі лишається те саме місце.
  useLayoutEffect(() => {
    const f = frame.current!
    f.scrollLeft = centre.current.x * f.scrollWidth - f.clientWidth / 2
    f.scrollTop = centre.current.y * f.scrollHeight - f.clientHeight / 2
  }, [level])

  const move = (e: PointerEvent) => {
    if (!drag.current) return
    frame.current!.scrollBy(drag.current.x - e.clientX, drag.current.y - e.clientY)
    drag.current = { x: e.clientX, y: e.clientY }
  }

  return (
    <div className="zoom">
      <div
        ref={frame}
        className={level > 0 ? 'zoom-frame zoomed' : 'zoom-frame'}
        tabIndex={level > 0 ? 0 : undefined}
        onPointerDown={(e) => {
          // Палець гортає сам, без нашої допомоги.
          if (e.pointerType !== 'mouse' || e.button !== 0 || level === 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {children(scale)}
      </div>
      <div className="zoom-buttons">
        <button
          type="button"
          className="button"
          aria-label={t.zoomOut}
          title={t.zoomOut}
          disabled={level === 0}
          onClick={() => change(level - 1)}
        >
          −
        </button>
        <output aria-label={t.zoom}>{Math.round(scale * 100)}%</output>
        <button
          type="button"
          className="button"
          aria-label={t.zoomIn}
          title={t.zoomIn}
          disabled={level === LEVELS.length - 1}
          onClick={() => change(level + 1)}
        >
          +
        </button>
      </div>
    </div>
  )
}
