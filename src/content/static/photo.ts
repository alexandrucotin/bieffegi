import type { Media } from '@/payload-types';

/** Photo stored in public/images, in the same shape as a photo uploaded to Payload. */
export function photo(filename: string, alt: string): Media {
  return { id: 0, alt, filename, url: `/images/${filename}`, createdAt: '', updatedAt: '' };
}
