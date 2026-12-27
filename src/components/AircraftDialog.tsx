import { MAX_COMPARED } from '../compare'
import type { Aircraft } from '../data/schema'
import { factLabel, facts } from '../facts'
import { useLang } from '../i18n'
import { Modal } from './Modal'
import { Orders } from './Orders'
import { Photos } from './Photos'
import { Sources } from './Sources'
import { ThreeViews } from './ThreeViews'
import { Zoom } from './Zoom'

/** Картка літака. */
export function AircraftDialog(props: {
  plane: Aircraft
  compared: boolean
  /** Уже обрано найбільшу кількість літаків. */
  compareFull: boolean
  onToggleCompare: () => void
  onClose: () => void
}) {
  const { plane, compared, compareFull, onToggleCompare, onClose } = props
  const { lang, t } = useLang()
  return (
    <Modal title={plane.name[lang]} onClose={onClose}>
      <Zoom>{(scale) => <ThreeViews plane={plane} scale={scale} />}</Zoom>
      <p className="muted small-note">{t.gridNote}</p>
      <p>{plane.description[lang]}</p>

      <button
        type="button"
        className="button compare-toggle"
        disabled={compareFull && !compared}
        onClick={onToggleCompare}
      >
        {compared
          ? t.removeFromCompare
          : compareFull
            ? t.compareFull(MAX_COMPARED)
            : t.addToCompare}
      </button>

      <h3>{t.photosTitle}</h3>
      <Photos photos={plane.photos} />

      <h3>{t.factsTitle}</h3>
      <dl className="facts">
        {facts(plane, lang).map(({ key, value }) => (
          <div key={key}>
            <dt>{factLabel(key, [plane], lang)}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {plane.ukraineOrders && <Orders orders={plane.ukraineOrders} />}

      <h3>{t.historyTitle}</h3>
      <ol className="history">
        {plane.history.map(({ year, text }) => (
          <li key={year}>
            <b>{year}</b>
            <span>{text[lang]}</span>
          </li>
        ))}
      </ol>

      <h3>{t.variantsTitle}</h3>
      <dl className="facts variants">
        {plane.variants.map(({ name, text, drawn }) => (
          <div key={name.en}>
            <dt>
              {name[lang]}
              {drawn && <small>{t.drawn}</small>}
            </dt>
            <dd>{text[lang]}</dd>
          </div>
        ))}
      </dl>

      <h3>{t.sourcesTitle}</h3>
      <Sources plane={plane} />
    </Modal>
  )
}
