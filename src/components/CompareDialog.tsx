import { useState } from 'react'
import { compareRows } from '../compare'
import type { Aircraft } from '../data/schema'
import type { View } from '../drawings/drawing'
import { factLabel } from '../facts'
import { useLang } from '../i18n'
import { CompareSheet } from './CompareSheet'
import { Modal } from './Modal'

const viewOrder: View[] = ['side', 'front', 'top']

/** Креслення в одному масштабі, поруч або накладені, і таблиця з різницею від першого літака. */
export function CompareDialog({ planes, onClose }: { planes: Aircraft[]; onClose: () => void }) {
  const { lang, t } = useLang()
  const [view, setView] = useState<View>('side')
  const [overlay, setOverlay] = useState(false)

  return (
    <Modal title={t.compareTitle} onClose={onClose}>
      <div className="compare-controls">
        <div className="filter-group" role="group" aria-label={t.viewChoice}>
          {viewOrder.map((v) => (
            <button key={v} type="button" className="button" aria-pressed={v === view} onClick={() => setView(v)}>
              {t.views[v]}
            </button>
          ))}
        </div>
        <div className="filter-group" role="group" aria-label={t.layoutChoice}>
          <button type="button" className="button" aria-pressed={!overlay} onClick={() => setOverlay(false)}>
            {t.sideBySide}
          </button>
          <button type="button" className="button" aria-pressed={overlay} onClick={() => setOverlay(true)}>
            {t.overlay}
          </button>
        </div>
      </div>

      {overlay ? (
        <>
          <CompareSheet planes={planes} drawn={planes} view={view} tinted />
          <ul className="compare-legend">
            {planes.map((a, i) => (
              <li key={a.id} className={`tint-${i}`}>
                {a.name[lang]}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="compare-grid">
          {planes.map((a) => (
            <figure key={a.id}>
              <figcaption>{a.name[lang]}</figcaption>
              <CompareSheet planes={planes} drawn={[a]} view={view} />
            </figure>
          ))}
        </div>
      )}
      <p className="muted small-note">{t.compareHint}</p>

      <h3>{t.factsTitle}</h3>
      <p className="muted small-note">{t.differenceNote(planes[0]!.name[lang])}</p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <td />
              {planes.map((a) => (
                <th key={a.id} scope="col">
                  {a.name[lang]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows(planes, lang).map(({ key, cells }) => (
              <tr key={key}>
                <th scope="row">{factLabel(key, planes, lang)}</th>
                {cells.map(({ value, difference }, i) => (
                  <td key={planes[i]!.id}>
                    {value}
                    {difference && <small>{difference}</small>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Modal>
  )
}
