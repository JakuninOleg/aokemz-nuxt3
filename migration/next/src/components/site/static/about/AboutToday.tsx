import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import Link from '@/components/site/PublicLink';
import { ABOUT_TODAY } from '@/lib/static-content/about';
import { OutlineIcon } from '../OutlineIcon';

export async function AboutToday() {
  const [copy, photo] = await Promise.all([editorial('about-editorial'), editorialPhoto('about-editorial', 'today')]);
  return (
    <section className="abt-today" aria-labelledby="about-today-title">
      <div className="abt-today__media">
        <img
          {...photoAttrs(photo, ABOUT_TODAY.image, ABOUT_TODAY.imageAlt, 1600, 1000, '(max-width: 767px) 100vw, 80vw')}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="abt-today__copy">
        <p className="ref-label">{ABOUT_TODAY.tag}</p>
        <h2 id="about-today-title" className="ref-title">
          {value(copy.today?.title, ABOUT_TODAY.title)}
        </h2>
        <p className="ref-body">{value(copy.today?.text, ABOUT_TODAY.lead)}</p>
        <ul className="abt-today__points">
          {ABOUT_TODAY.points.map((point) => (
            <li key={point.title}>
              <OutlineIcon name={point.icon} />
              <div>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </div>
            </li>
          ))}
        </ul>
        <Link className="abt-text-link" href="/production">
          Подробнее о заводе <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
