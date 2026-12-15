import { editorial, value } from '@/lib/editorial-content';
import { editorialHero } from '@/lib/editorial-hero';
import { EditorialHeroPhoto } from '../../EditorialHeroPhoto';
import Link from '@/components/site/PublicLink';
import { ABOUT_HERO } from '@/lib/static-content/about';
import { ActionButton } from '../ActionButton';
import { Multiline } from '../multiline';

export async function AboutHero() {
  const [copy, photo] = await Promise.all([editorial('about-editorial'), editorialHero('about-editorial')]);
  return (
    <section className="abt-hero" aria-labelledby="about-title">
      <EditorialHeroPhoto photo={photo} className="abt-hero__image" />
      <div className="ref-container abt-hero__content">
        <nav className="abt-hero__crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>О заводе</span>
        </nav>
        <h1 id="about-title">
          <Multiline text={value(copy.hero?.title, ABOUT_HERO.title)} />
        </h1>
        <p className="abt-hero__lead">{value(copy.hero?.text, ABOUT_HERO.lead)}</p>
        <div className="abt-hero__actions">
          <ActionButton to="/products">Каталог</ActionButton>
        </div>
      </div>
      <p className="abt-hero__aside">
        Надёжное<br />оборудование<br />для ваших<br />задач
      </p>
    </section>
  );
}
