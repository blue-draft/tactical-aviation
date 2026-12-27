import { useEffect, useState } from 'react'
import { LangMenu } from './components/LangMenu'
import { Lineup } from './components/Lineup'
import { Modal } from './components/Modal'
import { Timeline } from './components/Timeline'
import { aircraft } from './data'
import { initialLang, LangContext, saveLang } from './i18n'
import { messages, type Lang } from './messages'

/** Шкала не залежить від пошуку, щоб роки лишалися на місці. */
const range = {
  from: Math.floor(Math.min(...aircraft.map((a) => a.firstFlight)) / 10) * 10,
  to: new Date().getFullYear(),
}

export function App() {
  const [lang, setLang] = useState(initialLang)
  const [showNote, setShowNote] = useState(false)
  const t = messages[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
  }, [lang, t])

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
            <Timeline planes={aircraft} range={range} />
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
