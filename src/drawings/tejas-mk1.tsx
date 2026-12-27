import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const tejasMk1: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.2 1.4V.3M8.3 1.4V.4M7.7 1.4L8.2 .8" />
      <circle className="tyre" cx="4.2" cy="0.24" r="0.24" />
      <circle className="hub" cx="4.2" cy="0.24" r="0.115" />
      <circle className="tyre" cx="8.3" cy="0.36" r="0.36" />
      <circle className="hub" cx="8.3" cy="0.36" r="0.173" />
      <path className="body" d="M8 2.86L9 3.02L10.9 4.4H12.2L12.5 4.2L12.3 2.4L11.6 2.3Z" />
      <path className="panel" d="M12 4.1L11.4 2.6" />
      <path className="body dark" d="M12 2.42L13.2 2.24V1.62L12 1.48Z" />
      <path className="hull" d="M0 1.8Q1.2 2.12 2.4 2.34L3 2.44L5.8 2.96Q8 3 9.6 2.8L12 2.46V1.48L10 1.28L5 1.2L2.4 1.42Q1 1.6 0 1.8Z" />
      <path className="panel" d="M0 1.8L4.2 1.9M2.1 2.28V1.46M7.2 2.98V2.3M9.4 2.82V1.26" />
      <path className="glass" d="M2.8 2.42Q3.5 3.02 4.3 3.18Q5.4 3.2 6 2.95L5.4 2.7L3 2.32Z" />
      <path className="body" d="M4.7 2.3L4.9 1.36L7 1.2L8.4 1.4L9 2.26Z" />
      <path className="intake" d="M4.7 2.3L4.9 1.36L5.18 1.34L4.98 2.3Z" />
      <path className="body" d="M4.9 2.36Q8.4 2.54 11.9 2.34L12.1 2.22L8.4 2.22Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M4.7 .7L6.8 1.6L10.5 4L10.9 4.1H11.7L12.1 .5Z" />
        <path className="panel" d="M7.2 1.7L10.6 3.86M11.2 .7L10.9 4M11.1 2.3H11.9" />
        <path className="body" d="M4.7 .56L4.9 .98L6 1.08V.56Z" />
        <path className="intake" d="M4.7 .56L4.9 .98L5.18 1L5 .57Z" />
      </Mirror>
      <path className="body dark" d="M12 -.5V.5L13.2 .4V-.4Z" />
      <path className="hull" d="M0 0L1.4 -.34L3 -.58L5 -.68L8.6 -.78L12 -.54V.54L8.6 .78L5 .68L3 .58L1.4 .34Z" />
      <path className="glass" d="M2.8 0Q3.1 .36 4 .43Q5.3 .38 6 0Q5.3 -.38 4 -.43Q3.1 -.36 2.8 0Z" />
      <path className="panel" d="M2.1 -.45V.45M7.2 -.74V.74M9.4 -.72V.72" />
      <path className="body" d="M8 0L9.4 -.07H12.1L12.5 0L12.1 .07H9.4Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.7 1.3L1.1 .5" />
        <path className="tyre" d="M.98 .05Q1.1 -.04 1.22 .05V.67Q1.1 .76 .98 .67Z" />
        <path className="body" d="M.5 2.3H1L1.06 1.86L.86 1.34H.5Z" />
        <path className="intake" d="M.7 2.18H.92L.97 1.86L.82 1.46H.7Z" />
        <path className="body" d="M.6 2.46L4.1 2.26V2.2L.6 2.2Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.02 .04Q.09 -.04 .16 .04V.44Q.09 .52 .02 .44Z" />
      </Mirror>
      <path className="body" d="M-.06 2.8L-.03 4.4H.03L.06 2.8Z" />
      <path className="hull" d="M0 1.2Q.54 1.24 .74 1.9Q.7 2.6 .4 2.86Q0 3.02 -.4 2.86Q-.7 2.6 -.74 1.9Q-.54 1.24 0 1.2Z" />
      <path className="glass" d="M-.43 2.6Q-.4 3.18 0 3.18Q.4 3.18 .43 2.6Q0 2.46 -.43 2.6Z" />
    </g>
  ),
}
