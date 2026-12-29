import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AircraftDialog } from './components/AircraftDialog'
import { CompareBar } from './components/CompareBar'
import { CompareDialog } from './components/CompareDialog'
import { Intro } from './components/Intro'
import { LangMenu } from './components/LangMenu'
import { Modal } from './components/Modal'
import { Timeline } from './components/Timeline'
import { Toolbar } from './components/Toolbar'
import { MAX_COMPARED } from './compare'
import { aircraft } from './data'
import { initialLang, LangContext, saveLang } from './i18n'
import { NARROW, useMedia } from './media'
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
  const [selectedId, setSelectedId] = useState<string>()
  const [comparedIds, setComparedIds] = useState<string[]>([])
  const [showCompare, setShowCompare] = useState(false)
  const narrow = useMedia(NARROW)
  const t = messages[lang]
  const selected = aircraft.find((a) => a.id === selectedId)
  const compared = comparedIds.map((id) => aircraft.find((a) => a.id === id)!)
  const visible = filterAircraft(aircraft, filters)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${t.title}: ${t.lead.toLowerCase()}`
  }, [lang, t])

  // Фільтр змінили посеред списку: показуємо результати від початку, панель лишається на місці.
  const results = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const list = results.current!
    const bar = list.previousElementSibling!
    const hidden = bar.getBoundingClientRect().bottom - list.getBoundingClientRect().top
    if (hidden > 1) window.scrollBy({ top: -hidden, behavior: 'instant' })
  }, [filters])

  const toggleCompared = (id: string) =>
    setComparedIds((ids) => {
      if (ids.includes(id)) return ids.filter((other) => other !== id)
      return ids.length < MAX_COMPARED ? [...ids, id] : ids
    })

  const changeLang = (next: Lang) => {
    saveLang(next)
    setLang(next)
  }

  return (
    <LangContext value={lang}>
      <nav className="top-bar">
        <a className="button" href="#atlas">
          {t.intro.skip} ↓
        </a>
        <button type="button" className="button" onClick={() => setShowNote(true)}>
          {t.aboutDrawings}
        </button>
        <LangMenu onChange={changeLang} />
      </nav>
      <Intro now={range.to} total={aircraft.length} />
      <div className="page">
        <main id="atlas">
          <h2 className="atlas-title">{t.lead}</h2>
          <div className="sheets">
            <Toolbar
              filters={filters}
              onChange={setFilters}
              shown={visible.length}
              total={aircraft.length}
            />
            <div className="results" ref={results}>
              {visible.length > 0 ? (
                <Timeline planes={visible} range={range} onSelect={setSelectedId} />
              ) : (
                <div className="empty">
                  <p>{t.nothingFound}</p>
                  <button type="button" className="button" onClick={() => setFilters(noFilters)}>
                    {t.showAll}
                  </button>
                </div>
              )}
            </div>
            <p className="muted">{narrow ? t.timelineNoteNarrow : t.timelineNote}</p>
          </div>
          {compared.length > 0 && (
            <CompareBar
              planes={compared}
              onRemove={toggleCompared}
              onClear={() => setComparedIds([])}
              onCompare={() => setShowCompare(true)}
            />
          )}
        </main>
        <footer className="site-footer">
          <a href="https://blue-draft.github.io/caliber-atlas/">{t.sisterSite}</a>
        </footer>
      </div>
      {selected && (
        <AircraftDialog
          plane={selected}
          compared={comparedIds.includes(selected.id)}
          compareFull={comparedIds.length >= MAX_COMPARED}
          onToggleCompare={() => {
            toggleCompared(selected.id)
            setSelectedId(undefined)
          }}
          onClose={() => setSelectedId(undefined)}
        />
      )}
      {showCompare && <CompareDialog planes={compared} onClose={() => setShowCompare(false)} />}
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
