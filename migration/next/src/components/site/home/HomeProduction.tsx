import { editorialPhoto, photoAttrs, editorial, value } from '@/lib/editorial-content';
import { HOME_ENGINEERING_COPY } from '@/lib/editorial-defaults';
import { Multiline } from '../static/multiline';
import { HOME_PRODUCTION_STAGES } from '@/lib/home-content';
import { HomeActionButton } from './HomeActionButton';
import { HomeEngineeringIcon } from './HomeEngineeringIcon';

export async function HomeProduction() {
  const [copy, photo] = await Promise.all([editorial('home-editorial'), editorialPhoto('home-editorial', 'engineering')]);
  return (
    <section className="ref-production ref-container" aria-labelledby="production-title">
      <div className="ref-production__copy">
        <p className="ref-label">Производство</p>
        <h2 id="production-title" className="ref-title">
          <Multiline text={value(copy.engineering?.title, HOME_ENGINEERING_COPY.title)} />
        </h2>
        <p className="ref-body">
          {value(copy.engineering?.text, HOME_ENGINEERING_COPY.text)}
        </p>
        <HomeActionButton href="/production">{value(copy.engineering?.caption, HOME_ENGINEERING_COPY.caption)}</HomeActionButton>
      </div>
      <picture>
        {!photo && <source
          media="(max-width: 900px)"
          srcSet="/media/generated/production-steel-rotor-v1-720.webp"
        />}
        <img
          className="ref-production__image"
          {...photoAttrs(photo, '/media/generated/production-steel-rotor-v1.webp', 'Стальной ротор электрической машины в цехе, промышленная иллюстрация', 1200, 800, '(max-width: 900px) 100vw, 60vw')}
          loading="lazy"
        />
      </picture>
      <ol className="ref-production__stages">
        {HOME_PRODUCTION_STAGES.map((stage) => (
          <li key={stage.icon}>
            <HomeEngineeringIcon name={stage.icon} />
            <span>{stage.title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
