import type { Aircraft } from './schema'

/** Записи за шляхом до файлу. Схему перевіряє index.test.ts, щоб Zod не завантажувався на сторінці. */
export const files = import.meta.glob<Aircraft>('./aircraft/*.json', { eager: true, import: 'default' })

/** Усі записи в хронологічному порядку. */
export const aircraft: Aircraft[] = Object.values(files).sort((a, b) => a.firstFlight - b.firstFlight)
