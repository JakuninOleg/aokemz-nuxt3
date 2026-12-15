import 'server-only';
import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { publicMedia, type PublicMedia } from './public-content';
import type { EditorialPage } from './editorial-fields';

type Slot = { title?: string | null; text?: string | null; caption?: string | null; image?: number | null; mobileImage?: number | null };
export const editorial = cache(async (slug: EditorialPage) =>
  (await (await getPayload({ config })).findGlobal({ slug, depth: 0, overrideAccess: true })) as unknown as Record<string, Slot | undefined>
);
export const value = (replacement: string | null | undefined, fallback: string) => replacement?.trim() || fallback;

async function optimized(id: number | null | undefined) {
  // The supported public media storage is S3. Files on a local disk remain
  // private; don't widen Media REST access or expose originals to make a preview.
  if (!id || !process.env.S3_BUCKET) return null;
  const item = await publicMedia(id);
  return item?.mimeType?.startsWith('image/') && item.srcSet ? item : null;
}

export const editorialPhoto = cache(async (slug: EditorialPage, key: string, mobile = false) => {
  const slot = (await editorial(slug))[key];
  return optimized(mobile ? slot?.mobileImage : slot?.image);
});

export function photoAttrs(item: PublicMedia | null, src: string, alt: string, width: number, height: number, sizes: string) {
  return item ? { src: item.url, srcSet: item.srcSet, sizes, width, height, alt: item.alt || alt }
    : { src, alt, width, height };
}
