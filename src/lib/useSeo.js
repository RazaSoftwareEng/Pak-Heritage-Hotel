import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absUrl, formatTitle, getPage, pageSchemas, DEFAULT_DESCRIPTION, DEFAULT_IMAGE } from '../data/seo';

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
};

// Har page ka title, description, canonical, Open Graph, Twitter aur JSON-LD.
// Default values src/data/seo.js se aati hain; noindex sirf 404 jaise pages ke liye.
export default function useSeo({ noindex = false, title: titleOverride } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = noindex ? null : getPage(pathname);
    const title = formatTitle(titleOverride ?? page?.title);
    const description = page?.description ?? DEFAULT_DESCRIPTION;
    const url = absUrl(page?.path ?? pathname);
    const image = page?.image ?? DEFAULT_IMAGE;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    if (noindex) document.head.querySelector('link[rel="canonical"]')?.remove();
    else setCanonical(url);

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:type', page?.type ?? 'website');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    document.head.querySelectorAll('script[data-page-schema]').forEach((s) => s.remove());
    pageSchemas(page).forEach((data) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.dataset.pageSchema = '';
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
    });
  }, [pathname, noindex, titleOverride]);
}
