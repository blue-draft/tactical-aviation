import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const typhoon: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.9 1.2V.3M9.6 1.3V.4M8.9 1.3L9.55 .75" />
      <circle className="tyre" cx="4.9" cy="0.28" r="0.28" />
      <circle className="hub" cx="4.9" cy="0.28" r="0.134" />
      <circle className="tyre" cx="9.6" cy="0.4" r="0.4" />
      <circle className="hub" cx="9.6" cy="0.4" r="0.192" />
      <path className="body" d="M10.4 2.8L10.7 3.05H11.3L14.3 5.1Q14.55 5.28 14.8 5.28H15.8L15.96 5.1L14.2 2.5Z" />
      <path className="panel" d="M15.35 4.4L14.7 4.45L13.5 2.65M14.1 4.95L15.85 4.93" />
      <path className="body dark" d="M13.8 2.42L15.2 2.24V1.5L13.8 1.36Z" />
      <path className="panel" d="M14.5 2.34V1.42" />
      <path className="hull" d="M0 1.98Q1 2.34 2.2 2.52L2.9 2.64L5.9 3Q8 3.06 10.4 2.86L14.2 2.48V1.38L11 1.22L6 1.3L4.2 1.55Q1.8 1.6 0 1.98Z" />
      <path className="glass" d="M2.65 2.58Q3.3 3.16 4 3.36Q5 3.44 6 3L5.5 2.78L2.9 2.52Z" />
      <path className="panel" d="M3.4 3.14L3.65 2.68M1.5 2.42V1.66M2.5 2.56V1.58M7.6 3.02V1.9M10 2.88V1.9M12.2 2.66V1.9" />
      <path className="body" d="M4.3 1.72L4.5 .98Q6.5 .9 9 1L12.6 1.24L11 1.6L6 1.78Z" />
      <path className="intake" d="M4.3 1.72L4.5 .98L4.78 .97L4.6 1.72Z" />
      <path className="body" d="M2.3 2.1L4 2.02L3.9 1.94L2.6 1.98Z" />
      <path className="body" d="M6.8 1.72Q9.6 1.88 13.6 1.7L13.5 1.6L9.6 1.58Z" />
      <path className="body" d="M11.3 1.78H13.75V1.62H11.3Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M13.8 .06V1.02L15.2 .9V.16Z" />
        <path className="body" d="M6.6 .95L12.25 5.3H13.45L13.65 0H6.6Z" />
        <path className="body" d="M11.3 5.3H13.75V5.475H11.3Z" />
        <path className="panel" d="M7 1.05L12.55 5.3M12.75 1.1L12.6 5.3M12.7 3.2H13.5" />
        <path className="body" d="M2.35 .5L3.6 2.05H4.1L4 .6Z" />
        <path className="hull" d="M4.3 0V1L6 1.12Q10 1.24 12.6 1.12L14.2 1.02V0Z" />
        <path className="intake" d="M4.3 .68V1L4.6 1.02V.7Z" />
        <path className="panel" d="M7.6 0V1.14M10 0V1.16M12.2 0V1.14M8 .6H13.8" />
      </Mirror>
      <path className="hull" d="M0 0Q.9 -.38 2.2 -.54Q3.6 -.66 5.2 -.64Q7.6 -.52 10.4 -.28L13.6 -.1V.1L10.4 .28Q7.6 .52 5.2 .64Q3.6 .66 2.2 .54Q.9 .38 0 0Z" />
      <path className="body" d="M10.4 0L10.7 .2H11.2L12 .08L14.8 .1H15.8L15.96 0L15.8 -.1H14.8L12 -.08L11.2 -.2H10.7Z" />
      <path className="glass" d="M2.65 0Q3 .42 3.9 .5Q5.1 .46 6 0Q5.1 -.46 3.9 -.5Q3 -.42 2.65 0Z" />
      <path className="panel" d="M3.65 -.48Q3.4 0 3.65 .48M1.5 -.45V.45" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.1 2.9L-.04 5.28H.04L.1 2.9Z" />
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.2 1.3L1.75 .5" />
        <path className="tyre" d="M1.62 .05Q1.75 -.04 1.88 .05V.75Q1.75 .84 1.62 .75Z" />
        <path className="body" d="M.9 1.78L5.3 1.7V1.64L.9 1.52Z" />
        <path className="body" d="M5.3 1.58H5.475V1.8H5.3Z" />
        <path className="body" d="M.5 2.16L2.05 1.86V1.8L.5 2.04Z" />
      </Mirror>
      <path className="body" d="M0 1.72Q.8 1.7 1.12 1.86Q1.24 1.5 1 1.16Q.7 .92 0 .92Q-.7 .92 -1 1.16Q-1.24 1.5 -1.12 1.86Q-.8 1.7 0 1.72Z" />
      <path className="intake" d="M0 1.58Q.7 1.56 1 1.66Q1.06 1.44 .9 1.24Q.6 1.04 0 1.04Q-.6 1.04 -.9 1.24Q-1.06 1.44 -1 1.66Q-.7 1.56 0 1.58Z" />
      <path className="tyre" d="M-.12 .04Q0 -.04 .12 .04V.52Q0 .6 -.12 .52Z" />
      <path className="hull" d="M0 1.6Q.6 1.62 .68 2.1Q.7 2.6 .5 2.82Q.3 3 0 3Q-.3 3 -.5 2.82Q-.7 2.6 -.68 2.1Q-.6 1.62 0 1.6Z" />
      <circle className="body" cy="2.02" r=".4" />
      <path className="glass" d="M-.48 2.72Q-.48 3.4 0 3.4Q.48 3.4 .48 2.72Q0 2.56 -.48 2.72Z" />
    </g>
  ),
}
