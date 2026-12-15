import { editorial, editorialPhoto, value } from '@/lib/editorial-content';
import { DOCUMENTS_CTA } from '@/lib/static-content/documents';
import { CtaBand } from '../CtaBand';

export async function DocumentsCta() {
  const [copy, replacement] = await Promise.all([editorial('documents-editorial'), editorialPhoto('documents-editorial', 'cta')]);
  return (
    <CtaBand
      title={value(copy.cta?.title, DOCUMENTS_CTA.title)}
      lead={value(copy.cta?.text, DOCUMENTS_CTA.lead)}
      image={DOCUMENTS_CTA.image}
      imageAlt={DOCUMENTS_CTA.imageAlt}
      replacement={replacement}
      buttonLabel={value(copy.cta?.caption, DOCUMENTS_CTA.button)}
      aside={DOCUMENTS_CTA.aside}
      titleId="docs-cta-title"
    />
  );
}
