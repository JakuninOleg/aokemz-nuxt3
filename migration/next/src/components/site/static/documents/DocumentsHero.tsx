import { EditorialHeroPhoto } from '@/components/site/EditorialHeroPhoto';
import { editorial, value } from '@/lib/editorial-content';
import { resolveEditorialHero } from '@/lib/editorial-hero';
import Link from '@/components/site/PublicLink';
import { DOCUMENTS_HERO } from '@/lib/static-content/documents';

export async function DocumentsHero() {
  const [copy, photo] = await Promise.all([editorial('documents-editorial'), resolveEditorialHero('documents-editorial', {
    src: DOCUMENTS_HERO.image, alt: DOCUMENTS_HERO.imageAlt, width: 1600, height: 900, breakpoint: 767,
    desktop: { srcSet: DOCUMENTS_HERO.image },
    mobile: { srcSet: DOCUMENTS_HERO.image },
  })]);
  return (
    <section className="docs-hero" aria-labelledby="docs-title">
      <EditorialHeroPhoto photo={photo} className="docs-hero__schematic" />
      <div className="ref-container docs-hero__content">
        <nav className="docs-hero__crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>Документы</span>
        </nav>
        <p className="docs-hero__label">{DOCUMENTS_HERO.label}</p>
        <h1 id="docs-title">{value(copy.hero?.title, DOCUMENTS_HERO.title)}</h1>
        <p className="docs-hero__lead">{value(copy.hero?.text, DOCUMENTS_HERO.lead)}</p>
        <p className="docs-hero__rail">
          <span aria-hidden="true" />
          <strong>
            Надёжные решения
            <br />
            для реальных задач
          </strong>
        </p>
      </div>
    </section>
  );
}
