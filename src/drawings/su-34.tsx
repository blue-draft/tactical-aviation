import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const su34: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M6.6 1.7V.35M13.6 1.7L13.9 .6M14.8 1.7L14.5 .6M13.4 .48H14.9" />
      <circle className="tyre" cx="6.6" cy="0.36" r="0.36" />
      <circle className="hub" cx="6.6" cy="0.36" r="0.173" />
      <circle className="tyre" cx="13.4" cy="0.48" r="0.48" />
      <circle className="hub" cx="13.4" cy="0.48" r="0.23" />
      <circle className="tyre" cx="14.6" cy="0.48" r="0.48" />
      <circle className="hub" cx="14.6" cy="0.48" r="0.23" />
      <path className="body" d="M15.4 3.1L16.6 3.3L19 5.92Q19.2 6.09 19.5 6.09H20.7L20.8 5.9L20 2.7Z" />
      <path className="panel" d="M20.6 5L19.9 5.04L19.3 2.9M18.8 5.68L20.75 5.66" />
      <path className="body dark" d="M19.4 2.44L21.2 2.3V1.5L19.4 1.3Z" />
      <path className="panel" d="M20.3 2.36V1.42" />
      <path className="hull" d="M0 2.36Q1.4 2.64 2.8 2.86L4.4 3.2L7.2 3.86Q9.6 3.84 12 3.42L16 3.06L20 2.84L23 2.74L23.34 2.6L23 2.44L19.4 2.3L14 2L9.6 1.78L6 1.68L3 1.9Q1.2 2.12 0 2.36Z" />
      <path className="panel" d="M2.7 2.84V1.94M4.2 3.14V1.8M8.6 3.8V1.74M11.6 3.48V2.7M21.4 2.78V2.4" />
      <path className="glass" d="M4.3 3.16Q5 3.66 5.8 3.86Q6.7 3.96 7.5 3.86L7.2 3.44L4.6 3.02Z" />
      <path className="panel" d="M5.4 3.76L5.6 3.2M6.5 3.92V3.32" />
      <path className="body" d="M9.7 2.6L10.6 1.14L13 1.06L19.4 1.3V2.44L15 2.66L11 2.72Z" />
      <path className="intake" d="M9.7 2.6L10.6 1.14L10.92 1.13L10.06 2.61Z" />
      <path className="panel" d="M12.2 2.7V1.08M14.6 2.66V1.12M17 2.56V1.2" />
      <path className="body" d="M7.2 2.82L9.2 2.9L9.1 2.76L7.8 2.72Z" />
      <path className="body" d="M10.4 2.8Q13.4 2.98 17.2 2.8L17.4 2.66L14 2.62Z" />
      <path className="body" d="M15.2 2.86H18.1V2.7H15.2Z" />
      <path className="body" d="M17.6 2.2L20.8 2.28H22L21.8 2.12L19.6 2.06Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M19.4 .84V1.96L21.2 1.82V.96Z" />
        <path className="body" d="M10.6 1.9L15.4 7.2H17.6L17.2 1.7V0H10.6Z" />
        <path className="body" d="M15.2 7.2H18.1V7.35H15.2Z" />
        <path className="panel" d="M11.2 2.1L15.8 7.1M15.7 2L16.8 7.1M16.2 4.6H17.4" />
        <path className="body" d="M6.9 .9L8.6 3.2H9.4L9.2 1Z" />
        <path className="body" d="M17.2 2.2L20.7 4.95H21.8L22 4.75L20.5 2Z" />
        <path className="hull" d="M7.4 .9L9.6 1.4L10.6 1.95L13 2.1L19 2.3L20 2.3V.7L14 .4H7.4Z" />
        <path className="intake" d="M9.8 .86V1.5L10.1 1.66V.86Z" />
        <path className="panel" d="M12.2 .9V2.05M14.6 .7V2.15M17 .7V2.22M11 1.4H19.3" />
        <path className="body" d="M15.4 2.2L16.6 2.32L19.5 2.44H20.7L20 2.26L16.6 2.16Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1.2 -.5 2.6 -.8Q4.4 -1.08 6.8 -1.06Q9.4 -.98 12 -.7L19 -.56L22.8 -.34L23.34 0L22.8 .34L19 .56L12 .7Q9.4 .98 6.8 1.06Q4.4 1.08 2.6 .8Q1.2 .5 0 0Z" />
      <path className="glass" d="M4.3 0Q4.4 .66 5.2 .78Q6.6 .74 7.5 .3V-.3Q6.6 -.74 5.2 -.78Q4.4 -.66 4.3 0Z" />
      <path className="panel" d="M5.4 -.78V.78M4.35 0H7.5M2.7 -.81V.81M8.6 -1V1" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.7V.35" />
      <Mirror axis="x">
        <path className="gear" d="M1.75 1.5V.6" />
        <path className="tyre" d="M1.56 .05Q1.75 -.04 1.94 .05V.91Q1.75 1 1.56 .91Z" />
        <path className="body" d="M2.24 2.8L2.36 6.09H2.44L2.52 2.8Z" />
        <path className="body" d="M1.9 2.24L4.95 2.16V2.1L1.9 2.06Z" />
        <path className="body" d="M1 2.86L3.2 2.92V2.86L1 2.7Z" />
        <path className="body" d="M1 3L2.4 2.88L7.2 2.8V2.72L2.4 2.64L1 2.6Z" />
        <path className="body" d="M7.2 2.68H7.35V2.86H7.2Z" />
        <path className="body" d="M.9 2.68H2.1V1.24Q2.08 1.08 1.9 1.06H1.06Q.9 1.08 .9 1.24Z" />
        <path className="intake" d="M1.04 2.54H1.96V1.32Q1.94 1.2 1.84 1.2H1.14Q1.04 1.2 1.04 1.32Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.08 .04Q.19 -.04 .3 .04V.68Q.19 .76 .08 .68Z" />
      </Mirror>
      <path className="hull" d="M0 1.68Q.7 1.72 1 2.3Q1.16 2.7 .92 3.1Q.6 3.84 0 3.86Q-.6 3.84 -.92 3.1Q-1.16 2.7 -1 2.3Q-.7 1.72 0 1.68Z" />
      <path className="glass" d="M-.76 3.16Q-.6 3.9 0 3.92Q.6 3.9 .76 3.16Q0 2.98 -.76 3.16Z" />
      <path className="panel" d="M0 3.92V3.08M-1 2.36Q-.5 2.06 0 2.06Q.5 2.06 1 2.36Q.5 2.72 0 2.72Q-.5 2.72 -1 2.36Z" />
    </g>
  ),
}
