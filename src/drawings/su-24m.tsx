import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const su24M: Drawing = {
  side: (
    <>
      <g transform="translate(-0.672884 0)">
        <g transform="scale(0.023203 0.020633) translate(0 -300)">
          <path className="gear" d="M206 220L211 284M210 270L252 211M562 218L524 277L509 215" />
          <circle className="tyre" cx="211" cy="284" r="16" />
          <circle className="hub" cx="211" cy="284" r="7.68" />
          <circle className="tyre" cx="524" cy="277" r="23" />
          <circle className="hub" cx="524" cy="277" r="11.04" />
          <path className="body" d="M650 127L738 112L903 6Q909 0 918 0H955L950 22L905 139Z" />
          <path className="panel" d="M895 22L950 22M915 22L872 124M738 112L760 128" />
          <path className="body" d="M762 189L911 208L798 245Z" />
          <path className="body dark" d="M935 142L985 151V203L935 214Z" />
          <path className="hull" d="M29 193L148 146L223 108Q238 101 287 109L411 123H850L947 135V218L661 231H225L137 222Z" />
          <path className="glass" d="M151 146L223 108L252 110L264 141Z" />
          <path className="panel" d="M190 126L199 144M138 153L137 222M302 114L299 229M480 169L480 223M772 137L772 223M918 141L918 218" />
          <path className="intake" d="M338 151H370L350 216H316Z" />
          <path className="body" d="M363 151L660 148L820 166L347 216Z" />
          <path className="body" d="M371 146Q528 134 742 152L601 159L391 156Z" />
          <path className="body" d="M787 168L957 161L1000 168L925 174Z" />
          <path className="probe" d="M-59.8 197L31 193" />
        </g>
      </g>
    </>
  ),
  top: (
    <>
      <g transform="translate(-0.672884 0)">
        <g transform="scale(0.023203 0.0294) translate(0 0)">
          <Mirror axis="y">
            <path className="body" d="M769 38L938 158L1000 151L941 23Z" />
            <path className="body" d="M474 69L598 295Q603 300 613 300H665L657 57Z" />
            <path className="body" d="M320 37L515 102L664 73L685 31Z" />
            <path className="panel" d="M515 109L612 285M638 94L642 298M640 210L662 210M828 67L965 153" />
            <path className="dash" d="M515 102L886 176.361H943L657 60" />
            <path className="body dark" d="M935 4V37L985 32V8Z" />
            <path className="hull" d="M29 0Q106 30 210 34H348L366 51L862 48L946 39V0" />
            <path className="intake" d="M320 35L353 52H366L339 35Z" />
            <path className="panel" d="M138 0L138 30M290 0L290 34M411 30L878 30M734 0L734 49M914 4L914 42" />
          </Mirror>
          <path className="body" d="M632 0L894 -6L958 0L894 6Z" />
          <path className="glass" d="M151 0Q166 -27 221 -28L266 -25V25L221 28Q166 27 151 0Z" />
          <path className="panel" d="M151 0L266 0M224 -27L224 27" />
          <path className="probe" d="M-59.8 0H29" />
        </g>
      </g>
    </>
  ),
  front: (
    <>
      <g transform="scale(0.0294 0.020633) translate(0 -300)">
        <path className="body" d="M-6 126L-2 0H2L6 126Z" />
        <Mirror axis="x">
          <path className="gear" d="M30 211L64 279L55 198" />
          <path className="tyre" d="M53 300V266Q57.500 255 62 266V300Z" />
          <path className="tyre" d="M66 300V266Q70.500 255 75 266V300Z" />
          <path className="body" d="M22 148L155 160L300 165L300 171L115 174L53 185L25 202Z" />
          <path className="hull" d="M0 127L58 143L55 210Q43 231 0 231" />
          <path className="intake" d="M32 151L55 154L53 199L32 207Z" />
        </Mirror>
        <path className="glass" d="M-29 149L-24 119Q0 96 24 119L29 149Z" />
        <path className="panel" d="M0 109L0 149" />
        <ellipse className="body" cy="182" rx="31" ry="37" />
        <path className="gear" d="M0 230V287" />
        <Mirror axis="x">
          <path className="tyre" d="M2 300V275Q8 264 14 275V300Z" />
        </Mirror>
      </g>
    </>
  ),
}
