import { editorial, editorialPhoto, value } from '@/lib/editorial-content';
import { CATEGORY_CTA } from '@/lib/catalog-content';
import { CatalogCtaBand } from './CatalogCtaBand';

export async function CategoryCta() {
  const [copy, replacement] = await Promise.all([editorial('catalog-editorial'), editorialPhoto('catalog-editorial', 'categoryCta')]);
  return (
    <CatalogCtaBand
      className="category-cta"
      title={value(copy.categoryCta?.title, CATEGORY_CTA.title)}
      lead={value(copy.categoryCta?.text, CATEGORY_CTA.lead)}
      image={CATEGORY_CTA.image}
      imageAlt={CATEGORY_CTA.imageAlt}
      replacement={replacement}
      buttonLabel={value(copy.categoryCta?.caption, CATEGORY_CTA.button)}
      aside={CATEGORY_CTA.aside}
      titleId="category-cta-title"
    />
  );
}
