import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f105d: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M6.4 1.6V.35M11.8 1.9V.45M11 1.8L11.7 .9" />
      <circle className="tyre" cx="6.4" cy="0.34" r="0.34" />
      <circle className="hub" cx="6.4" cy="0.34" r="0.163" />
      <circle className="tyre" cx="11.8" cy="0.44" r="0.44" />
      <circle className="hub" cx="11.8" cy="0.44" r="0.211" />
      <path className="body" d="M13.2 3.3L14.4 3.6L16.8 5.99H18.5L18.6 5.7L18 3L17.4 2.6Z" />
      <path className="panel" d="M18.1 5.5L17.2 3" />
      <path className="body" d="M14.6 1.6L15.6 1.02H17.2L17.6 1.7Z" />
      <path className="body dark" d="M17.6 3.02L19.2 2.8V1.9L17.6 1.68Z" />
      <path className="hull" d="M0 2.02Q1.6 2.4 3.2 2.72L4.4 2.92L7.4 3.5Q10 3.5 13 3.3L17.8 3V1.68L13.4 1.46L7 1.42Q3 1.5 1.4 1.74Z" />
      <path className="panel" d="M0 2.02L6 2.2M2.8 2.64V1.58M8.6 3.5V1.42M12.6 3.33V1.44M15.4 3.15V1.56M18.4 2.9V1.8" />
      <path className="glass" d="M4.4 2.92Q5.2 3.54 6 3.68Q7 3.7 7.8 3.48L7 3.24L4.7 2.84Z" />
      <path className="panel" d="M5.3 3.54V3M6.6 3.7V3.2" />
      <path className="body" d="M7.6 2.36L8.6 2.7Q11 2.68 13 2.44L13.2 2.3L9 2.16Z" />
      <path className="intake" d="M8.6 2.7L7.6 2.36L8.9 2.2L8.8 2.7Z" />
      <path className="body" d="M15.2 2.1L18.6 2.16H19.63L19.2 2.02L17 1.96Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M8.7 .6L9 1.96L12.3 5.1L12.7 5.325H13.9L14 5L13 1.4V.6Z" />
        <path className="panel" d="M9.6 2.1L12.5 4.9M12.3 1.3L13.3 5.1M12.8 3.2H13.4" />
        <path className="body" d="M7.7 1.7L8.7 .7H9.6L9 1.96Z" />
        <path className="intake" d="M7.7 1.7L8.7 .8L8.95 .82L7.95 1.76Z" />
        <path className="body" d="M15.2 .7L17.9 2.65H19.2L19.63 2.4L18.2 .6Z" />
        <path className="panel" d="M17.6 .8L18.9 2.6" />
      </Mirror>
      <path className="body dark" d="M17.6 -.68V.68L19.2 .52V-.52Z" />
      <path className="hull" d="M0 0L2 -.42L4.4 -.72L7 -.9H9L12 -.74L15 -.86L17.8 -.7V.7L15 .86L12 .74L9 .9H7L4.4 .72L2 .42Z" />
      <path className="glass" d="M4.4 0Q4.8 .4 5.9 .46Q7.2 .42 7.8 0Q7.2 -.42 5.9 -.46Q4.8 -.4 4.4 0Z" />
      <path className="panel" d="M2.8 -.52V.52M8.6 -.9V.9M12.6 -.76V.76M15.4 -.84V.84" />
      <path className="body" d="M13.2 0L14.6 -.08H18L18.6 0L18 .08H14.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.5V.35" />
      <Mirror axis="x">
        <path className="gear" d="M2.3 2.2L2.6 .5" />
        <path className="tyre" d="M2.46 .05Q2.6 -.04 2.74 .05V.83Q2.6 .92 2.46 .83Z" />
        <path className="body" d="M.7 2.6L5.325 2.36V2.28L.7 2.2Z" />
        <path className="intake" d="M.86 2.62L1.7 2.52V2.3L.86 2.22Z" />
        <path className="body" d="M.6 2.14L2.65 2.12V2.05L.6 2Z" />
      </Mirror>
      <path className="tyre" d="M-.1 .04Q0 -.04 .1 .04V.64Q0 .72 -.1 .64Z" />
      <path className="body" d="M-.07 3.4L-.04 5.99H.04L.07 3.4Z" />
      <path className="body" d="M-.04 1.5V1.02H.04V1.5Z" />
      <path className="hull" d="M0 1.42Q.66 1.44 .86 2.3Q.76 3.3 .4 3.48H-.4Q-.76 3.3 -.86 2.3Q-.66 1.44 0 1.42Z" />
      <path className="glass" d="M-.46 3.2Q-.4 3.7 0 3.7Q.4 3.7 .46 3.2Q0 3.36 -.46 3.2Z" />
    </g>
  ),
}
