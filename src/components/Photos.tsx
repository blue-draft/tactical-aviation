import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'

/** Фото з автором, ліцензією й посиланням на оригінал. */
export function Photos({ photos }: { photos: Aircraft['photos'] }) {
  const { lang, t } = useLang()
  return (
    <div className="photos">
      {photos.map(({ file, width, height, caption, author, license, url }) => (
        <figure key={file}>
          <a href={url} target="_blank" rel="noreferrer">
            <img
              src={`${import.meta.env.BASE_URL}photos/${file}`}
              width={width}
              height={height}
              alt={caption[lang]}
              loading="lazy"
            />
          </a>
          <figcaption>
            {caption[lang]}
            <span className="muted">
              {t.photo}: {author},{' '}
              <a href={license.url} target="_blank" rel="noreferrer">
                {license.name === 'Public domain' ? t.publicDomain : license.name}
              </a>
              , {t.photoChanges}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
