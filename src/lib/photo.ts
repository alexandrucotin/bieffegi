import type { PhotoField } from '@/content/types';

export type Photo = { src: string; alt: string };

/** Address and description of a photo, or null when the field is empty. */
export function toPhoto(photo: PhotoField): Photo | null {
  return photo && typeof photo === 'object' && photo.url ? { src: photo.url, alt: photo.alt } : null;
}
