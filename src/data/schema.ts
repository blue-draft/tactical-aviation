import { z } from 'zod'

/** Усі розміри в метрах, маса в кілограмах, швидкість у км/год. */
const positive = z.number().positive()

const text = z.strictObject({ uk: z.string().min(1), en: z.string().min(1) })
const httpUrl = z.url({ protocol: /^https?$/ })
const year = z.number().int().min(1935).max(2100)

export const roles = ['fighter', 'multirole', 'attack', 'bomber'] as const
export type Role = (typeof roles)[number]

/** Поля, які можна позначити як приблизні; на сайті біля них стоїть «≈». */
export const approximable = [
  'firstFlight',
  'service',
  'length',
  'lengthWithProbe',
  'span',
  'spanSwept',
  'height',
  'wingArea',
  'emptyMass',
  'maxTakeoffMass',
  'maxSpeed',
] as const

const source = z.strictObject({
  title: z.string().min(1),
  url: httpUrl,
  /** Що саме взято з цього джерела. */
  note: text.optional(),
})

const drawing = z.discriminatedUnion('origin', [
  /** Власна схема: нічого не обведено. */
  z.strictObject({ origin: z.literal('own') }),
  /** Перемальовано за вільним кресленням; авторство показуємо поруч. */
  z.strictObject({
    origin: z.literal('adapted'),
    title: z.string().min(1),
    author: z.string().min(1),
    url: httpUrl,
    license: z.strictObject({ name: z.string().min(1), url: httpUrl }),
    /** Коли перевірили джерело й ліцензію. */
    reviewed: z.iso.date(),
    changes: text,
  }),
])

/** Зменшена копія вільного фото з public/photos. */
const photo = z.strictObject({
  file: z.string().regex(/^[a-z0-9-]+\.jpg$/),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: text,
  title: z.string().min(1),
  author: z.string().min(1),
  /** Сторінка оригіналу. */
  url: httpUrl,
  license: z.strictObject({ name: z.string().min(1), url: httpUrl }),
  reviewed: z.iso.date(),
})

export const aircraftSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    /** Саме та модифікація, яку намальовано. */
    name: text,
    /** Прізвиська, коди НАТО, інші написання: для пошуку. */
    aliases: z.array(z.string().min(1)),
    /** Код країни ISO 3166-1 alpha-2 на час створення; SU для СРСР. */
    countries: z.array(z.string().regex(/^[A-Z]{2}$/)).min(1),
    manufacturer: text,
    role: z.enum(roles),
    generation: z.enum(['1', '2', '3', '4', '4+', '5']).optional(),
    /** Перший політ типу, разом із прототипом. */
    firstFlight: year,
    /** `from`: рік прийняття в основного оператора; `to: null` означає, що тип досі десь служить. */
    service: z.strictObject({ from: year, to: year.nullable() }),
    /** «Служба» замість «захищає небо»: для літаків нацистської Німеччини та імперської Японії. */
    neutralService: z.literal(true).optional(),
    /** До трьох основних операторів типу зараз, коди країн; Україну показує поле `ukraine`. */
    operators: z.array(z.string().regex(/^[A-Z]{2}$/)).min(1).max(3),
    crew: z.number().int().min(1).max(4),
    engines: z.strictObject({
      count: z.number().int().min(1).max(4),
      name: z.string().min(1),
      type: z.enum(['piston', 'turbojet', 'turbofan']),
    }),
    /** Без носової штанги, якщо довідники розрізняють дві довжини. */
    length: positive,
    lengthWithProbe: positive.optional(),
    /** Для змінної геометрії: розкладене крило. */
    span: positive,
    /** Лише для змінної геометрії: складене крило. */
    spanSwept: positive.optional(),
    height: positive,
    wingArea: positive.optional(),
    emptyMass: positive.optional(),
    maxTakeoffMass: positive,
    /** Найбільша швидкість на будь-якій висоті. */
    maxSpeed: positive,
    description: text,
    /** Головні події за роками. Без перебігу нинішніх бойових дій. */
    history: z.array(z.strictObject({ year, text })).min(3),
    /** Головні модифікації; drawn позначає ту, яку намальовано. */
    variants: z.array(z.strictObject({ name: text, text, drawn: z.literal(true).optional() })).min(2),
    /** Тип зараз на озброєнні України. Лише рік, з якого служить, і відкрите джерело, без кількості й підрозділів. */
    ukraine: z.strictObject({ from: year, source: httpUrl }).optional(),
    /** Оголошені поставки, які ще не прибули. Щойно літаки на службі, запис переходить у `ukraine`. */
    ukraineOrders: z
      .array(
        z.strictObject({
          variant: z.string().min(1),
          count: z.number().int().positive(),
          /** aid: допомога; contract: підписаний контракт; intent: домовленість без контракту. */
          status: z.enum(['aid', 'contract', 'intent']),
          agreed: year,
          delivery: z.strictObject({ from: year, to: year }),
          note: text.optional(),
          source: httpUrl,
        }),
      )
      .min(1)
      .optional(),
    photos: z.array(photo).min(1),
    drawing,
    approximate: z.array(z.enum(approximable)),
    sources: z.array(source).min(1, 'Потрібне хоча б одне джерело'),
  })
  .superRefine((a, ctx) => {
    const fail = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message })

    if (a.service.from < a.firstFlight) fail('service', 'Служба почалася раніше за перший політ')
    if (a.service.to !== null && a.service.to < a.service.from) fail('service', 'Кінець служби раніше за початок')
    if (a.ukraine && a.service.to !== null) fail('ukraine', 'Літак на озброєнні, але службу позначено завершеною')
    if (a.history.some((event, i) => i > 0 && event.year <= a.history[i - 1]!.year))
      fail('history', 'Події мають іти за роками, по одній на рік')
    if (a.variants.filter((v) => v.drawn).length !== 1) fail('variants', 'Намальованою має бути рівно одна модифікація')
    if (a.ukraineOrders?.some((o) => o.delivery.from < o.agreed || o.delivery.to < o.delivery.from))
      fail('ukraineOrders', 'Роки домовленості й поставок не по порядку')
    if (a.operators.includes('UA')) fail('operators', 'Україну показує окреме поле')
    if (new Set(a.operators).size !== a.operators.length) fail('operators', 'Країну вказано двічі')
    if (a.ukraine && a.ukraine.from < a.service.from) fail('ukraine', 'Служба в Україні раніша за службу типу')
    if (a.lengthWithProbe !== undefined && a.lengthWithProbe <= a.length)
      fail('lengthWithProbe', 'Зі штангою літак має бути довшим')
    if (a.spanSwept !== undefined && a.spanSwept >= a.span) fail('spanSwept', 'Складене крило має бути вужчим')
    if (a.height >= a.length) fail('height', 'Висота більша за довжину')
    if (a.emptyMass !== undefined && a.emptyMass >= a.maxTakeoffMass)
      fail('emptyMass', 'Порожній літак важчий за злітну масу')
    if (new Set(a.approximate).size !== a.approximate.length) fail('approximate', 'Поле вказано двічі')
    for (const field of a.approximate)
      if (a[field] === undefined) fail('approximate', `Приблизним позначено порожнє поле ${field}`)
  })

export type Aircraft = z.infer<typeof aircraftSchema>
export type ApproximableField = (typeof approximable)[number]
