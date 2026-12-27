import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const jaguarS: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.5 1.6V.3M9.8 1.7V.4M9 1.5L9.7 .9" />
      <circle className="tyre" cx="4.5" cy="0.3" r="0.3" />
      <circle className="hub" cx="4.5" cy="0.3" r="0.144" />
      <circle className="tyre" cx="9.8" cy="0.38" r="0.38" />
      <circle className="hub" cx="9.8" cy="0.38" r="0.182" />
      <path className="body" d="M11.2 2.9L12 3.12L14.1 4.74Q14.3 4.89 14.6 4.89H15.95L15.9 4.6L15.5 2.7Z" />
      <path className="panel" d="M15.8 4.1L15.1 4.12L14.7 2.8M13.9 4.55L15.88 4.55" />
      <path className="body" d="M11.4 1.6L12 1.12H13.4L13.8 1.8Z" />
      <path className="body dark" d="M12.6 2L13.7 1.94V1.36L12.6 1.24Z" />
      <path className="hull" d="M1 1.92Q1.7 2.14 2.6 2.26L3.8 2.5L5.9 2.94Q8 3.06 11 2.96L15.6 2.76L15.9 2.56L15.4 2.36L13 1.98L12.6 1.24L10 1.16L5.6 1.32L3 1.5Q1.7 1.64 1 1.92Z" />
      <path className="panel" d="M2.4 2.22V1.54M3.5 2.42V1.46M8.4 3.02V2.7M10.6 2.96V1.18M12.4 2.88V1.22M14.2 2.82V2.2" />
      <path className="glass" d="M3.7 2.46Q4.3 2.98 4.9 3.1Q5.6 3.14 6.2 2.96L5.8 2.72L3.9 2.4Z" />
      <path className="panel" d="M4.4 2.9L4.6 2.54" />
      <path className="body" d="M6.4 2.64L6.6 1.42L8 1.24L12.6 1.24V2L10.4 2.6L8 2.74Z" />
      <path className="intake" d="M6.4 2.64L6.6 1.42L6.86 1.4L6.68 2.65Z" />
      <path className="panel" d="M8 2.72V1.24M9.4 2.66V1.2" />
      <path className="body" d="M7.6 2.86Q9.4 2.98 11.8 2.78L12 2.64L9.8 2.66Z" />
      <path className="body" d="M13.5 2.5L16.2 2.2H16.83L16.6 2.42L14.8 2.56Z" />
      <path className="probe" d="M0 1.92H1" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M12.6 .08V.72L13.7 .64V.12Z" />
        <path className="body" d="M7.4 .7L11 4.15L11.3 4.345H12.3L12.35 4.1L11.7 .6V0H7.4Z" />
        <path className="panel" d="M7.9 .85L11.15 4.2M11 .8L11.7 4.3M11.4 2.4H12M10 3.2L12.2 3.2" />
        <path className="body" d="M13.4 .25L15.7 2.27H16.6L16.83 2.1L15.7 .15Z" />
        <path className="hull" d="M6.4 .6V1.02L8 1.08L10.6 1L12.6 .78V0H6.4Z" />
        <path className="intake" d="M6.4 .66V1.02L6.68 1.03V.66Z" />
        <path className="panel" d="M8.4 .55V1.07M10.6 .4V1M12.4 .3V.8" />
      </Mirror>
      <path className="hull" d="M1 0Q1.7 -.28 2.6 -.4Q4 -.58 6 -.6Q9 -.56 12 -.4L15.5 -.16L15.9 0L15.5 .16L12 .4Q9 .56 6 .6Q4 .58 2.6 .4Q1.7 .28 1 0Z" />
      <path className="body" d="M11.2 0L12 .1L14.6 .07H15.95V-.07H14.6L12 -.1Z" />
      <path className="glass" d="M3.7 0Q4 .36 4.8 .43Q5.6 .38 6.2 0Q5.6 -.38 4.8 -.43Q4 -.36 3.7 0Z" />
      <path className="panel" d="M4.55 -.42Q4.35 0 4.55 .42M2.4 -.37V.37" />
      <path className="probe" d="M0 0H1" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.1 2.9L-.04 4.89H.04L.1 2.9Z" />
      <path className="gear" d="M0 1.4V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.7 1.4L1.16 .9V.4" />
        <path className="tyre" d="M.92 .04Q1.01 -.03 1.1 .04V.72Q1.01 .79 .92 .72Z" />
        <path className="tyre" d="M1.22 .04Q1.31 -.03 1.4 .04V.72Q1.31 .79 1.22 .72Z" />
        <path className="body" d="M.4 2.92L4.345 2.72V2.66L.4 2.7Z" />
        <path className="body" d="M.2 2.56L2.27 2.2V2.14L.2 2.38Z" />
        <path className="body" d="M.4 2.7H1L1.06 2.6L1 1.4Q.96 1.24 .8 1.22H.4Z" />
        <path className="intake" d="M.62 2.56H.9L.94 2.48L.89 1.5Q.87 1.38 .76 1.38H.62Z" />
      </Mirror>
      <path className="tyre" d="M-.11 .04Q0 -.04 .11 .04V.56Q0 .64 -.11 .56Z" />
      <path className="hull" d="M0 1.2Q.5 1.24 .58 1.8Q.62 2.4 .44 2.72Q.26 2.98 0 2.98Q-.26 2.98 -.44 2.72Q-.62 2.4 -.58 1.8Q-.5 1.24 0 1.2Z" />
      <circle className="body" cy="1.92" r=".38" />
      <path className="glass" d="M-.42 2.66Q-.42 3.12 0 3.12Q.42 3.12 .42 2.66Q0 2.5 -.42 2.66Z" />
    </g>
  ),
}
