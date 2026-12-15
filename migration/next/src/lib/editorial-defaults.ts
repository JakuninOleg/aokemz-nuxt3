import { CATEGORY_CTA, CATEGORY_HERO_OVERRIDES, PRODUCTS_CTA, PRODUCTS_HERO } from './catalog-banners';
import { CONTACTS_ADDRESS, CONTACTS_FORM, CONTACTS_HERO } from './contacts-content';
import { HOME_LEAD, HOME_TITLE, categorySlots, type EditorialPage } from './editorial-fields';
import { HOME_CAPABILITY_CARDS, HOME_SHOWCASE_TILES } from './home-content';
import { NEWS_CTA, NEWS_HERO } from './news-content';
import {
  ABOUT_CAPABILITIES, ABOUT_CYCLE_MEDIA, ABOUT_HERO, ABOUT_PEOPLE,
  ABOUT_QUALITY, ABOUT_STORY, ABOUT_TODAY,
} from './static-content/about';
import { DOCUMENTS_CTA, DOCUMENTS_HERO, DOCUMENTS_LIST } from './static-content/documents';
import { LEGAL_CTA, LEGAL_HERO } from './static-content/legal';
import { PRODUCTION_CTA, PRODUCTION_GALLERY, PRODUCTION_HERO, PRODUCTION_STAGES } from './static-content/production';

export type CopyKey = 'title' | 'text' | 'caption';
type SlotDefault = Partial<Record<CopyKey | 'image' | 'mobileImage' | 'file', string>>;
const block = (source: { title: string; lead: string; image: string; button?: string }): SlotDefault => ({
  title: source.title, text: source.lead, image: source.image, caption: source.button,
});
const numbered = <T>(prefix: string, values: readonly T[], map: (item: T) => SlotDefault) =>
  Object.fromEntries(values.map((item, index) => [prefix + (index + 1), map(item)]));

export const editorialTextKeys: readonly CopyKey[] = ['title', 'text', 'caption'];
export const HOME_ENGINEERING_COPY = {
  title: 'Инженерия\nв реальном\nмасштабе',
  text: 'Полный цикл на одной площадке: от проектирования до испытаний. Конструкторский отдел, литьё, механообработка и сборка в Карпинске.',
  caption: 'О производстве',
} as const;
export const ABOUT_CYCLE_COPY = {
  title: 'Полный цикл на одной площадке',
  text: 'Все ключевые этапы, от разработки до испытаний, выполняются на территории завода.\nКонтролируем качество на каждом шаге и отвечаем за результат перед заказчиком.',
} as const;
export const ABOUT_CTA_COPY = {
  title: 'Обсудить задачу\nс техническим отделом',
  text: 'Подберём исполнение под параметры машины и подготовим опросный лист.',
  caption: 'Связаться',
} as const;
export const PRODUCTION_STAGES_COPY = {
  title: 'Этапы производства',
  text: 'От конструкции до стенда: ключевые процессы площадки в Карпинске.',
} as const;
export const PRODUCTION_QUALITY_COPY = {
  title: 'Контроль качества',
  text: 'Машины проходят электрические и механические испытания на стендах завода. Продукция соответствует требованиям ГОСТ и ТУ.',
} as const;
const homeBanner = '/media/editorial/kemz-home-client-20261130';

export const editorialDefaults: Record<EditorialPage, Record<string, SlotDefault>> = {
  'home-editorial': {
    hero: { title: HOME_TITLE, text: HOME_LEAD, caption: 'Перейти в каталог',
      image: homeBanner + '-wide.webp', mobileImage: homeBanner + '-mobile-832.webp' },
    ...numbered('showcase', HOME_SHOWCASE_TILES, item => ({ image: '/media/generated/' + item.image + '-720.webp' })),
    ...numbered('capability', HOME_CAPABILITY_CARDS, item => ({ image: '/media/generated/' + item.image + '-720.webp' })),
    engineering: { ...HOME_ENGINEERING_COPY, image: '/media/generated/production-steel-rotor-v1.webp' },
    geography: { image: '/media/generated/supply-geography-map-v2-800.webp' },
    request: { image: '/media/hero-excavator-schematic.webp' },
  },
  'about-editorial': {
    hero: { ...block(ABOUT_HERO), image: '/media/about/about-hero-archive-delivery-v2.avif' },
    today: block(ABOUT_TODAY),
    story: {
      title: ABOUT_STORY.title,
      text: [ABOUT_STORY.lead + ' ' + ABOUT_STORY.body[0], ...ABOUT_STORY.body.slice(1)].join('\n\n'),
      caption: ABOUT_STORY.images[0].caption, image: ABOUT_STORY.images[0].src,
    },
    archive: { image: '/media/about/about-history-1960.webp', caption: 'У истоков завода' },
    aerial: { image: '/media/about/about-history-aerial.webp', caption: 'От мастерских к заводу' },
    people: { title: ABOUT_PEOPLE.title, text: ABOUT_PEOPLE.text, image: ABOUT_PEOPLE.image },
    peopleBackground: { image: '/media/about/about-engineer-brand.webp' },
    cycle: { ...ABOUT_CYCLE_COPY, image: ABOUT_CYCLE_MEDIA.image },
    ...numbered('capability', ABOUT_CAPABILITIES, item => ({ text: item.text, image: item.image })),
    quality: { title: ABOUT_QUALITY.title, text: ABOUT_QUALITY.text, image: ABOUT_QUALITY.image },
    geography: { image: '/media/about/about-geography-map.webp' },
    cta: { ...ABOUT_CTA_COPY, image: '/media/about/about-blueprint-background.webp' },
  },
  'production-editorial': {
    hero: { ...block(PRODUCTION_HERO), mobileImage: PRODUCTION_HERO.mobileImage },
    stages: PRODUCTION_STAGES_COPY,
    ...numbered('stage', PRODUCTION_STAGES, item => ({ title: item.title, text: item.text, image: item.image })),
    ...numbered('gallery', PRODUCTION_GALLERY, item => ({ caption: item.title, image: item.image })),
    quality: PRODUCTION_QUALITY_COPY,
    cta: block(PRODUCTION_CTA),
  },
  'documents-editorial': {
    hero: block(DOCUMENTS_HERO),
    cta: block(DOCUMENTS_CTA),
    ...numbered('document', DOCUMENTS_LIST, doc => ({ title: doc.title, caption: doc.note, file: doc.href })),
  },
  'news-editorial': {
    hero: { ...block(NEWS_HERO), image: '/news/news-hero-delivery-960.webp' },
    cta: block(NEWS_CTA),
  },
  'contacts-editorial': {
    hero: block(CONTACTS_HERO),
    entrance: { image: CONTACTS_ADDRESS.entranceImage, caption: CONTACTS_ADDRESS.entranceCaption },
    form: block(CONTACTS_FORM),
  },
  'catalog-editorial': {
    hero: { ...block(PRODUCTS_HERO), mobileImage: PRODUCTS_HERO.mobileImage },
    cta: block(PRODUCTS_CTA),
    categoryCta: block(CATEGORY_CTA),
    productCta: { ...block(CATEGORY_CTA), image: '/media/documents/docs-cta-motors.webp' },
    excavator: { image: PRODUCTS_HERO.image },
    ...Object.fromEntries(Object.entries(CATEGORY_HERO_OVERRIDES).map(([key, item]) => [
      categorySlots[key], { image: item.image },
    ])),
  },
  'legal-editorial': {
    hero: block(LEGAL_HERO),
    cta: { ...block(LEGAL_CTA), caption: 'Связаться' },
  },
};
