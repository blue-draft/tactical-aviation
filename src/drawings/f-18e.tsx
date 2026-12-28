import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f18E: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.9 1.4V.3M10.9 1.4V.4M10 1.45L10.8 .8" />
      <circle className="tyre" cx="4.9" cy="0.3" r="0.3" />
      <circle className="hub" cx="4.9" cy="0.3" r="0.144" />
      <circle className="tyre" cx="10.9" cy="0.4" r="0.4" />
      <circle className="hub" cx="10.9" cy="0.4" r="0.192" />
      <path className="body" d="M11.9 2.6L14.7 4.74L14.95 4.88H16V4.65L15.6 2.5Z" />
      <path className="panel" d="M15 4.76L15.2 2.55M15.1 3.6L15.8 3.55" />
      <path className="body dark" d="M16.1 2.5L17.7 2.3V1.56L16.1 1.36Z" />
      <path className="panel" d="M16.9 2.4V1.46" />
      <path className="hull" d="M0 2.02Q1 2.36 2.4 2.52L3.4 2.62L6.7 2.98Q8.6 2.92 11.2 2.74L16.3 2.5V1.4L14 1.24L8.4 1.06L4.9 1.12Q2.2 1.34 0 2.02Z" />
      <path className="panel" d="M1.6 2.4V1.52M3.1 2.58V1.27M7.5 2.92V2.3M10 2.82V1.12M13.3 2.62V1.22M15 2.55V1.3" />
      <path className="glass" d="M3.1 2.58Q3.9 3.2 4.7 3.34Q5.8 3.38 6.7 2.98L6.2 2.74L3.4 2.52Z" />
      <path className="panel" d="M4 3.1L4.2 2.65" />
      <path className="body" d="M7.8 2.2L8.9 1.08L14 1.24L15 1.8L13 2.2Z" />
      <path className="intake" d="M7.8 2.2L8.9 1.08L9.2 1.09L8.12 2.2Z" />
      <path className="body" d="M4.7 2.34Q7 2.54 9.2 2.48L13.5 2.32L13.3 2.22L9.2 2.26Z" />
      <path className="body" d="M10.7 2.36H13.4V2.21H10.7Z" />
      <path className="body" d="M15 2L17.2 2.1H18.31L18.2 1.98L17 1.9Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M16.1 .12V1.05L17.7 .95V.2Z" />
        <path className="body" d="M9.1 1.4L10.45 4.1L10.2 4.15L11.35 6.6H13.2L13.7 1.4V0H9.1Z" />
        <path className="body" d="M10.7 6.6H13.4V6.81H10.7Z" />
        <path className="panel" d="M9.7 1.5L11.8 6.5M12.9 1.4L12.7 6.5M10.6 4.12H13.4" />
        <path className="body" d="M4.9 .5Q6 .86 7 1.4Q8 1.86 9.4 1.9L10.7 1.5V.4H4.9Z" />
        <path className="body" d="M14.9 1.25L17.2 3.6H18.31L18.2 3.25L17.2 1.05Z" />
        <path className="hull" d="M8.3 0V1.45L11.2 1.5L14.4 1.36L16.3 1.1V0Z" />
        <path className="panel" d="M10 0V1.46M13.3 0V1.4M10.7 .6H16.1" />
        <path className="body" d="M11.9 1L14.7 1.74L16 1.8L15.6 1.06L13.5 .9Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1.1 -.42 2.4 -.6Q4.3 -.76 6.4 -.72Q9.1 -.54 11.8 -.24L15.9 0L11.8 .24Q9.1 .54 6.4 .72Q4.3 .76 2.4 .6Q1.1 .42 0 0Z" />
      <path className="glass" d="M3.1 0Q3.5 .42 4.5 .49Q5.8 .44 6.7 0Q5.8 -.44 4.5 -.49Q3.5 -.42 3.1 0Z" />
      <path className="panel" d="M4.2 -.47V.47M1.6 -.5V.5" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1 1.3L1.65 .5" />
        <path className="tyre" d="M1.52 .05Q1.65 -.04 1.78 .05V.75Q1.65 .84 1.52 .75Z" />
        <path className="body" d="M.74 2.2L1.78 4.88H1.87L1.04 2.2Z" />
        <path className="body" d="M1.3 2.08L3.6 2V1.95L1.3 1.94Z" />
        <path className="body" d="M1.3 2.48L6.6 2.34V2.28L1.3 2.24Z" />
        <path className="body" d="M6.6 2.18H6.81V2.44H6.6Z" />
        <path className="body" d="M.4 2.42L1.74 2.44L1.52 1.08L.5 1.16Z" />
        <path className="intake" d="M.84 2.24L1.58 2.28L1.4 1.22L.78 1.26Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.06 .04Q.14 -.04 .22 .04V.56Q.14 .64 .06 .56Z" />
      </Mirror>
      <path className="hull" d="M0 1.08Q.56 1.12 .7 1.7Q.76 2.42 .54 2.74Q.32 2.98 0 2.98Q-.32 2.98 -.54 2.74Q-.76 2.42 -.7 1.7Q-.56 1.12 0 1.08Z" />
      <path className="glass" d="M-.49 2.68Q-.46 3.34 0 3.34Q.46 3.34 .49 2.68Q0 2.52 -.49 2.68Z" />
    </g>
  ),
}
