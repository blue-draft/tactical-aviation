import { lazy, Suspense, useState } from 'react'
import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'
import { models } from '../three/models'
import { ThreeViews } from './ThreeViews'
import { Zoom } from './Zoom'

function Failed() {
  return <p role="alert">{useLang().t.modelFailed}</p>
}

// Three.js важкий, тож завантажується лише після вибору 3D.
const Model = lazy(() => import('./Model').catch(() => ({ default: Failed })))

/** Креслення літака, а якщо є модель, то й перемикач на 3D. */
export function Views({ plane }: { plane: Aircraft }) {
  const { t } = useLang()
  const [solid, setSolid] = useState(false)
  return (
    <>
      {plane.id in models && (
        <div className="view-switch" role="group" aria-label={t.viewSwitch}>
          <button type="button" className="button" aria-pressed={!solid} onClick={() => setSolid(false)}>
            {t.drawing}
          </button>
          <button type="button" className="button" aria-pressed={solid} onClick={() => setSolid(true)}>
            3D
          </button>
        </div>
      )}
      {solid ? (
        <Suspense fallback={<div className="zoom"><div className="zoom-frame model" /></div>}>
          <Model plane={plane} />
        </Suspense>
      ) : (
        <Zoom>{(scale) => <ThreeViews plane={plane} scale={scale} />}</Zoom>
      )}
      <p className="muted small-note">{solid ? t.modelNote : t.gridNote}</p>
    </>
  )
}
