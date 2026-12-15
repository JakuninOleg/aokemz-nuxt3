import { editorial, editorialPhoto, value } from '@/lib/editorial-content';
import { NEWS_CTA } from '@/lib/news-content';
import { CatalogCtaBand } from '@/components/site/catalog/CatalogCtaBand';

export async function NewsCta() {
  const [copy, replacement] = await Promise.all([editorial('news-editorial'), editorialPhoto('news-editorial', 'cta')]);
  return (
    <CatalogCtaBand
      title={value(copy.cta?.title, NEWS_CTA.title)}
      lead={value(copy.cta?.text, NEWS_CTA.lead)}
      image={NEWS_CTA.image}
      imageAlt={NEWS_CTA.imageAlt}
      replacement={replacement}
      buttonLabel={value(copy.cta?.caption, NEWS_CTA.button)}
      aside={NEWS_CTA.aside}
      titleId="news-cta-title"
    />
  );
}
