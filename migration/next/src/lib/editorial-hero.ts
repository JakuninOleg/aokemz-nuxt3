import { editorialPhoto } from './editorial-content';
import type { EditorialPage } from './editorial-fields';
import type { HeroPicture } from '@/components/site/EditorialHeroPhoto';
import { ABOUT_HERO } from './static-content/about';
import { PRODUCTION_HERO } from './static-content/production';

const homeBase = '/media/editorial/kemz-home-client-20261130';
const homeMobile = (format: 'avif' | 'webp') =>
  [640, 832, 1024].map(width => `${homeBase}-mobile-${width}.${format} ${width}w`).join(', ');
const aboutAvif = '/media/about/about-hero-archive-delivery-v2.avif';
const defaults = {
  'home-editorial': { src: `${homeBase}-wide.webp`,
    alt: 'Иллюстрация: здание КЭМЗ и карьерный экскаватор', width: 1600, height: 712, breakpoint: 600,
    desktop: { srcSet: `${homeBase}-wide.avif`, type: 'image/avif' },
    mobile: { srcSet: homeMobile('avif'), type: 'image/avif' },
    mobileFallback: { srcSet: homeMobile('webp'), type: 'image/webp' } },
  'about-editorial': { src: ABOUT_HERO.image, alt: ABOUT_HERO.imageAlt, width: 2048, height: 768, breakpoint: 767,
    desktop: { srcSet: aboutAvif, type: 'image/avif' }, mobile: { srcSet: aboutAvif, type: 'image/avif' } },
  'production-editorial': { src: PRODUCTION_HERO.image, alt: PRODUCTION_HERO.imageAlt, width: 1280, height: 720, breakpoint: 767,
    desktop: { srcSet: PRODUCTION_HERO.image, type: 'image/webp' }, mobile: { srcSet: PRODUCTION_HERO.mobileImage, type: 'image/webp' } },
};
export async function editorialHero(slug: keyof typeof defaults): Promise<HeroPicture> {
  return resolveEditorialHero(slug, defaults[slug]);
}
export async function resolveEditorialHero(slug: EditorialPage, initial: HeroPicture): Promise<HeroPicture> {
  const [desktop, phone] = await Promise.all([editorialPhoto(slug, 'hero'), editorialPhoto(slug, 'hero', true)]);
  const mobile = phone || desktop;
  return { ...initial,
    ...(desktop ? { src: desktop.url, alt: desktop.alt || initial.alt,
      width: desktop.width || initial.width, height: desktop.height || initial.height,
      desktop: { srcSet: desktop.srcSet || desktop.url, type: 'image/webp' } } : {}),
    ...(mobile ? { mobile: { srcSet: mobile.srcSet || mobile.url, type: 'image/webp' }, mobileFallback: undefined } : {}),
  };
}
