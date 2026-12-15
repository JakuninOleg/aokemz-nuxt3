'use client';

import { useFormFields } from '@payloadcms/ui';
import './oj-admin.scss';

type Props = {
  fieldPath: string;
  desktopPath?: string;
  fallbackSrc: string;
  dedicatedMobile?: boolean;
  description: string;
  isFile?: boolean;
};

export default function OJEditorialMedia({
  fieldPath, desktopPath, fallbackSrc, dedicatedMobile, description, isFile,
}: Props) {
  const selected = useFormFields(([fields]) => fields[fieldPath]?.value);
  const desktop = useFormFields(([fields]) => desktopPath ? fields[desktopPath]?.value : undefined);
  const inheritsDesktop = Boolean(desktopPath && desktop);
  return (
    <div className="oj-editorial-media">
      {!selected && (
        inheritsDesktop ? <p>Если отдельный кадр не выбран, на телефоне используется фото из основного поля выше.</p>
          : isFile ? <p><a href={fallbackSrc} target="_blank" rel="noopener noreferrer">Открыть файл, который сейчас на сайте</a></p>
          : <figure>
            <img src={fallbackSrc} alt="" width={300} height={180} loading="lazy" decoding="async" />
            <figcaption>{desktopPath && !dedicatedMobile ? 'На телефоне используется основной кадр' : 'Исходное фото сайта'}</figcaption>
          </figure>
      )}
      <p>{description}</p>
    </div>
  );
}
