import 'server-only';
import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import { publicMedia, type PublicMedia } from './public-content';
import type { EditorialPage } from './editorial-fields';

type Slot = { title?: string | null; text?: string | null; caption?: string | null; image?: number | null; mobileImage?: number | null; file?: number | null };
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

export const editorialFile = cache(async (slug: EditorialPage, key: string) => {
  const id = (await editorial(slug))[key]?.file;
  if (!id || !process.env.S3_BUCKET) return null;
  const item = await publicMedia(id);
  return item && ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(item.mimeType || '') ? item : null;
});

export function photoAttrs(item: PublicMedia | null, src: string, alt: string, width: number, height: number, sizes: string, srcSet?: string) {
  return item ? { src: item.url, srcSet: item.srcSet, sizes, width, height, alt: item.alt || alt }
    : { src, alt, width, height, srcSet, sizes: srcSet ? sizes : undefined };
}
