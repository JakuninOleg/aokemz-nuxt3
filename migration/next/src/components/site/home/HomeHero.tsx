import { editorial, value } from '@/lib/editorial-content';
import { editorialHero } from '@/lib/editorial-hero';
import { HOME_LEAD, HOME_TITLE } from '@/lib/editorial-fields';
import { EditorialHeroPhoto } from '../EditorialHeroPhoto';
import { Multiline } from '../static/multiline';
import { HOME_HERO_FACTS } from '@/lib/home-content';
import { HomeActionButton } from './HomeActionButton';
import { HomeEngineeringIcon } from './HomeEngineeringIcon';

export async function HomeHero() {
  const [copy, photo] = await Promise.all([editorial('home-editorial'), editorialHero('home-editorial')]);
  return (
    <>
      <section className="ref-hero" aria-labelledby="home-title">
        <EditorialHeroPhoto photo={photo} className="ref-hero__image" />
        <div className="ref-container ref-hero__content">
          <p className="ref-hero__eyebrow">
            С 1960 года <span>|</span> Карпинск
          </p>
          <h1 id="home-title"><Multiline text={value(copy.hero?.title, HOME_TITLE)} /></h1>
          <p className="ref-hero__description">{value(copy.hero?.text, HOME_LEAD)}</p>
          <div className="ref-hero__actions">
            <HomeActionButton href="/products" onDark>
              {value(copy.hero?.caption, 'Перейти в каталог')}
            </HomeActionButton>
          </div>
        </div>
      </section>
      <section className="ref-facts" aria-label="Оборудование и поставки">
        <div className="ref-container ref-facts__grid">
          {HOME_HERO_FACTS.map((fact) => (
            <div key={fact.value} className="ref-fact">
              <HomeEngineeringIcon name={fact.icon} />
              <div>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
