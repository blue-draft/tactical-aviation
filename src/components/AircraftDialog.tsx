import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'
import { Modal } from './Modal'
import { ThreeViews } from './ThreeViews'
import { Zoom } from './Zoom'

/** Картка літака. */
export function AircraftDialog({ plane, onClose }: { plane: Aircraft; onClose: () => void }) {
  const { lang, t } = useLang()
  return (
    <Modal title={plane.name[lang]} onClose={onClose}>
      <Zoom>{(scale) => <ThreeViews plane={plane} scale={scale} />}</Zoom>
      <p className="muted small-note">{t.gridNote}</p>
      <p>{plane.description[lang]}</p>
    </Modal>
  )
}
