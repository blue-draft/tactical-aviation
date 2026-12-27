import type { ReactNode } from 'react'
import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'

const Out = ({ url, children }: { url: string; children: ReactNode }) => (
  <a href={url} target="_blank" rel="noreferrer">
    {children}
  </a>
)

/** Хто намалював креслення і звідки взято факти. */
export function Sources({ plane }: { plane: Aircraft }) {
  const { lang, t } = useLang()
  const { drawing, ukraine } = plane
  return (
    <>
      <p className="small-note">
        {drawing.origin === 'own' ? (
          t.ownDrawing
        ) : (
          <>
            {t.adaptedDrawing} <Out url={drawing.url}>{drawing.title}</Out>, {drawing.author},{' '}
            <Out url={drawing.license.url}>{drawing.license.name}</Out>. {drawing.changes[lang]}
          </>
        )}
      </p>
      <ul className="sources">
        {plane.sources.map(({ title, url, note }) => (
          <li key={url}>
            <Out url={url}>{title}</Out>
            {note && <span className="muted">: {note[lang]}</span>}
          </li>
        ))}
        {ukraine && (
          <li>
            <Out url={ukraine.source}>{new URL(ukraine.source).hostname.replace(/^(www|en)\./, '')}</Out>
            <span className="muted">: {t.ukraineSource}</span>
          </li>
        )}
      </ul>
    </>
  )
}
