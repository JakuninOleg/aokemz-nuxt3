import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import Link from '@/components/site/PublicLink';
import { ABOUT_CAPABILITIES } from '@/lib/static-content/about';

export async function AboutCapabilities() {
  const copy = await editorial('about-editorial');
  const photos = await Promise.all(ABOUT_CAPABILITIES.map((_, i) => editorialPhoto('about-editorial', `capability${i + 1}`)));
  return (
    <section className="abt-caps ref-container" aria-labelledby="about-caps-title">
      <div className="abt-caps__head">
        <p className="ref-label">Возможности</p>
        <h2 id="about-caps-title" className="ref-title">
          Производственные возможности
        </h2>
        <Link className="abt-text-link" href="/production">
          Все возможности <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="abt-caps__grid">
        {ABOUT_CAPABILITIES.map((item, index) => (
          <li key={item.value}>
            <img
              {...photoAttrs(photos[index], item.image, item.alt, 1200, 800, '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw')}
              loading="lazy"
              decoding="async"
            />
            <div className="abt-caps__meta">
              <strong>
                {item.value}
                {item.unit ? <small> {item.unit}</small> : null}
              </strong>
              <span className="abt-caps__description">{value(copy[`capability${index + 1}`]?.text, item.text)}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
