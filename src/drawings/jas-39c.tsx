import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const jas39C: Drawing = {
  side: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M3.55 1.3V.2M4.15 1.2L3.6 .55M8.75 1.1V.33M8.15 1.1L8.7 .6" />
        <circle className="tyre" cx="3.55" cy="0.19" r="0.19" />
        <circle className="hub" cx="3.55" cy="0.19" r=".091" />
        <circle className="tyre" cx="8.75" cy="0.33" r="0.33" />
        <circle className="hub" cx="8.75" cy="0.33" r=".158" />
        <path className="body" d="M9.2 2.42L10.1 2.6L11.75 3.8L11.6 3.86V3.98L12 4.02L12.35 4.5H12.98L13.02 3.9L13.2 2.3Z" />
        <path className="panel" d="M12.55 3.85L12.4 2.6M10.1 2.6L13.17 2.6M11.75 3.82L13.03 3.82M12 4.02L13.01 4.02" />
        <path className="body dark" d="M13.05 2.22L14.1 2.07V1.3L13.05 1.14Z" />
        <path className="panel" d="M13.55 2.15L13.55 1.22" />
        <path className="hull" d="M0 1.58Q.9 1.96 2.65 2.2L5.6 2.5Q7.5 2.52 9.5 2.44L12.4 2.36L13.2 2.24V1.12L12 .98Q9 .86 6 .92L5.1 1.02L3 1.16Q1.1 1.3 0 1.58Z" />
        <path className="glass" d="M2.65 2.2Q3.3 2.76 4 2.88Q4.7 2.92 5.6 2.5L4.8 2.3L2.95 2.15Z" />
        <path className="panel" d="M3.3 2.62L3.55 2.2M1.9 2.12L1.9 1.29M4.5 2.24L4.5 1.06M7.3 2.5L7.3 1.75M7.3 1.5L7.3 0.9M10.9 2.4L10.9 1.75M10.9 1.5L10.9 0.93M5.1 2.06L8.4 2.1M8.4 2.1L12.2 2.05M12 1.9L13.1 1.85M12 1.45L13.1 1.45" />
        <path className="intake" d="M4.8 2.06L5.1 2.06L5.22 1.02L5.02 1.04Z" />
        <path className="body" d="M5.05 2.1L6.3 2.28L7.05 2.24L6.8 2.1Z" />
        <path className="body" d="M7.4 1.62Q9 1.76 11 1.72L12.45 1.63L11 1.56Q9 1.53 7.4 1.62Z" />
        <path className="body" d="M9.75 1.62L10.1 1.67H12.6V1.57H10.1Z" />
        <path className="probe" d="M-.8 1.55L0 1.58" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M13.05 0V.54L14.1 .4V0Z" />
        <path className="body" d="M6.721 0L9.171 2.45L9.051 2.45L10.651 4.05H12.45V0Z" />
        <path className="body" d="M9.75 4.2L10.1 4.05H12.6V4.2Z" />
        <path className="panel" d="M8.171 1.05L9.391 2.45M9.271 2.45L10.871 4.05M11.6 0.85L11.75 4.05M11.67 2.5L12.45 2.5" />
        <path className="hull" d="M0 0Q.8 .33 1.9 .47Q3.2 .58 4.8 .6L4.95 1.05Q6.4 1.1 7.8 1.05Q9.6 .96 11.2 .88L13.2 .62V0" />
        <path className="intake" d="M4.8 .6V1.02L5 1.05V.6Z" />
        <path className="body" d="M5.05 .95L6.35 2.2H7.05L6.8 .85Q5.9 .75 5.05 .95Z" />
        <path className="panel" d="M1.9 0L1.9 0.47M7.3 0L7.3 1.07M10.9 0.1L10.9 0.89M7.3 0.55L12.6 0.5M12 0.82L13.1 0.55" />
      </Mirror>
      <path className="body" d="M9.2 0L10.1 .06L12.4 .1L13.2 .03V-.03L12.4 -.1L10.1 -.06Z" />
      <path className="glass" d="M2.65 0Q2.8 .36 3.6 .43Q4.7 .42 5.6 0Q4.7 -.42 3.6 -.43Q2.8 -.36 2.65 0Z" />
      <path className="panel" d="M3.4 -.42Q3.2 0 3.4 .42" />
      <path className="probe" d="M-.8 0H0" />
    </>
  ),
  front: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="body" d="M-.08 2.4L-.035 4.5H.035L.08 2.4Z" />
        <Mirror axis="x">
          <path className="gear" d="M.72 1.1L1.16 .4" />
          <path className="tyre" d="M1.1 .05Q1.2 -.05 1.3 .05V.61Q1.2 .71 1.1 .61Z" />
          <path className="body" d="M.9 1.74L4.05 1.64V1.59L.9 1.58Z" />
          <path className="body" d="M4.05 1.55H4.2V1.69H4.05Z" />
          <path className="body" d="M.8 2.14L2.2 2.32V2.28L.8 2.04Z" />
          <path className="body" d="M.4 2.2H1.02Q1.1 2.1 1.1 1.9V1.35Q1.08 1 .8 .95L.4 .92Z" />
          <path className="intake" d="M.58 2.06H.94Q1.02 2.04 1.02 1.94V1.3Q1.02 1.08 .84 1.05H.58Z" />
        </Mirror>
        <path className="gear" d="M0 1.1V.3" />
        <Mirror axis="x">
          <path className="tyre" d="M.04 .03Q.1 -.03 .16 .03V.35Q.1 .41 .04 .35Z" />
        </Mirror>
        <path className="hull" d="M0 .92Q.6 .92 .6 1.6Q.6 2.2 .4 2.38Q.2 2.5 0 2.5Q-.2 2.5 -.4 2.38Q-.6 2.2 -.6 1.6Q-.6 .92 0 .92Z" />
        <circle className="body" cy="1.6" r=".44" />
        <path className="glass" d="M-.4 2.26Q-.42 2.9 0 2.9Q.42 2.9 .4 2.26Q0 2.16 -.4 2.26Z" />
      </g>
    </>
  ),
}
