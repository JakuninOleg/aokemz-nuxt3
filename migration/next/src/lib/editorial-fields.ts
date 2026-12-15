export const HOME_BANNER_BASE = '/media/editorial/kemz-home-winter-v2';
export const HOME_TITLE = 'Электрические\nмашины для\nгорнодобывающей\nтехники';
export const HOME_LEAD = 'Проектируем, производим и испытываем двигатели и генераторы для экскаваторов, карьерных самосвалов и шахтной техники.';

export type SlotSpec = { label: string; image?: true; mobile?: true; title?: true; text?: true; caption?: true; file?: true; dimensions?: string; mobileDimensions?: string };
const photo = (label: string, dimensions = '1200 × 800'): SlotSpec => ({ label, image: true, dimensions });
const hero = (dimensions = '1600 × 680'): SlotSpec => ({
  ...photo('Первый экран', dimensions), mobile: true, mobileDimensions: '960 × 700', title: true, text: true,
});
const banner = (label = 'Нижний баннер'): SlotSpec => ({
  ...photo(label, '1600 × 550'), title: true, text: true, caption: true,
});
const file = (label: string): SlotSpec => ({ label, file: true, title: true, caption: true });
export const categorySlots: Record<string, string> = {
  excavator: 'excavator', mining: 'mining', belaz: 'belaz', 'drilling-rigs': 'drilling',
  'railway-transport': 'railway', 'urban-electric-transport': 'urban',
  other: 'other', 'new-developments': 'developments',
};
export const editorialPages = {
  'home-editorial': { label: 'Главная', route: '/', slots: {
    hero: { ...hero('1600 × 710'), mobileDimensions: '830 × 1150', caption: true },
    showcase1: photo('Направления: экскаваторное оборудование'),
    showcase2: photo('Направления: буровые установки'),
    showcase3: photo('Направления: шахтное оборудование'),
    showcase4: photo('Направления: железнодорожный транспорт'),
    showcase5: photo('Направления: высоковольтная аппаратура'),
    engineering: { ...photo('Инженерия в реальном масштабе'), title: true, text: true, caption: true },
    capability1: photo('Возможности: литьё'),
    capability2: photo('Возможности: обработка валов'),
    capability3: photo('Возможности: гальваническая линия'),
    capability4: photo('Возможности: материалы'),
    geography: photo('Карта поставок', '1600 × 800'),
    request: photo('Фон формы запроса', '1600 × 900'),
  } },
  'about-editorial': { label: 'О заводе: тексты и фото', route: '/about', slots: {
    hero: hero('1600 × 600'),
    today: { label: 'Завод сегодня', image: true, title: true, text: true },
    story: { label: 'История завода', image: true, title: true, text: true, caption: true },
    archive: { label: 'История: фото у истоков завода', image: true, dimensions: '1000 × 1100', caption: true },
    aerial: { label: 'История: вид площадки', image: true, caption: true },
    people: { label: 'Люди завода', image: true, title: true, text: true },
    peopleBackground: photo('Люди завода: фото за текстом', '960 × 720'),
    cycle: { label: 'Полный цикл', image: true, dimensions: '1600 × 535', title: true, text: true },
    capability1: { label: 'Возможности: карточка 1', image: true, text: true },
    capability2: { label: 'Возможности: карточка 2', image: true, text: true },
    capability3: { label: 'Возможности: карточка 3', image: true, text: true },
    capability4: { label: 'Возможности: карточка 4', image: true, text: true },
    quality: { label: 'Качество', image: true, title: true, text: true },
    geography: photo('Карта поставок', '1600 × 690'),
    cta: banner(),
  } },
  'production-editorial': { label: 'Производство: тексты и фото', route: '/production', slots: {
    hero: hero('1600 × 900'),
    stages: { label: 'Этапы производства: вступление', title: true, text: true },
    stage1: { label: 'Этап 1: проектирование', image: true, title: true, text: true },
    stage2: { label: 'Этап 2: литьё', image: true, title: true, text: true },
    stage3: { label: 'Этап 3: обработка', image: true, title: true, text: true },
    stage4: { label: 'Этап 4: сборка', image: true, title: true, text: true },
    stage5: { label: 'Этап 5: испытания', image: true, title: true, text: true },
    gallery1: { label: 'Галерея: фото 1', image: true, caption: true },
    gallery2: { label: 'Галерея: фото 2', image: true, caption: true },
    gallery3: { label: 'Галерея: фото 3', image: true, caption: true },
    gallery4: { label: 'Галерея: фото 4', image: true, caption: true },
    gallery5: { label: 'Галерея: фото 5', image: true, caption: true },
    quality: { label: 'Контроль качества', title: true, text: true },
    cta: banner(),
  } },
  'documents-editorial': { label: 'Документы: страница', route: '/documents', slots: {
    hero: hero('1600 × 900'), cta: banner(),
    document1: file('Файл 1: презентация / каталог'),
    document2: file('Файл 2: возможности завода'),
    document3: file('Файл 3: опросный лист'),
    document4: file('Файл 4: перечень запасных частей'),
  } },
  'news-editorial': { label: 'Новости: страница', route: '/news', slots: {
    hero: hero(), cta: banner('Нижний баннер списка и статей'),
  } },
  'contacts-editorial': { label: 'Контакты: фото и тексты блоков', route: '/contacts', slots: {
    hero: hero(), entrance: { ...photo('Проходная завода', '960 × 720'), caption: true },
    form: { ...photo('Фото рядом с формой', '900 × 1200'), title: true, text: true },
  } },
  'catalog-editorial': { label: 'Каталог: баннеры', route: '/products', slots: {
    hero: hero('1600 × 535'), cta: banner(),
    categoryCta: banner('Нижний баннер страниц категорий'), productCta: banner('Нижний баннер карточек продукции'),
    excavator: photo('Обложка: экскаваторное оборудование', '1600 × 670'),
    mining: photo('Обложка: шахтное оборудование', '1600 × 670'),
    belaz: photo('Обложка: карьерные самосвалы', '1600 × 670'),
    drilling: photo('Обложка: буровые установки', '1600 × 670'),
    railway: photo('Обложка: железнодорожный транспорт', '1600 × 670'),
    urban: photo('Обложка: городской электротранспорт', '1600 × 670'),
    other: photo('Обложка: прочее оборудование', '1600 × 670'),
    developments: photo('Обложка: новые разработки', '1600 × 670'),
  } },
  'legal-editorial': { label: 'Правовая информация: баннеры', route: '/legal', slots: {
    hero: hero('1600 × 700'), cta: banner(),
  } },
} as const satisfies Record<string, { label: string; route: string; slots: Record<string, SlotSpec> }>;

export type EditorialPage = keyof typeof editorialPages;
