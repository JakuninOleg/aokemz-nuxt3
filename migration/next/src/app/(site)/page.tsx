import type { Metadata } from 'next';
import { HomePage } from '@/components/site/home/HomePage';
import { pageMetadata } from '@/lib/static-content/page-seo';

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: 'Электрические машины для горнодобывающей техники | ОАО «КЭМЗ»',
  description:
    'Карпинский электромашиностроительный завод: двигатели и генераторы для ЭКГ, ЭШ, буровых установок и шахтного оборудования. Карпинск, с 1960 года.',
  path: '/',
});

export default function Page() {
  return <HomePage />;
}
