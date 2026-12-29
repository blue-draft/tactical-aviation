import type { Aircraft, Role } from './data/schema'
import type { View } from './drawings/drawing'
import type { StatKey, StopId } from './intro'

export const langs = ['uk', 'en'] as const
export type Lang = (typeof langs)[number]

export type FactKey =
  | 'role'
  | 'generation'
  | 'country'
  | 'manufacturer'
  | 'firstFlight'
  | 'service'
  | 'operators'
  | 'ukraine'
  | 'crew'
  | 'engines'
  | 'length'
  | 'lengthWithProbe'
  | 'span'
  | 'spanSwept'
  | 'height'
  | 'wingArea'
  | 'emptyMass'
  | 'maxTakeoffMass'
  | 'maxSpeed'

/** Усі тексти інтерфейсу однією мовою; тип не дає забути переклад. */
export interface Messages {
  title: string
  lead: string
  sisterSite: string
  intro: {
    lead: string
    skip: string
    hint: string
    final: (total: number) => string
    stops: Record<StopId, string>
    stats: Record<StatKey, string>
  }
  search: string
  searchPlaceholder: string
  shown: (n: number, total: number) => string
  roleFilter: string
  roles: Record<Role, { one: string; many: string }>
  ukraineNow: string
  ukraineNowTitle: string
  inUkraine: (from: number) => string
  nothingFound: string
  showAll: string
  timeline: string
  /** Пояснення під шкалою. */
  timelineNote: string
  /** Те саме для вертикальної шкали на телефоні. */
  timelineNoteNarrow: string
  firstFlight: (year: string) => string
  service: (from: string, to: number | null) => string
  /** Те саме без «захищає небо». */
  neutralService: (from: string, to: number | null) => string
  neutralServiceTitle: string
  operators: (countries: string) => string
  /** Назви країн за кодом. */
  countries: Record<string, string>
  threeViews: string
  sizes: (length: string, span: string, height: string) => string
  withProbe: string
  swept: string
  zoom: string
  zoomIn: string
  zoomOut: string
  /** Пояснення під кресленням у картці. */
  gridNote: string
  viewSwitch: string
  drawing: string
  model: string
  modelNote: string
  modelFailed: string
  metres: (n: number) => string
  historyTitle: string
  variantsTitle: string
  /** Позначка намальованої модифікації. */
  drawn: string
  ordersTitle: string
  orderStatus: Record<NonNullable<Aircraft['ukraineOrders']>[number]['status'], string>
  order: (count: number, agreed: number, from: number, to: number) => string
  /** Пояснення під домовленостями. */
  ordersNote: string
  source: string
  addToCompare: string
  removeFromCompare: string
  compareFull: (max: number) => string
  comparison: string
  compareTitle: string
  addOneMore: string
  clear: string
  compare: (n: number) => string
  remove: (name: string) => string
  viewChoice: string
  views: Record<View, string>
  layoutChoice: string
  sideBySide: string
  overlay: string
  legendHint: string
  /** Пояснення під кресленнями порівняння. */
  compareHint: string
  differenceNote: (name: string) => string
  same: string
  /** Знак відсотка разом із пробілом, якщо він потрібен. */
  percent: string
  photosTitle: string
  photo: string
  photoChanges: string
  publicDomain: string
  sourcesTitle: string
  ownDrawing: string
  adaptedDrawing: string
  ukraineSource: string
  factsTitle: string
  facts: Record<FactKey, string>
  engineTypes: Record<Aircraft['engines']['type'], string>
  units: Record<'m' | 'm2' | 'kg' | 'kmh' | 'ms', string>
  /** Кінець служби, якщо вона триває: «1978–досі». */
  now: string
  close: string
  language: string
  aboutDrawings: string
  /** Приписка про креслення, по абзацах. */
  drawingsNote: string[]
}

const span = (from: number, to: number) => (from === to ? `${from}` : `${from}–${to}`)

const planes = { one: 'літак', few: 'літаки', many: 'літаків', other: 'літака' }
const ukPlural = new Intl.PluralRules('uk')
const ukPlanes = (n: number) => `${n} ${planes[ukPlural.select(n) as keyof typeof planes]}`

export const messages: Record<Lang, Messages> = {
  uk: {
    title: 'Тактична авіація',
    lead: 'Літаки в одному масштабі',
    sisterSite: 'Caliber Atlas: кулі й набої в одному масштабі',
    intro: {
      lead: 'Від пропелера до п’ятого покоління',
      skip: 'До атласу',
      hint: 'Гортай униз',
      final: (total) => `В атласі: ${ukPlanes(total)}`,
      stops: {
        'p-51d': 'Поршневий двигун і гвинт. Такі винищувачі воювали у Другій світовій.',
        'f-86f': 'Реактивний двигун і стрілоподібне крило. Уже понад 1000 км/год.',
        'f-4e': 'Два двигуни, двоє людей в екіпажі й швидкість, удвічі більша за звук.',
        'f-16a': 'Легкий і маневрений. Команди пілота передає електроніка, а не механічні тяги.',
        'f-35a': 'П’яте покоління: літак, який важко помітити радаром.',
      },
      stats: { maxSpeed: 'швидкість', maxTakeoffMass: 'злітна маса', length: 'довжина' },
    },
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
    inUkraine: (from) => `в Україні з ${from}`,
    nothingFound: 'Такого літака тут немає.',
    showAll: 'Показати всі',
    timeline: 'Літаки за роками',
    timelineNote:
      'Ніс літака стоїть на році першого польоту. Тонка смуга: випробування, товста: служба, стрілка: літає досі. Клітинка: 1 м, людина: 1,8 м.',
    timelineNoteNarrow: 'Рік ліворуч: перший політ. Клітинка: 1 м, людина: 1,8 м.',
    firstFlight: (year) => `перший політ ${year}`,
    service: (from, to) => (to === null ? `захищає небо з ${from}` : `захищав небо ${from}–${to}`),
    neutralService: (from, to) => (to === null ? `служба з ${from}` : `служба ${from}–${to}`),
    neutralServiceTitle: 'Служба',
    operators: (countries) => `основні оператори: ${countries}`,
    countries: {
      AE: 'ОАЕ',
      AO: 'Ангола',
      AU: 'Австралія',
      AZ: 'Азербайджан',
      BR: 'Бразилія',
      CH: 'Швейцарія',
      CN: 'Китай',
      DE: 'Німеччина',
      DZ: 'Алжир',
      EG: 'Єгипет',
      ES: 'Іспанія',
      ET: 'Ефіопія',
      FI: 'Фінляндія',
      FR: 'Франція',
      GA: 'Габон',
      GB: 'Велика Британія',
      GR: 'Греція',
      IL: 'Ізраїль',
      IN: 'Індія',
      IR: 'Іран',
      IT: 'Італія',
      JP: 'Японія',
      KP: 'КНДР',
      KR: 'Південна Корея',
      KW: 'Кувейт',
      KZ: 'Казахстан',
      LY: 'Лівія',
      MA: 'Марокко',
      ML: 'Малі',
      NG: 'Нігерія',
      PE: 'Перу',
      PK: 'Пакистан',
      RU: 'Росія',
      SA: 'Саудівська Аравія',
      SD: 'Судан',
      SE: 'Швеція',
      SU: 'СРСР',
      TR: 'Туреччина',
      TW: 'Тайвань',
      US: 'США',
      UZ: 'Узбекистан',
      ZA: 'ПАР',
    },
    threeViews: 'вигляд збоку, зверху і спереду',
    sizes: (length, span, height) => `Довжина ${length}, розмах ${span}, висота ${height}`,
    withProbe: 'зі штангою',
    swept: 'складене',
    zoom: 'Масштаб',
    zoomIn: 'Збільшити',
    zoomOut: 'Зменшити',
    gridNote: 'Клітинка: 1 м. Людина: 1,8 м. Знак ≈ означає приблизне значення.',
    viewSwitch: 'Вигляд',
    drawing: 'Креслення',
    model: '3D-модель',
    modelNote:
      'Тягни, щоб обертати; колесо, два пальці або кнопки змінюють масштаб. Клітинка: 1 м. Модель спрощена, форма фюзеляжу приблизна.',
    modelFailed: 'Не вдалося показати 3D-модель. Онови сторінку або переглянь креслення.',
    metres: (n) => `${n.toLocaleString('uk')} м`,
    historyTitle: 'Історія',
    variantsTitle: 'Основні модифікації',
    drawn: 'на кресленні',
    ordersTitle: 'Для України',
    orderStatus: { aid: 'військова допомога', contract: 'контракт підписано', intent: 'контракту ще немає' },
    order: (count, agreed, from, to) => `${ukPlanes(count)}. Домовленість: ${agreed}, поставки: ${span(from, to)}.`,
    ordersNote: 'Ці літаки ще не на службі в Україні. Строки можуть змінитися. Перевірено 29.12.2026.',
    source: 'Джерело',
    addToCompare: 'Додати до порівняння',
    removeFromCompare: 'Прибрати з порівняння',
    compareFull: (max) => `Уже обрано ${max} літаки`,
    comparison: 'Порівняння',
    compareTitle: 'Порівняння літаків',
    addOneMore: 'Додайте ще один літак',
    clear: 'Очистити',
    compare: (n) => `Порівняти (${n})`,
    remove: (name) => `Прибрати ${name}`,
    viewChoice: 'Вид',
    views: { side: 'Збоку', front: 'Спереду', top: 'Зверху' },
    layoutChoice: 'Розташування',
    sideBySide: 'Поруч',
    overlay: 'Накласти',
    legendHint: 'Натисни на назву, щоб сховати або показати літак.',
    compareHint: 'Масштаб однаковий для всіх. Клітинка: 1 м. На видах збоку і спереду стоїть людина 1,8 м.',
    differenceNote: (name) => `Дрібним: різниця з першим літаком, ${name}.`,
    same: 'однаково',
    percent: '\u00a0%',
    photosTitle: 'Фото',
    photo: 'Фото',
    photoChanges: 'зменшено й кадровано',
    publicDomain: 'суспільне надбання',
    sourcesTitle: 'Джерела й авторські права',
    ownDrawing: 'Креслення: власна схема за опублікованими габаритами, чужих креслень не обводили.',
    adaptedDrawing: 'Креслення перемальовано за вільним джерелом:',
    ukraineSource: 'служба в Україні',
    factsTitle: 'Характеристики',
    facts: {
      role: 'Тип',
      generation: 'Покоління',
      country: 'Країна',
      manufacturer: 'Розробник',
      firstFlight: 'Перший політ',
      service: 'Захищає небо',
      operators: 'Основні оператори',
      ukraine: 'В Україні',
      crew: 'Екіпаж',
      engines: 'Двигуни',
      length: 'Довжина',
      lengthWithProbe: 'Зі штангою',
      span: 'Розмах крила',
      spanSwept: 'Складене крило',
      height: 'Висота',
      wingArea: 'Площа крила',
      emptyMass: 'Маса порожнього',
      maxTakeoffMass: 'Найбільша злітна маса',
      maxSpeed: 'Найбільша швидкість',
    },
    engineTypes: { piston: 'поршневий', turbojet: 'турбореактивний', turbofan: 'двоконтурний турбореактивний' },
    units: { m: 'м', m2: 'м²', kg: 'кг', kmh: 'км/год', ms: 'м/с' },
    now: 'досі',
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
    sisterSite: 'Caliber Atlas: bullets and cartridges at one scale',
    intro: {
      lead: 'From the propeller to the fifth generation',
      skip: 'To the atlas',
      hint: 'Scroll down',
      final: (total) => `In the atlas: ${total} aircraft`,
      stops: {
        'p-51d': 'A piston engine and a propeller. Fighters like this fought in the Second World War.',
        'f-86f': 'A jet engine and a swept wing. Already faster than 1,000 km/h.',
        'f-4e': 'Two engines, a crew of two and twice the speed of sound.',
        'f-16a': 'Light and agile. Electronics carry the pilot’s commands instead of mechanical links.',
        'f-35a': 'The fifth generation: an aircraft that is hard to see on radar.',
      },
      stats: { maxSpeed: 'speed', maxTakeoffMass: 'take-off mass', length: 'length' },
    },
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
    inUkraine: (from) => `in Ukraine since ${from}`,
    nothingFound: 'No such aircraft here.',
    showAll: 'Show all',
    timeline: 'Aircraft by year',
    timelineNote:
      'The nose of each aircraft is at the year of its first flight. Thin bar: trials, thick bar: service, arrow: still in service. Grid square: 1 m, person: 1.8 m.',
    timelineNoteNarrow: 'The year on the left is the first flight. Grid square: 1 m, person: 1.8 m.',
    firstFlight: (year) => `first flight ${year}`,
    service: (from, to) => (to === null ? `defending the skies since ${from}` : `defended the skies ${from}–${to}`),
    neutralService: (from, to) => (to === null ? `in service since ${from}` : `in service ${from}–${to}`),
    neutralServiceTitle: 'In service',
    operators: (countries) => `main operators: ${countries}`,
    countries: {
      AE: 'UAE',
      AO: 'Angola',
      AU: 'Australia',
      AZ: 'Azerbaijan',
      BR: 'Brazil',
      CH: 'Switzerland',
      CN: 'China',
      DE: 'Germany',
      DZ: 'Algeria',
      EG: 'Egypt',
      ES: 'Spain',
      ET: 'Ethiopia',
      FI: 'Finland',
      FR: 'France',
      GA: 'Gabon',
      GB: 'United Kingdom',
      GR: 'Greece',
      IL: 'Israel',
      IN: 'India',
      IR: 'Iran',
      IT: 'Italy',
      JP: 'Japan',
      KP: 'North Korea',
      KR: 'South Korea',
      KW: 'Kuwait',
      KZ: 'Kazakhstan',
      LY: 'Libya',
      MA: 'Morocco',
      ML: 'Mali',
      NG: 'Nigeria',
      PE: 'Peru',
      PK: 'Pakistan',
      RU: 'Russia',
      SA: 'Saudi Arabia',
      SD: 'Sudan',
      SE: 'Sweden',
      SU: 'USSR',
      TR: 'Turkey',
      TW: 'Taiwan',
      US: 'USA',
      UZ: 'Uzbekistan',
      ZA: 'South Africa',
    },
    threeViews: 'side, top and front views',
    sizes: (length, span, height) => `Length ${length}, span ${span}, height ${height}`,
    withProbe: 'with probe',
    swept: 'swept',
    zoom: 'Zoom',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    gridNote: 'Grid square: 1 m. Person: 1.8 m. The sign ≈ marks an approximate value.',
    viewSwitch: 'View',
    drawing: 'Drawing',
    model: '3D model',
    modelNote:
      'Drag to rotate; use the wheel, two fingers or the buttons to zoom. Grid square: 1 m. The model is simplified and the fuselage shape is approximate.',
    modelFailed: 'The 3D model could not be shown. Reload the page or see the drawing.',
    metres: (n) => `${n.toLocaleString('en')} m`,
    historyTitle: 'History',
    variantsTitle: 'Main variants',
    drawn: 'drawn here',
    ordersTitle: 'For Ukraine',
    orderStatus: { aid: 'military aid', contract: 'contract signed', intent: 'no contract yet' },
    order: (count, agreed, from, to) =>
      `${count} aircraft. Agreed: ${agreed}, deliveries: ${span(from, to)}.`,
    ordersNote: 'These aircraft are not yet in Ukrainian service. Dates may change. Checked 29 Dec 2026.',
    source: 'Source',
    addToCompare: 'Add to comparison',
    removeFromCompare: 'Remove from comparison',
    compareFull: (max) => `${max} aircraft already selected`,
    comparison: 'Comparison',
    compareTitle: 'Aircraft comparison',
    addOneMore: 'Add one more aircraft',
    clear: 'Clear',
    compare: (n) => `Compare (${n})`,
    remove: (name) => `Remove ${name}`,
    viewChoice: 'View',
    views: { side: 'Side', front: 'Front', top: 'Top' },
    layoutChoice: 'Layout',
    sideBySide: 'Side by side',
    overlay: 'Overlay',
    legendHint: 'Press a name to hide or show the aircraft.',
    compareHint: 'The scale is the same for all. Grid: 1 m. The person in the side and front views is 1.8 m tall.',
    differenceNote: (name) => `Small print: difference from the first aircraft, ${name}.`,
    same: 'same',
    percent: '%',
    photosTitle: 'Photos',
    photo: 'Photo',
    photoChanges: 'resized and cropped',
    publicDomain: 'public domain',
    sourcesTitle: 'Sources and credits',
    ownDrawing: 'Drawing: our own schematic based on published dimensions, not traced from other drawings.',
    adaptedDrawing: 'Drawing adapted from a free source:',
    ukraineSource: 'service in Ukraine',
    factsTitle: 'Characteristics',
    facts: {
      role: 'Type',
      generation: 'Generation',
      country: 'Country',
      manufacturer: 'Designer',
      firstFlight: 'First flight',
      service: 'Defending the skies',
      operators: 'Main operators',
      ukraine: 'In Ukraine',
      crew: 'Crew',
      engines: 'Engines',
      length: 'Length',
      lengthWithProbe: 'With probe',
      span: 'Wingspan',
      spanSwept: 'Wing swept',
      height: 'Height',
      wingArea: 'Wing area',
      emptyMass: 'Empty mass',
      maxTakeoffMass: 'Max take-off mass',
      maxSpeed: 'Max speed',
    },
    engineTypes: { piston: 'piston', turbojet: 'turbojet', turbofan: 'turbofan' },
    units: { m: 'm', m2: 'm²', kg: 'kg', kmh: 'km/h', ms: 'm/s' },
    now: 'now',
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
