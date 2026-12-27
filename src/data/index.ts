import { aircraftSchema, type Aircraft } from './schema'

const files = import.meta.glob('./aircraft/*.json', { eager: true, import: 'default' })

/** Усі записи, перевірені схемою, у хронологічному порядку. */
export const aircraft: Aircraft[] = Object.entries(files)
  .map(([path, raw]) => {
    const result = aircraftSchema.safeParse(raw)
    if (!result.success) throw new Error(`${path}: ${result.error.message}`)
    if (path !== `./aircraft/${result.data.id}.json`) throw new Error(`${path}: назва файлу не збігається з id`)
    return result.data
  })
  .sort((a, b) => a.firstFlight - b.firstFlight)
