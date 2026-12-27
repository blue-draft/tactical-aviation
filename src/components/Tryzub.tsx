import { TRYZUB_CENTER, TRYZUB_SIDE } from './tryzubPaths'

/** Контур малого герба України (Wikimedia Commons, суспільне надбання), заввишки з рядок. */
export function Tryzub() {
  return (
    <svg className="tryzub" viewBox="-60 12.5 120 200" aria-hidden="true">
      <path d={TRYZUB_CENTER} />
      <path d={TRYZUB_SIDE} />
      <path d={TRYZUB_SIDE} transform="scale(-1 1)" />
    </svg>
  )
}
