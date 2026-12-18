/**
 * Every picture and film, by its path inside ./media. Going through Vite gives each
 * one a fingerprinted address, so browsers may keep it forever.
 */
const urls = import.meta.glob<string>('./media/**/*.{webp,mp4}', { eager: true, as: 'url' });

export function file(path: string) {
  const url = urls[`./media/${path}`];
  if (!url) throw new Error(`No media file at ${path}`);
  return url;
}
