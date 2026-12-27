import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f111F: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.4 1.5V.35M12.8 1.6V.6M12 1.5L12.7 1" />
      <circle className="tyre" cx="5.4" cy="0.36" r="0.36" />
      <circle className="hub" cx="5.4" cy="0.36" r="0.173" />
      <circle className="tyre" cx="12.8" cy="0.58" r="0.58" />
      <circle className="hub" cx="12.8" cy="0.58" r="0.278" />
      <path className="body" d="M14 2.96L15.6 3.2L19.1 5.05Q19.4 5.22 19.7 5.22H20.75L20.7 4.9L20.3 2.7Z" />
      <path className="panel" d="M20.55 4.2L19.8 4.24L19.3 2.86M18.9 4.92L20.7 4.9" />
      <path className="body" d="M15.2 1.4L16.4 1H18.2L18.6 1.6Z" />
      <path className="body dark" d="M18.6 2.5L20.2 2.36V1.62L18.6 1.44Z" />
      <path className="panel" d="M19.4 2.44V1.52" />
      <path className="hull" d="M0 2Q1.2 2.3 2.6 2.48L4.6 2.68L8 3.06Q12 3.2 15 3.04L20.4 2.72L20.9 2.5L18.6 1.98V1.44L13 1.24L6 1.22L3 1.4Q1.2 1.62 0 2Z" />
      <path className="panel" d="M2.4 2.46V1.46M4.4 2.66V1.3M9 3.1V2.76M11.4 3.12V1.24M14 3.08V1.28M16.6 2.94V1.36" />
      <path className="glass" d="M4.5 2.66Q5.2 3.1 6 3.22Q7.2 3.26 8.2 3.07L7.8 2.8L4.7 2.56Z" />
      <path className="panel" d="M5.5 3.12L5.7 2.68M6.8 3.24V2.76" />
      <path className="body" d="M9.2 2.56Q9 1.9 9.3 1.3L12 1.18L18.6 1.42V2.4L14 2.72L10.4 2.7Z" />
      <path className="intake" d="M9.2 2.56Q9 1.9 9.3 1.3L9.6 1.28Q9.32 1.9 9.5 2.58Z" />
      <path className="panel" d="M11.4 2.7V1.2M14 2.7V1.26M16.6 2.56V1.34" />
      <path className="body" d="M7.6 2.7Q10.4 2.96 14.4 2.76L14.8 2.62L11.6 2.6L8 2.62Z" />
      <path className="body" d="M16.8 2.2L21 2.3H22.4L22.2 2.16L19.6 2.06Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M18.6 .2V1.36L20.2 1.22V.32Z" />
        <path className="body" d="M9.8 2L12.2 9.4Q12.35 9.6 12.7 9.6H13.7L13.8 9.4L13.5 1.6Z" />
        <path className="panel" d="M10.4 2.2L12.6 9.5M12.8 1.9L13.3 9.5M11.8 5.8H13.65" />
        <path className="dash" d="M10.2 2.3L17.6 4.65Q18.1 4.87 18.5 4.87H19.4L15.2 1.6" />
        <path className="body" d="M16 1.5L20.9 4.48H22.2L22.4 4.3L20.8 1.2Z" />
        <path className="hull" d="M7.4 .7L9.6 2.2L10.4 2.3L14.6 1.66L17 1.5L18.6 1.36V0H7.4Z" />
        <path className="panel" d="M11.4 .7V2.12M14 .5V1.72M16.6 .3V1.5M10.4 1.1H18.4" />
      </Mirror>
      <path className="hull" d="M0 0Q1.2 -.42 2.6 -.64Q4.4 -.86 7 -.88Q11 -.8 15 -.4L20.4 -.18L20.9 0L20.4 .18L15 .4Q11 .8 7 .88Q4.4 .86 2.6 .64Q1.2 .42 0 0Z" />
      <path className="body" d="M14 0L15.6 .12L19.7 .09H20.75V-.09H19.7L15.6 -.12Z" />
      <path className="glass" d="M4.5 0Q4.7 .56 5.7 .68Q7.2 .62 8.2 0Q7.2 -.62 5.7 -.68Q4.7 -.56 4.5 0Z" />
      <path className="panel" d="M5.55 -.67Q5.3 0 5.55 .67M4.7 0H8.1M2.4 -.6V.6" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.12 2.9L-.05 5.22H.05L.12 2.9Z" />
      <path className="gear" d="M0 1.3V.35" />
      <Mirror axis="x">
        <path className="gear" d="M.7 1.3L1.45 1V.7" />
        <path className="tyre" d="M1.38 .05Q1.6 -.05 1.82 .05V1.11Q1.6 1.21 1.38 1.11Z" />
        <path className="body" d="M.6 2.94L2.3 2.78L9.6 2.7V2.62L2.3 2.6L.6 2.6Z" />
        <path className="body" d="M1 2.24L4.48 2.16V2.1L1 2.06Z" />
        <path className="body" d="M.6 2.64H1.86Q1.86 1.3 .6 1.24Z" />
        <path className="intake" d="M.86 2.52H1.7Q1.66 1.5 .86 1.42Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.08 .04Q.18 -.04 .28 .04V.68Q.18 .76 .08 .68Z" />
      </Mirror>
      <path className="hull" d="M0 1.2Q.7 1.24 .86 1.86Q.92 2.5 .66 2.84Q.4 3.1 0 3.1Q-.4 3.1 -.66 2.84Q-.92 2.5 -.86 1.86Q-.7 1.24 0 1.2Z" />
      <circle className="body" cy="2" r=".6" />
      <path className="glass" d="M-.68 2.8Q-.6 3.24 0 3.24Q.6 3.24 .68 2.8Q0 2.62 -.68 2.8Z" />
    </g>
  ),
}
