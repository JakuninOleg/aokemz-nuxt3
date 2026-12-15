import { APIError, type Field, type GlobalConfig } from 'payload';
import { editors } from '../access';
import { editorialChanged } from '../hooks/public-cache';
import { editorialPages, type EditorialPage, type SlotSpec } from '../lib/editorial-fields';
import { isUsableImageVariant } from '../lib/media-policy';

const photo = (name: 'image' | 'mobileImage', label: string): Field => ({
  name, label, type: 'upload', relationTo: 'media',
  filterOptions: { mimeType: { contains: 'image/' } },
  admin: { description: 'JPEG, PNG или WebP до 10 МБ. Для сайта будут созданы WebP разных размеров. Заполните альтернативный текст в «Медиа».' },
});
const copy = (name: 'title' | 'text' | 'caption', label: string, maxLength: number): Field => {
  const base = { name, label, maxLength, admin: { description: 'Пустое поле оставляет текущий текст сайта.' } };
  return name === 'caption' ? { ...base, type: 'text' } : { ...base, type: 'textarea' };
};
function group(name: string, spec: SlotSpec): Field {
  const fields: Field[] = [];
  if (spec.title) fields.push(copy('title', 'Заголовок', 150));
  if (spec.text) fields.push(copy('text', 'Текст', 2500));
  if (spec.caption) fields.push(copy('caption', 'Подпись или текст кнопки', 150));
  if (spec.image) fields.push(photo('image', 'Фотография'));
  if (spec.mobile) fields.push(photo('mobileImage', 'Отдельный кадр для телефона (необязательно)'));
  return { name, label: spec.label, type: 'group', fields };
}
export const EditorialPages = (Object.keys(editorialPages) as EditorialPage[]).map((slug): GlobalConfig => {
  const { label, route, slots } = editorialPages[slug];
  return {
    slug, label, admin: { group: 'Страницы сайта', description: 'Сохранение обновляет публичную страницу. Пустое поле оставляет текущий контент.' },
    access: { read: editors, update: editors },
    hooks: {
      afterChange: [editorialChanged(route)],
      beforeChange: [async ({ data, req }) => {
        for (const [key, spec] of Object.entries(slots) as [string, SlotSpec][]) {
          for (const name of ['image', 'mobileImage'] as const) {
            if (!(name === 'image' ? spec.image : spec.mobile)) continue;
            const value = data[key]?.[name];
            if (value == null) continue;
            const id = typeof value === 'object' ? value.id : value;
            const media = await req.payload.findByID({ collection: 'media', id, req, depth: 0, overrideAccess: false,
              select: { mimeType: true, alt: true, sizes: true } });
            if (!media.mimeType?.startsWith('image/') || !isUsableImageVariant(media.sizes?.content)) {
              throw new APIError('Выберите фото с обработанными WebP-копиями. Документы для этого поля не подходят.', 400);
            }
            if (!media.alt?.trim()) throw new APIError('Заполните альтернативный текст фотографии в «Медиа».', 400);
          }
        }
        return data;
      }],
    },
    fields: Object.entries(slots).map(([name, spec]) => group(name, spec)),
  };
});
