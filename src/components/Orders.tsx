import type { Aircraft } from '../data/schema'
import { useLang } from '../i18n'

/** Літаки, про які Україна домовилася, але які ще не прибули. */
export function Orders({ orders }: { orders: NonNullable<Aircraft['ukraineOrders']> }) {
  const { lang, t } = useLang()
  return (
    <>
      <h3>{t.ordersTitle}</h3>
      <dl className="facts variants">
        {orders.map(({ variant, count, status, agreed, delivery, note, source }) => (
          <div key={variant}>
            <dt>
              {variant}
              <small>{t.orderStatus[status]}</small>
            </dt>
            <dd>
              {t.order(count, agreed, delivery.from, delivery.to)} {note?.[lang]}{' '}
              <a href={source} target="_blank" rel="noreferrer">
                {t.source}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="muted small-note">{t.ordersNote}</p>
    </>
  )
}
