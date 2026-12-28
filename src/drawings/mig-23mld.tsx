import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig23mld: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.4 1.4V.3M10.2 1.4V.45M9.4 1.5L10.1 .9" />
      <circle className="tyre" cx="4.4" cy="0.27" r="0.27" />
      <circle className="hub" cx="4.4" cy="0.27" r="0.13" />
      <circle className="tyre" cx="10.2" cy="0.42" r="0.42" />
      <circle className="hub" cx="10.2" cy="0.42" r="0.202" />
      <path className="body" d="M11 2.98L12.2 3.3L13.6 4.82H15.2L15.4 4.5L14.9 2.8L14.4 2.4Z" />
      <path className="panel" d="M15 4.5L14.2 2.9" />
      <path className="body" d="M12 1.24L12.8 .66H14.4L14.8 1.36Z" />
      <path className="body dark" d="M14.8 2.78L15.9 2.62V1.66L14.8 1.42Z" />
      <path className="hull" d="M0 1.92Q1.2 2.2 2.4 2.42L3.2 2.52L5.8 2.98Q9 3.06 12 2.94L15 2.76V1.42L12 1.18L5 1.16L2.6 1.44Q1.2 1.62 0 1.92Z" />
      <path className="panel" d="M0 1.92L4.6 2M2 2.36V1.52M7.4 3.02V1.16M9.8 3V1.17M12.8 2.9V1.24" />
      <path className="glass" d="M3.1 2.5Q3.8 2.98 4.5 3.1Q5.4 3.12 6 2.96L5.4 2.74L3.4 2.42Z" />
      <path className="panel" d="M4 2.96V2.52" />
      <path className="body" d="M4.8 2.56V1.34Q7 1.2 9.6 1.4V2.4L7 2.6Z" />
      <path className="intake" d="M4.8 2.56V1.34L5.1 1.32V2.57Z" />
      <path className="body" d="M5.8 2.6Q9 2.82 12.4 2.6L12.5 2.5L9 2.5Z" />
      <path className="body" d="M12.4 2.1L15.6 2.18H16.7L16.4 2.04L14.2 1.98Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="dash" d="M10.9 3.17L12.6 3.8895L13.6 3.8L13 1.1" />
        <path className="body" d="M7.6 1.5L9.7 6.9L9.9 6.9825H10.8L11 6.8L10.8 1.2Z" />
        <path className="panel" d="M8.4 2L10 6.7M10.2 1.6L10.6 6.8" />
        <path className="hull" d="M5.8 .9L8.2 2.05L9.6 1.9L10.8 1.4L11 .8Z" />
        <path className="body" d="M4.8 .6V1.12L6 1.2L10 1.1V.6Z" />
        <path className="intake" d="M4.8 .6V1.12L5.1 1.14V.6Z" />
        <path className="body" d="M12.4 .8L15.4 2.86H16.3L16.7 2.6L15.4 .7Z" />
        <path className="panel" d="M14.8 .8L16.1 2.8" />
      </Mirror>
      <path className="body dark" d="M14.8 -.7V.7L15.9 .56V-.56Z" />
      <path className="hull" d="M0 0L1.4 -.34L3 -.6L5 -.72L8 -.86L12 -.88L15 -.72V.72L12 .88L8 .86L5 .72L3 .6L1.4 .34Z" />
      <path className="glass" d="M3.1 0Q3.4 .38 4.4 .44Q5.6 .4 6 0Q5.6 -.4 4.4 -.44Q3.4 -.38 3.1 0Z" />
      <path className="panel" d="M2 -.44V.44M9.8 -.87V.87M12.8 -.84V.84" />
      <path className="body" d="M11 0L12.2 -.08H15L15.4 0L15 .08H12.2Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.3V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.8 1.3L1.4 .9L1.36 .5" />
        <path className="tyre" d="M1.22 .05Q1.36 -.04 1.5 .05V.79Q1.36 .88 1.22 .79Z" />
        <path className="body" d="M.7 2.56H1.14L1.2 1.9L1.1 1.3H.7Z" />
        <path className="intake" d="M.84 2.44H1.04L1.08 1.9L1 1.42H.84Z" />
        <path className="body" d="M.7 2.76L2 2.72L6.9825 2.46V2.4L2 2.56L.7 2.52Z" />
        <path className="body" d="M.7 2.14L2.86 2.1V2.03L.7 2Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.03 .04Q.12 -.04 .2 .04V.5Q.12 .58 .03 .5Z" />
      </Mirror>
      <path className="body" d="M-.07 2.9L-.04 4.82H.04L.07 2.9Z" />
      <path className="body" d="M-.04 1.3V.66H.04V1.3Z" />
      <path className="hull" d="M0 1.16Q.64 1.2 .82 2.1Q.7 2.86 .36 3H-.36Q-.7 2.86 -.82 2.1Q-.64 1.2 0 1.16Z" />
      <path className="glass" d="M-.44 2.7Q-.38 3.12 0 3.12Q.38 3.12 .44 2.7Q0 2.84 -.44 2.7Z" />
    </g>
  ),
}
