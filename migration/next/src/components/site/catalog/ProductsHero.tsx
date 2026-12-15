import { EditorialHeroPhoto } from '@/components/site/EditorialHeroPhoto';
import { editorial, value } from '@/lib/editorial-content';
import { resolveEditorialHero } from '@/lib/editorial-hero';
import Link from '@/components/site/PublicLink';
import { HomeEngineeringIcon } from '@/components/site/home/HomeEngineeringIcon';
import { PRODUCTS_HERO } from '@/lib/catalog-content';

const pointIcons = ['factory', 'design', 'globe'] as const;

export async function ProductsHero() {
  const [copy, photo] = await Promise.all([editorial('catalog-editorial'), resolveEditorialHero('catalog-editorial', {
    src: PRODUCTS_HERO.image, alt: PRODUCTS_HERO.imageAlt, width: 1600, height: 533, breakpoint: 767,
    desktop: { srcSet: PRODUCTS_HERO.image },
    mobile: { srcSet: PRODUCTS_HERO.mobileImage },
  })]);
  return (
    <section className="products-hero internal-hero internal-hero--mobile-surface internal-hero--mobile-about" aria-labelledby="products-title">
      <EditorialHeroPhoto photo={photo} className="products-hero__image internal-hero__image" />
      <div className="ref-container products-hero__content internal-hero__content">
        <nav className="products-hero__crumbs internal-hero__crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>Продукция</span>
        </nav>
        <h1 id="products-title">{value(copy.hero?.title, PRODUCTS_HERO.title)}</h1>
        <p className="products-hero__lead">{value(copy.hero?.text, PRODUCTS_HERO.lead)}</p>
        <ul className="products-hero__points" aria-label="Особенности каталога">
          {PRODUCTS_HERO.points.map((point, index) => (
            <li key={point}>
              <HomeEngineeringIcon name={pointIcons[index]} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="products-hero__rail" aria-hidden="true">
          {PRODUCTS_HERO.rail.map((line) => (
            <span key={line} className="products-hero__rail-item">{line}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
