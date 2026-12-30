import { site } from '@/lib/site';

/* The list of pages for Google, at /sitemap.xml */
export default function sitemap() {
  return ['', '/treatments', '/results', '/about', '/contact', '/privacy', '/terms'].map((path) => ({ url: site.url + path }));
}
