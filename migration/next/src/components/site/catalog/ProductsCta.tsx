import { editorial, editorialPhoto, value } from '@/lib/editorial-content';
import { PRODUCTS_CTA } from '@/lib/catalog-content';
import { CatalogCtaBand } from './CatalogCtaBand';

export async function ProductsCta() {
  const [copy, replacement] = await Promise.all([editorial('catalog-editorial'), editorialPhoto('catalog-editorial', 'cta')]);
  return (
    <CatalogCtaBand
      className="catalog-cta"
      title={value(copy.cta?.title, PRODUCTS_CTA.title)}
      lead={value(copy.cta?.text, PRODUCTS_CTA.lead)}
      image={PRODUCTS_CTA.image}
      imageAlt={PRODUCTS_CTA.imageAlt}
      replacement={replacement}
      buttonLabel={value(copy.cta?.caption, PRODUCTS_CTA.button)}
      titleId="products-cta-title"
    />
  );
}
