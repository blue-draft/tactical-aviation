/** Людина зростом 1,8 м; ноги в точці (x, y), одиниці в метрах. */
export function Person({ x, y }: { x: number; y: number }) {
  return (
    <g className="person" transform={`translate(${x} ${y})`}>
      <circle cy="-1.65" r=".15" />
      <path d="M0-1.47c.3 0 .32.15.32.35v.5h-.1V0h-.44v-.62h-.1v-.5c0-.2.02-.35.32-.35z" />
    </g>
  )
}
