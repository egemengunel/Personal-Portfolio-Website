import { useEffect } from 'react';
import { SITE_URL, type Page } from '../data/pages';

const set = (selector: string, attribute: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value);

/**
 * Keeps the tab title and the tags in index.html in step with the page as the visitor
 * moves around. Link previews do not come from here: the build bakes those into the HTML.
 */
export function useDocumentMeta({ title, description, path }: Omit<Page, 'imageAlt'>) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', url);
    set('link[rel="canonical"]', 'href', url);
  }, [title, description, path]);
}
