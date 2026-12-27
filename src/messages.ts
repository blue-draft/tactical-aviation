import type { Role } from './data/schema'

export const langs = ['uk', 'en'] as const
export type Lang = (typeof langs)[number]

/** Усі тексти інтерфейсу однією мовою; тип не дає забути переклад. */
export interface Messages {
  title: string
  lead: string
  inProgress: string
  search: string
  searchPlaceholder: string
  shown: (n: number, total: number) => string
  roleFilter: string
  roles: Record<Role, { one: string; many: string }>
  ukraineNow: string
  ukraineNowTitle: string
  /** Позначка біля назви літака. */
  inUkraine: string
  nothingFound: string
  showAll: string
  timeline: string
  /** Пояснення під шкалою. */
  timelineNote: string
  firstFlight: (year: string) => string
  service: (from: string, to: number | null) => string
  /** Назви країн за кодом, на час створення літака. */
  countries: Record<string, string>
  threeViews: string
  /** Пояснення під рядами креслень. */
  scaleNote: string
  metres: (n: number) => string
  close: string
  language: string
  aboutDrawings: string
  /** Приписка про креслення, по абзацах. */
  drawingsNote: string[]
}

export const messages: Record<Lang, Messages> = {
  uk: {
    title: 'Тактична авіація',
    lead: 'Літаки в одному масштабі',
    inProgress: 'Сайт у розробці.',
    search: 'Пошук літака',
    searchPlaceholder: 'Назва, виробник, країна або рік',
    shown: (n, total) => `Показано ${n} з ${total}`,
    roleFilter: 'Тип літака',
    roles: {
      fighter: { one: 'винищувач', many: 'Винищувачі' },
      multirole: { one: 'багатоцільовий винищувач', many: 'Багатоцільові' },
      attack: { one: 'штурмовик', many: 'Штурмовики' },
      bomber: { one: 'фронтовий бомбардувальник', many: 'Бомбардувальники' },
    },
    ukraineNow: 'Зараз в Україні',
    ukraineNowTitle:
      'Типи на озброєнні України за відкритими джерелами. Модифікація може відрізнятися від намальованої.',
    inUkraine: 'Тип на озброєнні України',
    nothingFound: 'Такого літака тут немає.',
    showAll: 'Показати всі',
    timeline: 'Літаки за роками',
    timelineNote:
      'Ніс літака стоїть на році першого польоту. Тонка смуга: випробування, товста: служба, стрілка: служить досі. Клітинка: 1 м, людина: 1,8 м.',
    firstFlight: (year) => `перший політ ${year}`,
    service: (from, to) => (to === null ? `служить з ${from}` : `служив ${from}–${to}`),
    countries: { SU: 'СРСР', US: 'США', FR: 'Франція', SE: 'Швеція' },
    threeViews: 'Збоку, зверху, спереду',
    scaleNote: 'Клітинка: 1 м. Штрихом показано складене крило Су-24М.',
    metres: (n) => `${n.toLocaleString('uk')} м`,
    close: 'Закрити',
    language: 'Мова',
    aboutDrawings: 'Про креслення',
    drawingsNote: [
      'Креслення є нашою спрощеною інтерпретацією фактів, які є у вільному доступі. Це не технічна документація, а сайт не пов’язаний із виробниками літаків.',
      'Більшість схем намальовано власноруч за опублікованими габаритами. Для F-16A і Су-27 за основу взято вільні креслення, їхніх авторів указано в джерелах.',
      'Приблизні значення позначено «≈».',
    ],
  },
  en: {
    title: 'Tactical Aviation',
    lead: 'Aircraft at one scale',
    inProgress: 'The site is under construction.',
    search: 'Search aircraft',
    searchPlaceholder: 'Name, manufacturer, country or year',
    shown: (n, total) => `Showing ${n} of ${total}`,
    roleFilter: 'Aircraft type',
    roles: {
      fighter: { one: 'fighter', many: 'Fighters' },
      multirole: { one: 'multirole fighter', many: 'Multirole' },
      attack: { one: 'attack aircraft', many: 'Attack aircraft' },
      bomber: { one: 'tactical bomber', many: 'Bombers' },
    },
    ukraineNow: 'In Ukraine now',
    ukraineNowTitle:
      'Types in service with Ukraine according to public sources. The variant may differ from the one drawn.',
    inUkraine: 'Type in service with Ukraine',
    nothingFound: 'No such aircraft here.',
    showAll: 'Show all',
    timeline: 'Aircraft by year',
    timelineNote:
      'The nose of each aircraft is at the year of its first flight. Thin bar: trials, thick bar: service, arrow: still in service. Grid square: 1 m, person: 1.8 m.',
    firstFlight: (year) => `first flight ${year}`,
    service: (from, to) => (to === null ? `in service since ${from}` : `in service ${from}–${to}`),
    countries: { SU: 'USSR', US: 'USA', FR: 'France', SE: 'Sweden' },
    threeViews: 'Side, top and front views',
    scaleNote: 'Grid square: 1 m. The dashed line shows the swept wing of the Su-24M.',
    metres: (n) => `${n.toLocaleString('en')} m`,
    close: 'Close',
    language: 'Language',
    aboutDrawings: 'About the drawings',
    drawingsNote: [
      'The drawings are our own simplified interpretation of freely available facts. They are not technical documentation, and the site is not affiliated with the aircraft manufacturers.',
      'Most outlines were drawn from scratch using published dimensions. The F-16A and Su-27 are based on free drawings whose authors are credited in the sources.',
      'Approximate values are marked with “≈”.',
    ],
  },
}
