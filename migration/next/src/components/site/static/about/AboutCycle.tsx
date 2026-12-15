import { editorial, editorialPhoto, photoAttrs, value } from '@/lib/editorial-content';
import Link from '@/components/site/PublicLink';
import { ABOUT_CYCLE, ABOUT_CYCLE_MEDIA } from '@/lib/static-content/about';

export async function AboutCycle() {
  const [copy, photo] = await Promise.all([editorial('about-editorial'), editorialPhoto('about-editorial', 'cycle')]);
  return (
    <section className="abt-cycle" aria-labelledby="about-cycle-title">
      <div className="abt-cycle__inner">
        <div className="ref-container abt-cycle__head">
          <p className="ref-label">Производство</p>
          <h2 id="about-cycle-title" className="ref-title">
            {value(copy.cycle?.title, 'Полный цикл на одной площадке')}
          </h2>
          <p className="ref-body">{copy.cycle?.text?.trim() || <>Все ключевые этапы, от разработки до испытаний, выполняются на территории завода.<br />Контролируем качество на каждом шаге и отвечаем за результат перед заказчиком.</>}</p>
          <Link className="abt-text-link" href="/production">
            Как мы работаем <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="abt-cycle__visual">
          <img
            className="abt-cycle__shaft"
            {...photoAttrs(photo, ABOUT_CYCLE_MEDIA.image, ABOUT_CYCLE_MEDIA.imageAlt, 2172, 724, '(max-width: 767px) 100vw, 80vw')}
            loading="lazy"
            decoding="async"
          />
        </div>
        <ol className="ref-container abt-cycle__steps" aria-label="Этапы производства">
          {ABOUT_CYCLE.map((step) => (
            <li key={step.icon}>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
