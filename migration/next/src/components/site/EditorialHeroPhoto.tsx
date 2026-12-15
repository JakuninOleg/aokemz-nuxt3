type Source = { srcSet: string; type?: string };
export type HeroPicture = {
  src: string; alt: string; width: number; height: number;
  desktop: Source; mobile: Source; mobileFallback?: Source;
  breakpoint: number;
};
export function EditorialHeroPhoto({ photo, className }: { photo: HeroPicture; className: string }) {
  // Identical candidates and media ranges for picture and preload. Explicit
  // preload remains responsive, with only one active range per viewport.
  const small = `(width <= ${photo.breakpoint}px)`;
  const large = `(width > ${photo.breakpoint}px)`;
  const preload = (source: Source, media: string) => source.srcSet.includes(' ')
    ? <link rel="preload" as="image" type={source.type} media={media} imageSrcSet={source.srcSet} imageSizes="100vw" fetchPriority="high" />
    : <link rel="preload" as="image" type={source.type} media={media} href={source.srcSet} fetchPriority="high" />;
  return <>
    {preload(photo.mobile, small)}
    {preload(photo.desktop, large)}
    <picture>
      <source media={small} type={photo.mobile.type} srcSet={photo.mobile.srcSet} sizes="100vw" />
      {photo.mobileFallback && <source media={small} type={photo.mobileFallback.type} srcSet={photo.mobileFallback.srcSet} sizes="100vw" />}
      <source media={large} type={photo.desktop.type} srcSet={photo.desktop.srcSet} sizes="100vw" />
      <img className={className} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} fetchPriority="high" decoding="async" />
    </picture>
  </>;
}
