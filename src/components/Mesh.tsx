/** Сітка з клітинкою 1 м. */
export function Mesh(props: { x0: number; x1: number; y0: number; y1: number }) {
  const { x0, x1, y0, y1 } = props
  let d = ''
  for (let x = x0; x <= x1; x++) d += `M${x} ${y0}V${y1}`
  for (let y = y0; y <= y1; y++) d += `M${x0} ${y}H${x1}`
  return <path className="mesh" d={d} />
}
