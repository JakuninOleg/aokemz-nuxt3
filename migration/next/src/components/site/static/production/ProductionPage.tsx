import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import { editorialHero } from '@/lib/editorial-hero';
import { EditorialHeroPhoto } from '../../EditorialHeroPhoto';
import Link from '@/components/site/PublicLink';
import {
  PRODUCTION_CAPABILITIES,
  PRODUCTION_CTA,
  PRODUCTION_GALLERY,
  PRODUCTION_HERO,
  PRODUCTION_QUALITY,
  PRODUCTION_STAGES,
} from '@/lib/static-content/production';
import { CtaBand } from '../CtaBand';
import { ProductionLineIcon } from '../ProductionLineIcon';

export async function ProductionPage() {
  const [copy, hero, stages, gallery, banner] = await Promise.all([
    editorial('production-editorial'), editorialHero('production-editorial'),
    Promise.all(PRODUCTION_STAGES.map((_, i) => editorialPhoto('production-editorial', `stage${i + 1}`))),
    Promise.all(PRODUCTION_GALLERY.map((_, i) => editorialPhoto('production-editorial', `gallery${i + 1}`))),
    editorialPhoto('production-editorial', 'cta'),
  ]);
  return (
    <main className="kemz-home kemz-production">
      <section
        className="production-hero internal-hero internal-hero--mobile-surface internal-hero--mobile-about"
        aria-labelledby="production-title"
      >
        <EditorialHeroPhoto photo={hero} className="production-hero__image internal-hero__image" />
        <div className="ref-container production-hero__content internal-hero__content">
          <nav className="production-hero__crumbs internal-hero__crumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <span>Производство</span>
          </nav>

          <h1 id="production-title">{value(copy.hero?.title, PRODUCTION_HERO.title)}</h1>
          <p className="production-hero__lead">{value(copy.hero?.text, PRODUCTION_HERO.lead)}</p>

          <p className="production-hero__rail" aria-hidden="true">
            <span className="production-hero__rail-line" />
            <span className="production-hero__rail-text">
              {PRODUCTION_HERO.rail.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </p>

          <ul className="production-hero__points" aria-label="Ориентиры производства">
            {PRODUCTION_HERO.points.map((point) => (
              <li key={point.title}>
                <ProductionLineIcon name={point.icon} />
                <span>{point.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="production-section ref-container" aria-labelledby="production-stages-title">
        <div className="production-section__head">
          <div>
            <h2 id="production-stages-title">{value(copy.stages?.title, 'Этапы производства')}</h2>
            <p>{value(copy.stages?.text, 'От конструкции до стенда: ключевые процессы площадки в Карпинске.')}</p>
          </div>
          <Link href="/products" className="production-link">
            Подробнее <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="production-stages">
          {PRODUCTION_STAGES.map((stage, index) => (
            <li key={stage.number}>
              <div className="production-stages__media">
                <img
                  {...photoAttrs(stages[index], stage.image, stage.alt, 800, 600, '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 24vw')}
                  loading="lazy"
                  decoding="async"
                />
                <strong>{stage.number}</strong>
              </div>
              <h3>{value(copy[`stage${index + 1}`]?.title, stage.title)}</h3>
              <p>{value(copy[`stage${index + 1}`]?.text, stage.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="production-section ref-container"
        aria-labelledby="production-capabilities-title"
      >
        <div className="production-inline-head">
          <h2 id="production-capabilities-title">Производственные возможности</h2>
          <Link href="/products" className="production-link">
            Подробнее <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="production-capabilities">
          {PRODUCTION_CAPABILITIES.map((item) => (
            <li key={item.value}>
              <ProductionLineIcon name={item.icon} />
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="production-section ref-container" aria-labelledby="production-gallery-title">
        <h2 id="production-gallery-title">Наше производство</h2>
        <div className="production-gallery">
          {PRODUCTION_GALLERY.map((item, index) => (
            <figure key={item.title} className={item.featured ? 'is-featured' : undefined}>
              <img
                {...photoAttrs(gallery[index], item.image, item.alt, 1200, 800, item.featured ? '(max-width: 767px) 100vw, 65vw' : '(max-width: 767px) 100vw, 34vw')}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{value(copy[`gallery${index + 1}`]?.caption, item.title)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="production-quality" aria-labelledby="quality-title">
        <div className="ref-container production-quality__grid">
          <div>
            <h2 id="quality-title">{value(copy.quality?.title, 'Контроль качества')}</h2>
            <p>
              {value(copy.quality?.text, 'Машины проходят электрические и механические испытания на стендах завода. Продукция соответствует требованиям ГОСТ и ТУ.')}
            </p>
          </div>
          <ul>
            {PRODUCTION_QUALITY.map((item) => (
              <li key={item.title}>
                <ProductionLineIcon name={item.icon} />
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={value(copy.cta?.title, PRODUCTION_CTA.title)}
        lead={value(copy.cta?.text, PRODUCTION_CTA.lead)}
        image={PRODUCTION_CTA.image}
        imageAlt={PRODUCTION_CTA.imageAlt}
        replacement={banner}
        buttonLabel={value(copy.cta?.caption, PRODUCTION_CTA.button)}
        aside={PRODUCTION_CTA.aside}
        titleId="production-cta-title"
      />
    </main>
  );
}
