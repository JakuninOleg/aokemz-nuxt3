export const HOME_TITLE = 'Электрические\nмашины для\nгорнодобывающей\nтехники';
export const HOME_LEAD = 'Проектируем, производим и испытываем двигатели и генераторы для экскаваторов, карьерных самосвалов и шахтной техники.';

export type SlotSpec = { label: string; image?: true; mobile?: true; title?: true; text?: true; caption?: true };
export const editorialPages = {
  'home-editorial': { label: 'Главная: первый экран', route: '/', slots: {
    hero: { label: 'Первый экран', image: true, mobile: true, title: true, text: true, caption: true },
  } },
  'about-editorial': { label: 'О заводе: тексты и фото', route: '/about', slots: {
    hero: { label: 'Первый экран', image: true, mobile: true, title: true, text: true },
    today: { label: 'Завод сегодня', image: true, title: true, text: true },
    story: { label: 'История завода', image: true, title: true, text: true, caption: true },
    archive: { label: 'История: фото у истоков завода', image: true, caption: true },
    aerial: { label: 'История: вид площадки', image: true, caption: true },
    people: { label: 'Люди завода', image: true, title: true, text: true },
    cycle: { label: 'Полный цикл', image: true, title: true, text: true },
    capability1: { label: 'Возможности: карточка 1', image: true, text: true },
    capability2: { label: 'Возможности: карточка 2', image: true, text: true },
    capability3: { label: 'Возможности: карточка 3', image: true, text: true },
    capability4: { label: 'Возможности: карточка 4', image: true, text: true },
    quality: { label: 'Качество', image: true, title: true, text: true },
  } },
  'production-editorial': { label: 'Производство: тексты и фото', route: '/production', slots: {
    hero: { label: 'Первый экран', image: true, mobile: true, title: true, text: true },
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
    cta: { label: 'Нижний баннер', image: true, title: true, text: true, caption: true },
  } },
} as const satisfies Record<string, { label: string; route: string; slots: Record<string, SlotSpec> }>;

export type EditorialPage = keyof typeof editorialPages;
