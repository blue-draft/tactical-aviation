import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f2a: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.9 1.2V.3M9 1.3V.4M8.4 1.3L8.9 .8" />
      <circle className="tyre" cx="4.9" cy="0.26" r="0.26" />
      <circle className="hub" cx="4.9" cy="0.26" r="0.125" />
      <circle className="tyre" cx="9" cy="0.38" r="0.38" />
      <circle className="hub" cx="9" cy="0.38" r="0.182" />
      <path className="body" d="M9.8 2.7L11.2 2.94L13.2 4.97H14.6L14.9 4.7L14.4 2.6L13.6 2.3Z" />
      <path className="panel" d="M14.4 4.6L13.8 2.7" />
      <path className="body" d="M11.4 1.4L12 .92H12.9L13.3 1.46Z" />
      <path className="body dark" d="M14 2.4L15.3 2.24V1.56L14 1.4Z" />
      <path className="hull" d="M0 1.9Q1.2 2.16 2.4 2.36L3.2 2.46L6.4 2.94Q9 2.92 11 2.72L14 2.42V1.4L11.6 1.3L6 1.34L3 1.5Q1.2 1.7 0 1.9Z" />
      <path className="panel" d="M0 1.9L4.6 2M2.4 2.34V1.56M7.6 2.92V1.32M10.2 2.78V1.3M12.4 2.58V1.34" />
      <path className="glass" d="M3 2.44Q3.8 3.04 4.7 3.2Q5.8 3.22 6.7 2.93L6.1 2.7L3.2 2.36Z" />
      <path className="panel" d="M4.1 3.02L4.3 2.54M5.7 3.14V2.66" />
      <path className="body" d="M4.9 1.54L5.3 .92Q7.4 .86 9.2 1.1L10.4 1.32L6 1.54Z" />
      <path className="intake" d="M4.9 1.54L5.3 .92L5.6 .9L5.24 1.54Z" />
      <path className="body" d="M5.4 2.08Q8.8 2.3 11.3 2.12L11.4 2L8.6 1.98Z" />
      <path className="body" d="M12 1.88L14.8 1.92H15.52L15.2 1.8L13 1.76Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M4.2 .56L6.6 1.1L9 5.1V5.5625H10.7V5.1L11.6 .6H4.2Z" />
        <path className="panel" d="M7 1.5L9.2 5M10.8 1L10.1 5.2M10.3 3.1H11.1" />
        <path className="body" d="M11.9 .6L14.2 2.9H15.1L15.52 2.5L14.8 .5Z" />
        <path className="body" d="M11.4 .64L12 1.1H12.9L13.3 .7Z" />
      </Mirror>
      <path className="body dark" d="M14 -.56V.56L15.3 .46V-.46Z" />
      <path className="hull" d="M0 0L1.4 -.34L3 -.56L5 -.7L8 -.9L11.6 -.96L14 -.7V.7L11.6 .96L8 .9L5 .7L3 .56L1.4 .34Z" />
      <path className="glass" d="M3 0Q3.3 .4 4.3 .47Q5.8 .42 6.7 0Q5.8 -.42 4.3 -.47Q3.3 -.4 3 0Z" />
      <path className="panel" d="M2.4 -.48V.48M7.6 -.88V.88M10.2 -.94V.94M12.4 -.88V.88" />
      <path className="body" d="M9.8 0L11.6 -.08H14.5L14.9 0L14.5 .08H11.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.6 1.2L1.16 .5" />
        <path className="tyre" d="M1.04 .05Q1.18 -.04 1.32 .05V.71Q1.18 .8 1.04 .71Z" />
        <path className="body" d="M.6 1.46L1.02 .92H1.1L.8 1.5Z" />
        <path className="body" d="M.6 2.3L5.5625 2.1V2.02L.7 1.92Z" />
        <path className="body" d="M.7 1.88L2.9 1.84V1.78L.7 1.74Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.48Q0 .56 -.09 .48Z" />
      <path className="body" d="M-.07 2.7L-.03 4.97H.03L.07 2.7Z" />
      <path className="body" d="M-.7 1.56L-.56 1.04Q0 .8 .56 1.04L.7 1.56Z" />
      <path className="intake" d="M-.56 1.46L-.44 1.1Q0 .94 .44 1.1L.56 1.46Z" />
      <path className="hull" d="M0 1.42Q.66 1.44 .86 2Q.76 2.62 .42 2.82Q0 2.98 -.42 2.82Q-.76 2.62 -.86 2Q-.66 1.44 0 1.42Z" />
      <path className="glass" d="M-.46 2.56Q-.42 3.2 0 3.2Q.42 3.2 .46 2.56Q0 2.42 -.46 2.56Z" />
    </g>
  ),
}
