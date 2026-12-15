import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import { ABOUT_QUALITY } from '@/lib/static-content/about';
import { ActionButton } from '../ActionButton';
import { EngineeringIcon } from '../EngineeringIcon';
import { Multiline } from '../multiline';

export async function AboutQuality() {
  const [copy, photo] = await Promise.all([editorial('about-editorial'), editorialPhoto('about-editorial', 'quality')]);
  return (
    <section className="abt-quality" aria-labelledby="about-quality-title">
      <div className="ref-container abt-quality__inner">
        <div className="abt-quality__card">
          <p className="ref-label">{ABOUT_QUALITY.tag}</p>
          <h2 id="about-quality-title" className="ref-title">
            <Multiline text={value(copy.quality?.title, ABOUT_QUALITY.title)} />
          </h2>
          <p>{value(copy.quality?.text, ABOUT_QUALITY.text)}</p>
          <ActionButton to={ABOUT_QUALITY.cta.to}>{ABOUT_QUALITY.cta.label}</ActionButton>
        </div>
        <img
          className="abt-quality__image"
          {...photoAttrs(photo, ABOUT_QUALITY.image, ABOUT_QUALITY.imageAlt, 1918, 820, '(max-width: 767px) 100vw, 80vw')}
          loading="lazy"
          decoding="async"
        />
        <ul className="abt-quality__points">
          {ABOUT_QUALITY.points.map((point) => (
            <li key={point.title}>
              <EngineeringIcon name={point.icon} />
              <span>{point.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
