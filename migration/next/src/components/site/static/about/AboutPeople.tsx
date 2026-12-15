import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import Link from '@/components/site/PublicLink';
import { ABOUT_PEOPLE } from '@/lib/static-content/about';
import { Multiline } from '../multiline';

export async function AboutPeople() {
  const [copy, photo, background] = await Promise.all([
    editorial('about-editorial'), editorialPhoto('about-editorial', 'people'),
    editorialPhoto('about-editorial', 'peopleBackground'),
  ]);
  return (
    <section className="abt-people" aria-labelledby="about-people-title">
      <div className="abt-people__media">
        <img
          className="abt-people__image"
          {...photoAttrs(photo, ABOUT_PEOPLE.image, ABOUT_PEOPLE.imageAlt, 1600, 900, '(max-width: 767px) 100vw, 80vw')}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={background ? 'abt-people__panel abt-people__panel--custom' : 'abt-people__panel'}>
        {background && <img className="abt-people__background" {...photoAttrs(background, '', '', 960, 720, '(max-width: 767px) 100vw, 40vw')} alt="" loading="lazy" decoding="async" />}
        <p className="ref-label">{ABOUT_PEOPLE.tag}</p>
        <h2 id="about-people-title" className="ref-title">
          <Multiline text={value(copy.people?.title, ABOUT_PEOPLE.title)} />
        </h2>
        <p className="ref-body">{value(copy.people?.text, ABOUT_PEOPLE.text)}</p>
        <Link className="abt-text-link" href={ABOUT_PEOPLE.cta.to}>
          {ABOUT_PEOPLE.cta.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
