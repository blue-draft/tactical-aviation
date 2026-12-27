import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const j20: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M6.2 1.4V.35M13.6 1.4V.45M12.8 1.3L13.5 .9" />
      <circle className="tyre" cx="6.2" cy="0.34" r="0.34" />
      <circle className="hub" cx="6.2" cy="0.34" r="0.163" />
      <circle className="tyre" cx="13.6" cy="0.48" r="0.48" />
      <circle className="hub" cx="13.6" cy="0.48" r="0.23" />
      <path className="body" d="M16 2.7L16.6 2.86L18.6 4.69H19.6L20.4 3.8L19.6 2.5Z" />
      <path className="body" d="M16.8 1.5L18 .92H19L19.6 1.7Z" />
      <path className="body dark" d="M19 2.5L20.6 2.3V1.62L19 1.44Z" />
      <path className="panel" d="M19.8 2.4V1.52" />
      <path className="hull" d="M0 1.98Q1.2 2.3 2.6 2.52L3.6 2.68L7 3.14Q10 3.2 13 2.96L19 2.56V1.44L14 1.12L7 1.1L3.4 1.34Q1.2 1.64 0 1.98Z" />
      <path className="panel" d="M0 1.98L6.2 2.1L19 2.1M2.4 2.48V1.46M9.8 3.16V2.2M13 2.94V1.12M16.4 2.74V1.26M8.8 1.1L9.4 1.5H13L13.6 1.12" />
      <path className="glass" d="M3.4 2.66Q4.3 3.22 5.2 3.36Q6.4 3.4 7.4 3.13L6.8 2.86L3.7 2.58Z" />
      <path className="body" d="M6.6 2.48L7.3 1.22L9.6 1.12V2.36L7.6 2.6Z" />
      <path className="intake" d="M6.6 2.48L7.3 1.22L7.62 1.2L6.96 2.52Z" />
      <path className="body" d="M7.6 2.44L9.6 2.78H10.6L10.2 2.42Z" />
      <path className="body" d="M10.8 2.4Q14 2.56 18 2.36L18.2 2.24L14 2.24Z" />
      <path className="body" d="M16.8 2.16L20.6 2.12L21.2 2L20.6 1.88L17 1.84Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M19 .14V1.18L20.6 1.04V.26Z" />
        <path className="body" d="M10.4 1.9L15.4 6.2L15.8 6.505H16.9L17.2 6.2L18.4 2V0H10.4Z" />
        <path className="panel" d="M11 2.2L15.7 6.2M16.9 2.1L16.4 6.3M16.6 4.2H17.7" />
        <path className="body" d="M7.4 1.6L9.6 3.9H10.5L10.9 3.6L10.3 1.7Z" />
        <path className="hull" d="M6.4 1L6.8 1.6L10 1.86L18 2.1L19 1.4V0H6.4Z" />
        <path className="intake" d="M6.4 1L6.8 1.6L7.12 1.63L6.74 1.02Z" />
        <path className="body" d="M16.8 1.7V2.1L20.4 2L21.2 1.86L20.4 1.7Z" />
        <path className="panel" d="M9.8 .9V1.84M13 .6V1.96M16.4 .3V2.04M10.4 1H18.8" />
        <path className="body" d="M16 1.86L18.6 2.66H19.6L20.4 2.36L19.6 1.92L18 1.76Z" />
      </Mirror>
      <path className="hull" d="M0 0L2.6 -.66L6 -1L9.6 -.86L14 -.4L19 -.1V.1L14 .4L9.6 .86L6 1L2.6 .66Z" />
      <path className="glass" d="M3.4 0Q3.7 .42 4.8 .5Q6.4 .46 7.4 0Q6.4 -.46 4.8 -.5Q3.7 -.42 3.4 0Z" />
      <path className="panel" d="M2 -.53V.53" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.4 1.2L1.6 .5" />
        <path className="tyre" d="M1.44 .05Q1.6 -.04 1.76 .05V.91Q1.6 1 1.44 .91Z" />
        <path className="body" d="M1.78 2.4L2.58 4.69H2.68L2.02 2.36Z" />
        <path className="body" d="M1.58 1.3L1.98 .92H2.08L1.76 1.6Z" />
        <path className="body" d="M1.5 2.44L3.9 2.84V2.78L1.6 2.24Z" />
        <path className="body" d="M1.6 2.4L6.505 2.2V2.14L1.7 2.12Z" />
        <path className="body" d="M.6 2.72L1.6 2.48L2 2.16L1.5 1.12H.6Z" />
        <path className="intake" d="M.96 2.4L1.52 2.3L1.76 2.12L1.36 1.28H1.04Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.04 .04Q.13 -.04 .22 .04V.64Q.13 .72 .04 .64Z" />
      </Mirror>
      <path className="hull" d="M0 1.1H.7L.98 2.04L.62 2.76Q.4 3.12 0 3.16Q-.4 3.12 -.62 2.76L-.98 2.04L-.7 1.1Z" />
      <path className="glass" d="M-.5 2.8Q-.46 3.38 0 3.38Q.46 3.38 .5 2.8Q0 2.66 -.5 2.8Z" />
      <path className="panel" d="M-.98 2.04H.98" />
    </g>
  ),
}
