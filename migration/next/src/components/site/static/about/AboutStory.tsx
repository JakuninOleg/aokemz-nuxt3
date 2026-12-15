import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import { ABOUT_STORY } from '@/lib/static-content/about';
import { Multiline } from '../multiline';

export async function AboutStory() {
  const [copy, main, archive, aerial] = await Promise.all([editorial('about-editorial'),
    editorialPhoto('about-editorial', 'story'), editorialPhoto('about-editorial', 'archive'), editorialPhoto('about-editorial', 'aerial')]);
  const [mainImage] = ABOUT_STORY.images;

  return (
    <section id="history" className="abt-story ref-container" aria-labelledby="about-story-title">
      <div className="abt-story__copy">
        <p className="ref-label">{ABOUT_STORY.tag}</p>
        <h2 id="about-story-title" className="ref-title">
          <Multiline text={value(copy.story?.title, ABOUT_STORY.title)} />
        </h2>
        {copy.story?.text?.trim() ? copy.story.text.trim().split(/\n+/).map((text, index) => (
          <p key={index} className="ref-body">{text}</p>
        )) : <>
          <p className="ref-body">{ABOUT_STORY.lead} {ABOUT_STORY.body[0]}</p>
          {ABOUT_STORY.body.slice(1).map(paragraph => <p key={paragraph} className="abt-story__p">{paragraph}</p>)}
        </>}
      </div>
      <div className="abt-story__media">
        <figure className="abt-story__main">
          <img
            {...photoAttrs(main, mainImage.src, mainImage.alt, 1200, 900, '(max-width: 767px) 100vw, 52vw')}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{value(copy.story?.caption, mainImage.caption)}</figcaption>
        </figure>
        <div className="abt-story__side">
          <div className="abt-story__archive">
            <figure>
              <img
                {...photoAttrs(archive, '/media/about/about-history-1960.webp', 'Историческая иллюстрация работы сборочного цеха', 1206, 1305, '(max-width: 767px) 50vw, 25vw')}
                loading="lazy"
              />
              <figcaption>{value(copy.archive?.caption, 'У истоков завода')}</figcaption>
            </figure>
            <div className="abt-story__lettering">
              Люди<br />Технологии<br />Развитие
              <em>
                Карпинск<br />КЭМЗ<br />1960
              </em>
            </div>
          </div>
          <figure>
            <img
              {...photoAttrs(aerial, '/media/about/about-history-aerial.webp', 'Иллюстрация промышленной площадки', 1536, 1024, '(max-width: 767px) 50vw, 25vw')}
              loading="lazy"
            />
            <figcaption>{value(copy.aerial?.caption, 'От мастерских к заводу')}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
