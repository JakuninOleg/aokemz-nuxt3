import { EditorialHeroPhoto } from '@/components/site/EditorialHeroPhoto';
import { editorial, value } from '@/lib/editorial-content';
import { resolveEditorialHero } from '@/lib/editorial-hero';
import Link from '@/components/site/PublicLink';
import { LEGAL_HERO } from '@/lib/static-content/legal';

export async function LegalHero() {
  const [copy, photo] = await Promise.all([editorial('legal-editorial'), resolveEditorialHero('legal-editorial', {
    src: LEGAL_HERO.image, alt: LEGAL_HERO.imageAlt, width: 2048, height: 900, breakpoint: 767,
    desktop: { srcSet: LEGAL_HERO.image },
    mobile: { srcSet: LEGAL_HERO.image },
  })]);
  return (
    <section
      className="legal-hero internal-hero internal-hero--mobile-surface"
      aria-labelledby="legal-title"
    >
      <EditorialHeroPhoto photo={photo} className="legal-hero__image internal-hero__image" />
      <div className="ref-container legal-hero__content internal-hero__content">
        <nav className="legal-hero__crumbs internal-hero__crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>Обработка персональных данных</span>
        </nav>
        <h1 id="legal-title">{value(copy.hero?.title, LEGAL_HERO.title)}</h1>
        <p className="legal-hero__lead">{value(copy.hero?.text, LEGAL_HERO.lead)}</p>
        <p className="legal-hero__rail" aria-hidden="true">
          {LEGAL_HERO.rail}
        </p>
      </div>
    </section>
  );
}
