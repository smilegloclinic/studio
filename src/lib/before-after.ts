import { BeforeAfter } from "@/lib/types";
import { placeholderImages } from "@/lib/placeholder-images.json";

const whiteningBefore = placeholderImages.find(p => p.id === 'before-after-whitening-before');
const whiteningAfter = placeholderImages.find(p => p.id === 'before-after-whitening-after');
const bracesBefore = placeholderImages.find(p => p.id === 'before-after-braces-before');
const bracesAfter = placeholderImages.find(p => p.id === 'before-after-braces-after');

export const beforeAfterData: BeforeAfter[] = [
  {
    id: "ba-1",
    title: "Teeth Whitening",
    beforeImage: {
      imageUrl: whiteningBefore?.imageUrl || '',
      imageHint: whiteningBefore?.imageHint || 'discolored teeth'
    },
    afterImage: {
      imageUrl: whiteningAfter?.imageUrl || '',
      imageHint: whiteningAfter?.imageHint || 'white smile'
    }
  },
  {
    id: "ba-2",
    title: "Orthodontic Braces",
    beforeImage: {
      imageUrl: bracesBefore?.imageUrl || '',
      imageHint: bracesBefore?.imageHint || 'teeth braces'
    },
    afterImage: {
      imageUrl: bracesAfter?.imageUrl || '',
      imageHint: bracesAfter?.imageHint || 'straight smile'
    }
  }
];
