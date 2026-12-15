import { photoAttrs } from '@/lib/editorial-content';
import type { PublicMedia } from '@/lib/public-content';
import { ActionButton } from '@/components/site/static/ActionButton';

type Props = {
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  replacement?: PublicMedia | null;
  buttonLabel: string;
  buttonTo?: string;
  aside?: readonly string[];
  titleId?: string;
  className?: string;
};

export function CatalogCtaBand({
  title,
  lead,
  image,
  imageAlt,
  replacement = null,
  buttonLabel,
  buttonTo = '/contacts',
  aside = [],
  titleId = 'ref-cta-title',
  className = '',
}: Props) {
  return (
    <section className={`ref-photo-cta ${className}`.trim()} aria-labelledby={titleId}>
      <img
        className="ref-photo-cta__image"
        {...photoAttrs(replacement, image, imageAlt, 2048, 700, '100vw')}
        loading="lazy"
        decoding="async"
      />
      <div className="ref-container ref-photo-cta__inner">
        <div className="ref-photo-cta__copy">
          <h2 id={titleId}>{title}</h2>
          <p>{lead}</p>
          <div className="ref-photo-cta__actions">
            <ActionButton to={buttonTo} onDark>
              {buttonLabel}
            </ActionButton>
          </div>
        </div>
        {aside.length > 0 && (
          <ul className="ref-photo-cta__aside" aria-hidden="true">
            {aside.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
