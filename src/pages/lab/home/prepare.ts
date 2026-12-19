import type { AppSlug } from './apps';
import { file } from './files';
import { picture } from './media';

type Picture = { src: string; srcSet?: string; sizes?: string };

const poster = (name: string): Picture => ({ src: file(`film/${name}.webp`) });

/** What the first screen of each app shows. */
const FIRST: Record<AppSlug, () => Picture[]> = {
  lucid: () => [poster('collections')],
  homesketch: () => [picture('living-before'), picture('living-after')],
  'cosmo-papers': () => [poster('cosmo')],
  antenna: () => [poster('meadow')],
};

/** Holding on to the images keeps them decoded. */
const held: HTMLImageElement[] = [];

/** Loads and decodes the first pictures of an app. A missing picture never holds it up. */
export const prepare = (slug: AppSlug) =>
  Promise.all(
    FIRST[slug]().map(({ src, srcSet, sizes }) => {
      const image = new Image();
      // srcset and sizes first, or the browser fetches src as well.
      if (srcSet) Object.assign(image, { sizes, srcset: srcSet });
      image.src = src;
      held.push(image);
      return image.decode().catch(() => {});
    })
  );
