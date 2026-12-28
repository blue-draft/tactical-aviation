import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const su35S: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.5 1.7V.35M13.2 1.8V.5M12.2 1.8L13 .9" />
      <circle className="tyre" cx="5.5" cy="0.34" r="0.34" />
      <circle className="hub" cx="5.5" cy="0.34" r="0.163" />
      <circle className="tyre" cx="13.2" cy="0.5" r="0.5" />
      <circle className="hub" cx="13.2" cy="0.5" r="0.24" />
      <path className="body" d="M15.2 1.9L15.8 1.12H17.2L17.8 1.9Z" />
      <path className="body" d="M14 2.9L15.4 3.16L17.5 5.72Q17.7 5.9 18 5.9H19.2L19.3 5.7L18.6 2.5Z" />
      <path className="panel" d="M19 4.8L18.4 4.84L17.9 2.8M17.4 5.55L19.25 5.5" />
      <path className="body dark" d="M18 2.4L19.9 2.24V1.46L18 1.28Z" />
      <path className="panel" d="M18.9 2.32V1.38" />
      <path className="hull" d="M0 2.3Q1.4 2.66 2.8 2.86L4 3.04L6.8 3.56Q9 3.5 11.5 3.2L15 2.96L19 2.8L21.5 2.72L21.9 2.58L21.5 2.4L18 2.28L13 2L9 1.82L5.6 1.66L3 1.84Q1.2 2.06 0 2.3Z" />
      <path className="panel" d="M0 2.3L3.6 2.34M2.5 2.82V1.9M8.4 3.52V1.8M11 3.26V2.8M20 2.76V2.36" />
      <path className="glass" d="M3.9 3.02Q4.7 3.62 5.6 3.8Q6.7 3.82 7.5 3.54L7 3.24L4.2 2.9Z" />
      <path className="panel" d="M5 3.62L5.2 3.08" />
      <path className="body" d="M9 2.5L9.9 1.12L12.3 1.04L18 1.28V2.4L14 2.6L10.3 2.66Z" />
      <path className="intake" d="M9 2.5L9.9 1.12L10.22 1.11L9.36 2.52Z" />
      <path className="panel" d="M11.4 2.64V1.07M13.6 2.6V1.1M15.8 2.5V1.18" />
      <path className="body" d="M5.6 2.6Q9.6 2.9 12 2.84L16 2.74L16.2 2.6L12.8 2.54L8 2.52Z" />
      <path className="body" d="M14 2.82H16.9V2.64H14Z" />
      <path className="body" d="M16.3 2.16L19.2 2.24H20.4L20.2 2.08L18.2 2.02Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M18 .8V1.92L19.9 1.78V.92Z" />
        <path className="body" d="M9.8 1.8L14.1 7.46H16.2L15.9 1.7V0H9.8Z" />
        <path className="body" d="M14 7.46H16.9V7.65H14Z" />
        <path className="panel" d="M10.4 2.1L14.5 7.35M14.6 2L15.5 7.35M14.9 4.6H16" />
        <path className="body" d="M5.4 .6Q7.2 1 8.4 1.5Q9.2 1.9 10.2 2.3L11 1.6V.6Z" />
        <path className="body" d="M15.9 2.1L19.1 4.9H20.2L20.4 4.7L18.9 1.9Z" />
        <path className="hull" d="M7 .7L9 1.45L10 1.9L12.2 2.05L17.6 2.24L18.4 2.2V.7L13 .4H7Z" />
        <path className="intake" d="M9.1 .84V1.46L9.4 1.62V.84Z" />
        <path className="panel" d="M11.4 .8V1.98M13.6 .7V2.08M15.8 .7V2.16M10.4 1.36H18" />
        <path className="body" d="M14 2.14L15.4 2.26L17.8 2.38H19.2L18.6 2.2L15.4 2.08Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1.1 -.46 2.4 -.7Q4 -.88 6.2 -.86Q8.8 -.8 11.3 -.62L17.8 -.52L21.4 -.3L21.9 0L21.4 .3L17.8 .52L11.3 .62Q8.8 .8 6.2 .86Q4 .88 2.4 .7Q1.1 .46 0 0Z" />
      <path className="glass" d="M3.9 0Q4.2 .46 5.4 .54Q6.8 .48 7.5 0Q6.8 -.48 5.4 -.54Q4.2 -.46 3.9 0Z" />
      <path className="panel" d="M5 -.52V.52M2.5 -.71V.71M8.4 -.8V.8" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.7V.35" />
      <Mirror axis="x">
        <path className="gear" d="M2.1 1.8V.6" />
        <path className="tyre" d="M1.92 .05Q2.1 -.04 2.28 .05V.95Q2.1 1.04 1.92 .95Z" />
        <path className="body" d="M2.14 2.6L2.26 5.9H2.34L2.42 2.6Z" />
        <path className="body" d="M1.9 2.2L4.9 2.16V2.1L1.9 2.04Z" />
        <path className="body" d="M.8 2.96L2.4 2.8L7.46 2.76V2.69L2.4 2.58L.8 2.5Z" />
        <path className="body" d="M7.46 2.64H7.65V2.82H7.46Z" />
        <path className="body" d="M.9 2.62H2.08V1.2Q2.06 1.06 1.9 1.04H1.06Q.9 1.06 .9 1.2Z" />
        <path className="intake" d="M1.04 2.48H1.94V1.3Q1.92 1.18 1.82 1.18H1.14Q1.04 1.18 1.04 1.3Z" />
      </Mirror>
      <path className="tyre" d="M-.12 .04Q0 -.04 .12 .04V.64Q0 .72 -.12 .64Z" />
      <path className="hull" d="M0 1.66Q.6 1.7 .82 2.24Q.94 2.62 .76 2.98Q.5 3.54 0 3.56Q-.5 3.54 -.76 2.98Q-.94 2.62 -.82 2.24Q-.6 1.7 0 1.66Z" />
      <path className="glass" d="M-.54 3.16Q-.46 3.8 0 3.8Q.46 3.8 .54 3.16Q0 2.98 -.54 3.16Z" />
    </g>
  ),
}
