import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'

/** Панель унизу екрана з літаками, обраними для порівняння. */
export function CompareBar(props: {
  planes: Aircraft[]
  onRemove: (id: string) => void
  onClear: () => void
  onCompare: () => void
}) {
  const { planes, onRemove, onClear, onCompare } = props
  const { lang, t } = useLang()
  return (
    <section className="compare-bar" aria-label={t.comparison}>
      <ul>
        {planes.map((a) => (
          <li key={a.id}>
            {a.name[lang]}
            <button type="button" aria-label={t.remove(a.name[lang])} onClick={() => onRemove(a.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {planes.length < 2 && <span>{t.addOneMore}</span>}
      <button type="button" className="button" onClick={onClear}>
        {t.clear}
      </button>
      <button type="button" className="button primary" disabled={planes.length < 2} onClick={onCompare}>
        {t.compare(planes.length)}
      </button>
    </section>
  )
}
