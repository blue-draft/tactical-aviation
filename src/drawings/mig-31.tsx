import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig31: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M6.9 1.5V.4M13.7 1.5L13.9 .6M14.8 1.5L14.5 .6M13.5 .48H14.9" />
      <circle className="tyre" cx="6.9" cy="0.36" r="0.36" />
      <circle className="hub" cx="6.9" cy="0.36" r="0.173" />
      <circle className="tyre" cx="13.5" cy="0.48" r="0.48" />
      <circle className="hub" cx="13.5" cy="0.48" r="0.23" />
      <circle className="tyre" cx="14.6" cy="0.48" r="0.48" />
      <circle className="hub" cx="14.6" cy="0.48" r="0.23" />
      <path className="body" d="M14.9 3.02L16 3.2L18.9 5.95Q19.1 6.15 19.4 6.15H20.4V5.85L19.9 2.85Z" />
      <path className="panel" d="M20.25 5L19.5 5.05L19.2 2.95M18.7 5.75L20.4 5.7" />
      <path className="body dark" d="M19.4 2.92L21.4 2.75V1.6L19.4 1.42Z" />
      <path className="panel" d="M20.4 2.84V1.5" />
      <path className="hull" d="M.9 2.15Q2.2 2.56 3.6 2.72L4.8 2.86L8.2 3.14Q11 3.2 14 3.1L19.8 2.92V1.45L14 1.3L7 1.34L4 1.52Q2.2 1.7 .9 2.15Z" />
      <path className="glass" d="M4.65 2.84Q5.2 3.26 5.8 3.42Q7 3.5 8.5 3.15L7.9 2.98L4.9 2.76Z" />
      <path className="panel" d="M5.5 3.32L5.75 2.92M6.8 3.42V2.95M3.4 2.7V1.58M4.4 2.8V1.46" />
      <path className="body" d="M7 3L8.1 1.38L12 1.26L19.4 1.42V2.7L14 2.96L9 3.04Z" />
      <path className="intake" d="M7 3L8.1 1.38L8.4 1.37L7.34 3Z" />
      <path className="panel" d="M9.8 3V1.32M12.4 2.8V1.27M15.2 2.7V1.3M17.6 2.76V1.36" />
      <path className="body" d="M9.4 2.94Q13.4 3.02 16.9 2.86L17.5 2.6L15.4 2.58L11.4 2.76Z" />
      <path className="body" d="M16.6 1.4L18.6 1.42L19.2 .95H18.2Z" />
      <path className="body" d="M17.3 2.1L21.2 2.14H22.69L22.55 2.02L20.4 1.94Z" />
      <path className="probe" d="M0 2.15H.9" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M19.4 .1V1.32L21.4 1.2V.2Z" />
        <path className="body" d="M9.2 1.7L10.9 1.95L15.3 6.6L15.6 6.73H17.4L17.5 6.5L16.9 1.8V0H9.2Z" />
        <path className="panel" d="M12.7 3.4L17.05 3.4M15.5 1.9L16.55 6.6M14.1 5L17.25 5" />
        <path className="body" d="M17.2 1.7L21.2 4.4H22.5L22.69 4.2L20.4 1.6Z" />
        <path className="hull" d="M7 .95V1.85L9 1.95L16 1.9L19.8 1.7V0H7Z" />
        <path className="intake" d="M7 1V1.85L7.34 1.87V1Z" />
        <path className="panel" d="M9.8 .7V1.93M12.4 0V1.92M15.2 0V1.9M17.6 0V1.8M9.8 1.2H19.4" />
        <path className="body" d="M14.9 1.5L18.9 1.86H20.4L19.9 1.52L16 1.42Z" />
      </Mirror>
      <path className="hull" d="M.9 0Q2 -.5 3.6 -.7Q5.2 -.9 7.4 -.92Q10.4 -.86 13 -.5L19.8 -.1V.1L13 .5Q10.4 .86 7.4 .92Q5.2 .9 3.6 .7Q2 .5 .9 0Z" />
      <path className="glass" d="M4.65 0Q5 .44 5.9 .52Q7.2 .48 8.3 0Q7.2 -.48 5.9 -.52Q5 -.44 4.65 0Z" />
      <path className="panel" d="M5.8 -.52Q5.5 0 5.8 .52M6.8 -.5V.5M3.4 -.66V.66" />
      <path className="probe" d="M0 0H.9" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.4V.4" />
      <Mirror axis="x">
        <path className="gear" d="M1.4 1.4L1.82 .6" />
        <path className="tyre" d="M1.66 .05Q1.82 -.04 1.98 .05V.91Q1.82 1 1.66 .91Z" />
        <path className="body" d="M1.46 2.95L1.86 6.15H1.93L1.7 2.95Z" />
        <path className="body" d="M1.9 2.12L4.4 2.04V1.98L1.9 1.9Z" />
        <path className="body" d="M1.5 1.42L1.75 .98H1.8L1.7 1.5Z" />
        <path className="body" d="M1.85 3.02L6.73 2.6V2.53L1.85 2.76Z" />
        <path className="body" d="M.8 3.04H1.85L1.95 2.9V1.5Q1.92 1.34 1.75 1.32H.8Z" />
        <path className="intake" d="M1 2.92H1.8V1.56Q1.78 1.44 1.66 1.44H1Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.08 .04Q.18 -.04 .28 .04V.68Q.18 .76 .08 .68Z" />
      </Mirror>
      <path className="hull" d="M0 1.3Q.72 1.34 .9 1.95Q.98 2.6 .66 2.94Q.36 3.16 0 3.16Q-.36 3.16 -.66 2.94Q-.98 2.6 -.9 1.95Q-.72 1.34 0 1.3Z" />
      <circle className="body" cy="2.15" r=".66" />
      <path className="glass" d="M-.52 2.94Q-.5 3.42 0 3.42Q.5 3.42 .52 2.94Q0 2.78 -.52 2.94Z" />
    </g>
  ),
}
