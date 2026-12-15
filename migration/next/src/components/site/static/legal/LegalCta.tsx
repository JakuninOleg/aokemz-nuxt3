import { editorial, editorialPhoto, value } from '@/lib/editorial-content';
import { LEGAL_CTA } from '@/lib/static-content/legal';
import { CtaBand } from '../CtaBand';

export async function LegalCta() {
  const [copy, replacement] = await Promise.all([editorial('legal-editorial'), editorialPhoto('legal-editorial', 'cta')]);
  return (
    <CtaBand
      title={value(copy.cta?.title, LEGAL_CTA.title)}
      lead={value(copy.cta?.text, LEGAL_CTA.lead)}
      image={LEGAL_CTA.image}
      imageAlt={LEGAL_CTA.imageAlt}
      replacement={replacement}
      buttonLabel={value(copy.cta?.caption, 'Связаться')}
      aside={LEGAL_CTA.aside}
      titleId="legal-cta-title"
    />
  );
}
