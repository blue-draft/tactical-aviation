import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const tornadoIDS: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.9 1.4V.35M11 1.4V.45M10.2 1.4L10.95 .85" />
      <circle className="tyre" cx="4.9" cy="0.3" r="0.3" />
      <circle className="hub" cx="4.9" cy="0.3" r="0.144" />
      <circle className="tyre" cx="11" cy="0.42" r="0.42" />
      <circle className="hub" cx="11" cy="0.42" r="0.202" />
      <path className="body" d="M9.8 2.9L11.2 3.12L13.7 5.75Q13.9 5.95 14.2 5.95H15.7L15.6 5.6L14.6 2.6Z" />
      <path className="panel" d="M15.3 4.8L14.5 4.85M14.5 4.85L13.9 2.75M13.6 5.6L15.55 5.5" />
      <path className="body dark" d="M14 2.5L15.6 2.3V1.5L14 1.35Z" />
      <path className="panel" d="M14.9 2.42V1.4" />
      <path className="hull" d="M.8 1.78Q1.8 2.24 2.9 2.42L4 2.6L7.6 2.96Q10 2.98 12 2.86L14.4 2.5V1.36L11 1.18H5.6L3 1.28Q1.8 1.42 .8 1.78Z" />
      <path className="glass" d="M3.7 2.54Q4.6 3.22 5.4 3.32Q6.8 3.34 7.8 2.97L7.3 2.72L3.9 2.46Z" />
      <path className="panel" d="M4.55 3.14L4.75 2.62M6.1 3.32V2.72M2.6 2.36V1.32M3.5 2.48V1.26M8.8 2.96V2.7M10.4 2.6V1.18M12.6 2.6V1.26" />
      <path className="body" d="M6.3 2.72L7.1 1.3L9.6 1.22L12.6 1.3L12.4 2.5L9.6 2.74Z" />
      <path className="intake" d="M6.3 2.72L7.1 1.3L7.38 1.29L6.6 2.73Z" />
      <path className="body" d="M7.4 2.66Q9.5 2.78 11.6 2.66L11.9 2.54L9.8 2.5L7.6 2.54Z" />
      <path className="body" d="M12.2 1.98L15.3 2.1H16.72L16.6 1.98L15 1.88Z" />
      <path className="probe" d="M0 1.78H.8" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M14 .1V1.02L15.6 .9V.18Z" />
        <path className="body" d="M8.2 1.7L10.5 6.7Q10.65 6.955 10.9 6.955H11.6L11.75 6.8L11.6 1.6Z" />
        <path className="panel" d="M8.65 1.9L10.9 6.9M11.05 1.8L11.2 6.8M10.4 4.4H11.68" />
        <path className="dash" d="M8.4 2.05L13.3 4.2Q13.6 4.3 13.9 4.3H14.6L12 1.55" />
        <path className="body" d="M12.1 1.3L15.35 3.4H16.5L16.72 3.25L15.5 1.05Z" />
        <path className="hull" d="M6.3 .7V1.6L7 1.7L8.3 2.3L9.2 2.2L12.3 1.6L14.4 1.1V0H6.3Z" />
        <path className="intake" d="M6.3 .78V1.6L6.6 1.64V.78Z" />
        <path className="panel" d="M10.4 0V1.95M12.6 0V1.5M8.3 2.3L12 1.62M8 .6H14" />
      </Mirror>
      <path className="hull" d="M.8 0Q1.7 -.42 2.9 -.58Q4.4 -.74 6.4 -.74Q9 -.66 11 -.4L14.4 -.12V.12L11 .4Q9 .66 6.4 .74Q4.4 .74 2.9 .58Q1.7 .42 .8 0Z" />
      <path className="body" d="M9.8 0L11.2 .1L14 .14H15.7V-.14H14L11.2 -.1Z" />
      <path className="glass" d="M3.7 0Q4 .44 5 .52Q6.8 .5 7.8 0Q6.8 -.5 5 -.52Q4 -.44 3.7 0Z" />
      <path className="panel" d="M4.75 -.5Q4.5 0 4.75 .5M6.1 -.5V.5M2.6 -.54V.54" />
      <path className="probe" d="M0 0H.8" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.14 2.8L-.05 5.95H.05L.14 2.8Z" />
      <path className="gear" d="M0 1.3V.35" />
      <Mirror axis="x">
        <path className="gear" d="M1.2 1.4L1.55 .5" />
        <path className="tyre" d="M1.42 .05Q1.55 -.04 1.68 .05V.79Q1.55 .88 1.42 .79Z" />
        <path className="body" d="M1.4 2.02L3.4 1.95V1.9L1.4 1.86Z" />
        <path className="body" d="M1.6 2.76L6.955 2.62V2.55L1.6 2.5Z" />
        <path className="body" d="M.6 2.76H1.7Q1.86 2.7 1.84 2.5L1.7 1.45Q1.66 1.26 1.45 1.24H.6Z" />
        <path className="intake" d="M.84 2.64H1.62L1.68 2.5L1.56 1.5Q1.54 1.36 1.42 1.36H.84Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.06 .04Q.14 -.04 .22 .04V.56Q.14 .64 .06 .56Z" />
      </Mirror>
      <path className="hull" d="M0 1.18Q.6 1.22 .74 1.75Q.82 2.4 .56 2.74Q.3 2.96 0 2.96Q-.3 2.96 -.56 2.74Q-.82 2.4 -.74 1.75Q-.6 1.22 0 1.18Z" />
      <circle className="body" cy="1.8" r=".52" />
      <path className="glass" d="M-.52 2.66Q-.52 3.32 0 3.32Q.52 3.32 .52 2.66Q0 2.5 -.52 2.66Z" />
    </g>
  ),
}
