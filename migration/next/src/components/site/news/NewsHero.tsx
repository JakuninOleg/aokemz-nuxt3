import { EditorialHeroPhoto } from '@/components/site/EditorialHeroPhoto';
import { editorial, value } from '@/lib/editorial-content';
import { resolveEditorialHero } from '@/lib/editorial-hero';
import Link from '@/components/site/PublicLink';
import { NEWS_HERO } from '@/lib/news-content';

export async function NewsHero() {
  const [copy, photo] = await Promise.all([editorial('news-editorial'), resolveEditorialHero('news-editorial', {
    src: NEWS_HERO.image, alt: NEWS_HERO.imageAlt, width: 1915, height: 821, breakpoint: 767,
    desktop: { srcSet: [640, 960, 1600].map(width => '/news/news-hero-delivery-' + width + '.webp ' + width + 'w').join(', ') },
    mobile: { srcSet: [640, 960, 1600].map(width => '/news/news-hero-delivery-' + width + '.webp ' + width + 'w').join(', ') },
  })]);
  return (
    <section className="news-hero internal-hero internal-hero--mobile-surface" aria-labelledby="news-title">
      <EditorialHeroPhoto photo={photo} className="news-hero__image internal-hero__image" />
      <div className="ref-container news-hero__content internal-hero__content">
        <nav className="news-hero__crumbs internal-hero__crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>Новости</span>
        </nav>
        <h1 id="news-title">{value(copy.hero?.title, NEWS_HERO.title)}</h1>
        <p className="news-hero__lead">{value(copy.hero?.text, NEWS_HERO.lead)}</p>
        <p className="news-hero__rail" aria-hidden="true">
          <span className="news-hero__rail-line" />
          <span className="news-hero__rail-text">
            {NEWS_HERO.rail.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
