import { APIError, type Field, type GlobalConfig } from 'payload';
import { editors } from '../access';
import { editorialChanged } from '../hooks/public-cache';
import { editorialPages, type EditorialPage, type SlotSpec } from '../lib/editorial-fields';
import { editorialDefaults, editorialTextKeys, type CopyKey } from '../lib/editorial-defaults';
import { isUsableImageVariant } from '../lib/media-policy';

const documentTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
function preview(clientProps: {
  fieldPath: string; fallbackSrc: string; description: string;
  desktopPath?: string; dedicatedMobile?: boolean; isFile?: boolean;
}) {
  return { Description: { path: '/components/cms/OJEditorialMedia', clientProps } };
}
const photo = (slug: EditorialPage, slot: string, name: 'image' | 'mobileImage', label: string, dimensions: string): Field => {
  const fallback = editorialDefaults[slug][slot];
  const mobile = name === 'mobileImage';
  return {
    name, label, type: 'upload', relationTo: 'media', displayPreview: true,
    filterOptions: { mimeType: { contains: 'image/' } },
    admin: { components: preview({
      fieldPath: slot + '.' + name,
      fallbackSrc: (mobile && fallback.mobileImage) || fallback.image!,
      desktopPath: mobile ? slot + '.image' : undefined,
      dedicatedMobile: mobile && Boolean(fallback.mobileImage),
      description: 'Ориентир: ' + dimensions + ' px (ширина × высота), не строго. Оставьте запас по краям. JPEG, PNG или WebP до 10 МБ. Укажите альтернативный текст в «Медиа».',
    }) },
  };
};
const copy = (name: CopyKey, label: string, maxLength: number): Field => {
  const base = { name, label, maxLength };
  return name === 'caption' ? { ...base, type: 'text' } : { ...base, type: 'textarea' };
};
function group(slug: EditorialPage, name: string, spec: SlotSpec): Field {
  const fields: Field[] = [];
  if (spec.title) fields.push(copy('title', 'Заголовок', 150));
  if (spec.text) fields.push(copy('text', 'Текст', 2500));
  if (spec.caption) fields.push(copy('caption', spec.file ? 'Подпись к файлу' : 'Подпись или текст кнопки', 150));
  if (spec.image) fields.push(photo(slug, name, 'image', 'Фотография', spec.dimensions ?? '1200 × 800'));
  if (spec.mobile) fields.push(photo(slug, name, 'mobileImage', 'Отдельный кадр для телефона (необязательно)', spec.mobileDimensions ?? '960 × 700'));
  if (spec.file) fields.push({ name: 'file', label: 'Файл для скачивания', type: 'upload', relationTo: 'media',
    filterOptions: { mimeType: { in: documentTypes } },
    admin: { components: preview({ fieldPath: name + '.file', fallbackSrc: editorialDefaults[slug][name].file!,
      isFile: true, description: 'PDF или DOCX до 20 МБ. Чтобы вернуть исходный файл, уберите замену.',
    }) },
  });
  return { name, label: spec.label, type: 'group', fields };
}
export const EditorialPages = (Object.keys(editorialPages) as EditorialPage[]).map((slug): GlobalConfig => {
  const { label, route, slots } = editorialPages[slug];
  return {
    slug, label, admin: { group: 'Страницы сайта', description: 'Здесь показано текущее содержимое страницы. Чтобы обновить сайт, измените нужный текст или выберите другое фото и нажмите «Сохранить».' },
    access: { read: editors, update: editors },
    hooks: {
      afterChange: [editorialChanged(route, slug === 'news-editorial' || slug === 'catalog-editorial')],
      afterRead: [({ doc, req }) => {
        if (!req.user) return doc;
        // Hydrate the editor form only. The public route retains its original line breaks,
        // structure and optimized assets when no CMS override exists.
        for (const [key, spec] of Object.entries(slots) as [string, SlotSpec][]) {
          for (const name of editorialTextKeys) {
            if (!spec[name] || doc[key]?.[name]?.trim()) continue;
            const initial = editorialDefaults[slug][key]?.[name];
            if (initial !== undefined) (doc[key] ??= {})[name] = initial;
          }
        }
        return doc;
      }],
      beforeChange: [async ({ data, originalDoc, req }) => {
        for (const [key, spec] of Object.entries(slots) as [string, SlotSpec][]) {
          for (const name of editorialTextKeys) {
            const entered = data[key]?.[name];
            if (spec[name] && typeof entered === 'string' &&
                !originalDoc?.[key]?.[name]?.trim() &&
                entered.trim() === editorialDefaults[slug][key]?.[name]?.trim()) {
              // Submitting a prefilled form must not create overrides for untouched copy.
              data[key][name] = null;
            }
          }
          for (const [name, enabled] of [['image', spec.image], ['mobileImage', spec.mobile], ['file', spec.file]] as const) {
            if (!enabled) continue;
            const value = data[key]?.[name];
            if (value == null) continue;
            const id = typeof value === 'object' ? value.id : value;
            const media = await req.payload.findByID({ collection: 'media', id, req, depth: 0, overrideAccess: false,
              select: { mimeType: true, alt: true, sizes: true } });
            if (name === 'file') {
              if (!media.mimeType || !documentTypes.includes(media.mimeType)) throw new APIError('Выберите PDF или DOCX.', 400);
              continue;
            }
            if (!media.mimeType?.startsWith('image/') || !isUsableImageVariant(media.sizes?.content)) {
              throw new APIError('Выберите фото с обработанными WebP-копиями. Документы для этого поля не подходят.', 400);
            }
            if (!media.alt?.trim()) throw new APIError('Заполните альтернативный текст фотографии в «Медиа».', 400);
          }
        }
        return data;
      }],
    },
    fields: Object.entries(slots).map(([name, spec]) => group(slug, name, spec)),
  };
});
