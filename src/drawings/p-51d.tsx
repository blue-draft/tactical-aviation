import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const p51d: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M3 1.8V.4" />
      <circle className="tyre" cx="3" cy="0.35" r="0.35" />
      <circle className="hub" cx="3" cy="0.35" r="0.168" />
      <path className="gear" d="M8.2 2L8.35 1.55" />
      <path className="tyre" d="M8.38 1.37Q8.434 1.37 8.472 1.408Q8.51 1.446 8.51 1.5Q8.51 1.554 8.472 1.592Q8.434 1.63 8.38 1.63Q8.326 1.63 8.288 1.592Q8.25 1.554 8.25 1.5Q8.25 1.446 8.288 1.408Q8.326 1.37 8.38 1.37Z" />
      <path className="body dark" d="M0.4 2.38L0.35 3.4L0.42 4.08H0.48L0.55 3.4L0.52 2.38Z" />
      <path className="body dark" d="M0.4 2.38L0.35 1.36L0.42 0.68H0.48L0.55 1.36L0.52 2.38Z" />
      <path className="body" d="M7.4 2.62L8.3 2.95L8.7 3.72Q8.75 3.8 8.9 3.8H9.3Q9.7 3.7 9.78 3L9.83 2.3L9.5 2.12Z" />
      <path className="panel" d="M9.25 3.8L9.15 2.2" />
      <path className="hull" d="M0 2.38Q.2 2.68 .6 2.78L2.6 2.94L4 2.98H5.4Q7.6 2.84 9.4 2.42V2.18L7.4 1.86L6.7 1.78L6.4 1.5Q5.6 1.4 4.9 1.5L4.4 1.68L3 1.76L1.2 1.86Q.3 1.98 0 2.38Z" />
      <path className="intake" d="M4.75 1.7L4.9 1.5H5.05L4.92 1.7Z" />
      <path className="panel" d="M.6 2.78V1.93M2.7 2.95V1.8M1 2.6H2.4M6.9 2.88V1.84M4.9 1.72L6.6 1.8" />
      <path className="glass" d="M3.7 2.96Q4 3.3 4.4 3.42Q5.2 3.44 6 2.93Z" />
      <path className="panel" d="M4.2 3.36V2.97" />
      <path className="body" d="M2.7 1.98Q3.6 2.14 5.3 1.96Q3.6 1.84 2.7 1.98Z" />
      <path className="body" d="M8.1 2.62L9.3 2.68L9.4 2.6L8.2 2.54Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.3 .4L2.9 1.1L3.45 5.4Q3.5 5.64 3.75 5.64H4.45Q4.7 5.6 4.7 5.3L5.3 .4Z" />
        <path className="panel" d="M4.55 1V5.4M4.55 3.2H4.96M3.3 1.2L3.8 5.4" />
        <path className="body" d="M8 .1L8.4 1.8Q8.45 2 8.65 2H9.1Q9.3 1.95 9.3 1.7L9.35 .06Z" />
        <path className="panel" d="M8.95 .1V1.95" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M.4 0L.36 .9L.42 1.7H.48L.54 .9L.52 0Z" />
      </Mirror>
      <path className="hull" d="M0 0Q.15 -.26 .6 -.34L2.6 -.44H5.4L7.6 -.24L9.5 -.04V.04L7.6 .24L5.4 .44H2.6L.6 .34Q.15 .26 0 0Z" />
      <path className="glass" d="M3.7 0Q3.9 .32 4.5 .36Q5.4 .32 6 0Q5.4 -.32 4.5 -.36Q3.9 -.32 3.7 0Z" />
      <path className="panel" d="M.6 -.34V.34M2.7 -.44V.44M6.9 -.31V.31M4.2 -.34V.34" />
      <path className="body" d="M7.4 0L8.4 -.05H9.6L9.83 0L9.6 .05H8.4Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <Mirror axis="x">
        <path className="gear" d="M1.6 1.9L1.82 .5" />
        <path className="tyre" d="M1.72 .05Q1.83 -.04 1.94 .05V.65Q1.83 .74 1.72 .65Z" />
        <path className="body" d="M.3 1.98L5.64 2.5V2.42L.3 1.78Z" />
        <path className="body" d="M.03 2.66H2V2.58H.03Z" />
      </Mirror>
      <path className="body" d="M-.05 2.7L-.03 3.8H.03L.05 2.7Z" />
      <path className="body" d="M-.32 1.8L-.26 1.5Q0 1.38 .26 1.5L.32 1.8Z" />
      <path className="intake" d="M-.24 1.72L-.2 1.54Q0 1.46 .2 1.54L.24 1.72Z" />
      <path className="hull" d="M0 1.78Q0.182 1.78 0.311 1.956Q0.44 2.132 0.44 2.38Q0.44 2.628 0.311 2.804Q0.182 2.98 0 2.98Q-0.182 2.98 -0.311 2.804Q-0.44 2.628 -0.44 2.38Q-0.44 2.132 -0.311 1.956Q-0.182 1.78 0 1.78Z" />
      <path className="glass" d="M-.33 2.86Q-.28 3.42 0 3.42Q.28 3.42 .33 2.86Q0 3.04 -.33 2.86Z" />
      <path className="body dark" d="M0.078 2.53L0.13 3.315L0.059 4.08L-0.058 4.08L-0.13 3.315L-0.078 2.53Z" />
      <path className="body dark" d="M0.15 2.302L0.935 2.25L1.7 2.321L1.7 2.438L0.935 2.51L0.15 2.458Z" />
      <path className="body dark" d="M-0.15 2.458L-0.935 2.51L-1.7 2.438L-1.7 2.321L-0.935 2.25L-0.15 2.302Z" />
      <path className="body dark" d="M-0.078 2.23L-0.13 1.445L-0.059 0.68L0.058 0.68L0.13 1.445L0.078 2.23Z" />
      <path className="hub" d="M0 2.12Q0.108 2.12 0.184 2.196Q0.26 2.272 0.26 2.38Q0.26 2.488 0.184 2.564Q0.108 2.64 0 2.64Q-0.108 2.64 -0.184 2.564Q-0.26 2.488 -0.26 2.38Q-0.26 2.272 -0.184 2.196Q-0.108 2.12 0 2.12Z" />
    </g>
  ),
}
