import type { ReactNode } from 'react'

export const views = ['side', 'top', 'front'] as const
export type View = (typeof views)[number]

/**
 * Три види в метрах. x: від носа (штанга може виходити за 0), на виді спереду від осі літака.
 * y: на видах збоку і спереду земля дорівнює 0, вгору від'ємні; на виді зверху 0 це вісь літака.
 */
export type Drawing = Record<View, ReactNode>

/** Половина креслення та її дзеркальна копія; `axis` вказує, яка координата змінює знак. */
export function Mirror({ axis, children }: { axis: 'x' | 'y'; children: ReactNode }) {
  return (
    <>
      {children}
      <g transform={axis === 'y' ? 'scale(1 -1)' : 'scale(-1 1)'}>{children}</g>
    </>
  )
}
