import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LangMenu } from './components/LangMenu'
import { Lineup } from './components/Lineup'
import { Modal } from './components/Modal'
import { Timeline } from './components/Timeline'
import { Toolbar } from './components/Toolbar'
import { aircraft } from './data'
import { initialLang, LangContext, saveLang } from './i18n'
import { messages, type Lang } from './messages'
import { filterAircraft, type Filters } from './search'

/** Шкала не залежить від пошуку, щоб роки лишалися на місці. */
const range = {
  from: Math.floor(Math.min(...aircraft.map((a) => a.firstFlight)) / 10) * 10,
  to: new Date().getFullYear(),
}

const noFilters: Filters = { query: '', roles: [], onlyUkraine: false }

export function App() {
  const [lang, setLang] = useState(initialLang)
  const [showNote, setShowNote] = useState(false)
  const [filters, setFilters] = useState(noFilters)
  const t = messages[lang]
  const visible = filterAircraft(aircraft, filters)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
  }, [lang, t])

  // Фільтр змінили посеред списку: показуємо результати від початку, панель лишається на місці.
  const results = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const list = results.current!
    const bar = list.previousElementSibling!
    const hidden = bar.getBoundingClientRect().bottom - list.getBoundingClientRect().top
    if (hidden > 1) window.scrollBy({ top: -hidden, behavior: 'instant' })
  }, [filters])

  const changeLang = (next: Lang) => {
    saveLang(next)
    setLang(next)
  }

  return (
    <LangContext value={lang}>
      <nav className="top-bar">
        <button type="button" className="button" onClick={() => setShowNote(true)}>
          {t.aboutDrawings}
        </button>
        <LangMenu onChange={changeLang} />
      </nav>
      <div className="page">
        <main>
          <h1>{t.title}</h1>
          <p className="muted">
            {t.lead}. {t.inProgress}
          </p>
          <div className="sheets">
            <Toolbar
              filters={filters}
              onChange={setFilters}
              shown={visible.length}
              total={aircraft.length}
            />
            <div ref={results}>
              {visible.length > 0 ? (
                <Timeline planes={visible} range={range} />
              ) : (
                <div className="empty">
                  <p>{t.nothingFound}</p>
                  <button type="button" className="button" onClick={() => setFilters(noFilters)}>
                    {t.showAll}
                  </button>
                </div>
              )}
            </div>
            <p className="muted">{t.timelineNote}</p>
            <h2>{t.threeViews}</h2>
            <Lineup />
            <p className="muted">{t.scaleNote}</p>
          </div>
        </main>
      </div>
      {showNote && (
        <Modal title={t.aboutDrawings} onClose={() => setShowNote(false)}>
          {t.drawingsNote.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Modal>
      )}
    </LangContext>
  )
}
