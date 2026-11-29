import manifest from './images.generated.json';
import { asset } from '../utils/paths';

export type ImageKey = Exclude<keyof typeof manifest, '__logo'>;

export interface ImageMeta {
  width: number;
  height: number;
  widths: number[];
  color: string;
}

export const IMAGES = manifest as Record<ImageKey | '__logo', ImageMeta>;

export const imageUrl = (key: ImageKey, width: number) => asset(`/images/${key}-${width}.webp`);

export const srcSet = (key: ImageKey) => IMAGES[key].widths.map((w) => `${imageUrl(key, w)} ${w}w`).join(', ');

/** Closest rendition at or above the requested width (falls back to the largest). */
export const bestUrl = (key: ImageKey, target = 1080) => {
  const ws = IMAGES[key].widths;
  return imageUrl(key, ws.find((w) => w >= target) ?? ws[ws.length - 1]);
};
