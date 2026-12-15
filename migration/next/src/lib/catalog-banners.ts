export const PRODUCTS_HERO = {
  title: 'Каталог продукции',
  lead: 'Электрические машины главных приводов для карьерной техники, буровых установок и шахтного оборудования.',
  points: ['Собственное производство', 'Комплекты под тип машины', 'Поставка по России и СНГ'] as const,
  rail: ['Технологии', 'Надёжность', 'Развитие'] as const,
  image: '/media/generated/hero-quarry-dragline-wide-v11.webp',
  mobileImage: '/media/generated/hero-quarry-dragline-wide-v11-960.webp',
  imageAlt: 'Карьерный экскаватор на фоне карьера в сумерках, промышленная иллюстрация',
} as const;

export const PRODUCTS_CTA = {
  title: 'Не нашли нужное оборудование?',
  lead: 'Опишите тип машины и привод: отдел продаж подскажет по номенклатуре и срокам.',
  button: 'Запросить подбор',
  aside: ['Опыт', 'Качество', 'Сотрудничество'] as const,
  image: '/media/documents/docs-cta-motors.webp',
  imageAlt: 'Электродвигатели в цехе и чертёж на синем фоне, промышленная иллюстрация',
} as const;

export const CATEGORY_CTA = {
  title: 'Нужна помощь в подборе оборудования?',
  lead: 'Укажите модель техники и условия эксплуатации. Специалисты помогут подобрать оборудование и ответят на вопросы.',
  button: 'Связаться с инженером',
  aside: ['Опыт', 'Технологии', 'Надёжность'] as const,
  image: '/media/about/about-engineer-blueprint.webp',
  imageAlt: 'Инженер с чертежом у промышленного оборудования, иллюстрация',
} as const;

export const CATEGORY_HERO_OVERRIDES = {
  mining: {
    image: '/media/products/heroes/category-mining-hero-v1.webp',
    alt: 'Горная машина в подземной выработке, иллюстрация',
  },
  belaz: {
    image: '/media/products/heroes/category-belaz-hero-v1.webp',
    alt: 'Карьерный самосвал на технологической дороге, иллюстрация',
  },
  'drilling-rigs': {
    image: '/media/products/heroes/category-drilling-rigs-hero-v1.webp',
    alt: 'Буровая установка на промышленной площадке, иллюстрация',
  },
  'railway-transport': {
    image: '/media/products/heroes/category-railway-transport-hero-v1.webp',
    alt: 'Грузовой электровоз на промышленных путях, иллюстрация',
  },
  'urban-electric-transport': {
    image: '/media/products/heroes/category-urban-electric-transport-hero-v1.webp',
    alt: 'Городской трамвай на путях, иллюстрация',
  },
  other: {
    image: '/media/products/heroes/category-other-hero-v1.webp',
    alt: 'Высоковольтные изоляторы и компоненты в цехе, иллюстрация',
  },
  'new-developments': {
    image: '/media/products/heroes/category-new-developments-hero-v1.webp',
    alt: 'Сборка электрической машины на испытательном участке, иллюстрация',
  },
} as const;
