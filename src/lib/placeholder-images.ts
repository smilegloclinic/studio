
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

const defaultImage: ImagePlaceholder = {
  id: 'default',
  description: 'Default placeholder image',
  imageUrl: 'https://picsum.photos/seed/placeholder/600/400',
  imageHint: 'placeholder image',
};

export function getPlaceholderImage(id: string): ImagePlaceholder {
  if (!id) {
    return defaultImage;
  }
  const image = placeholderImages.find(p => p.id === id);
  // This guarantees we always return a valid object, preventing the crash.
  return image || defaultImage;
}
