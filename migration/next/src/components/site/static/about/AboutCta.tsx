import { editorialPhoto, photoAttrs, editorial, value } from '@/lib/editorial-content';
import { ABOUT_CTA_COPY } from '@/lib/editorial-defaults';
import { Multiline } from '../multiline';
import { ActionButton } from '../ActionButton';

export async function AboutCta() {
  const [copy, photo] = await Promise.all([editorial('about-editorial'), editorialPhoto('about-editorial', 'cta')]);
  return (
    <section className={photo ? 'abt-cta abt-cta--custom' : 'abt-cta'} aria-labelledby="about-cta-title">
      {photo && <img className="abt-cta__image" {...photoAttrs(photo, '', '', 1600, 550, '100vw')} alt="" loading="lazy" decoding="async" />}
      <div className="ref-container abt-cta__inner">
        <div>
          <p className="abt-cta__label">Технический отдел</p>
          <h2 id="about-cta-title">
            <Multiline text={value(copy.cta?.title, ABOUT_CTA_COPY.title)} />
          </h2>
          <p className="abt-cta__lead">
            {value(copy.cta?.text, ABOUT_CTA_COPY.text)}
          </p>
        </div>
        <ActionButton className="abt-cta__action" to="/contacts" onDark>
          {value(copy.cta?.caption, ABOUT_CTA_COPY.caption)}
        </ActionButton>
        <p className="abt-cta__aside">
          Электрические машины
          <br />
          для карьерной техники
        </p>
      </div>
    </section>
  );
}
