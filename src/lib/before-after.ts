import { BeforeAfter } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/placeholder-images";

export const beforeAfterData: BeforeAfter[] = [
  {
    id: "ba-1",
    title: "Teeth Whitening",
    beforeImage: getPlaceholderImage('before-after-whitening-before'),
    afterImage: getPlaceholderImage('before-after-whitening-after'),
  },
  {
    id: "ba-2",
    title: "Orthodontic Braces",
    beforeImage: getPlaceholderImage('before-after-braces-before'),
    afterImage: getPlaceholderImage('before-after-braces-after'),
  }
];
