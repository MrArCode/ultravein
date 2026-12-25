import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

const BANNER_FOLDER: string = 'images/hero/';

/** Banner photos have a second file for phones, 1200px wide with "-1200" in the name. */
export function bannerPhotoUrl(config: ImageLoaderConfig): string {
  return config.width === 1200 && config.src.startsWith(BANNER_FOLDER)
    ? config.src.replace('.webp', '-1200.webp')
    : config.src;
}

/** For components with one banner photo; their image needs ngSrcset="1200w, 1600w". */
export const BANNER_PHOTO_LOADER: Provider = { provide: IMAGE_LOADER, useValue: bannerPhotoUrl };
