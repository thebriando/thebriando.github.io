import { site } from '@/data/site';

/** Absolute canonical URL for the current page, always with a trailing slash. */
export function canonicalUrl(url: URL, base: URL | undefined = undefined): string {
  return new URL(url.pathname, base ?? site.url).href;
}

/** Absolute URL of the build-time OG image for a given slug. */
export function ogImageUrl(slug: string, base: URL | undefined = undefined): string {
  return new URL(`/og/${slug}.png`, base ?? site.url).href;
}

/** schema.org Person, emitted once per page as JSON-LD. */
export function jsonLdPerson() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    worksFor: { '@type': 'Organization', name: site.company.name, url: site.company.url },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Seattle',
      addressRegion: 'WA',
      addressCountry: 'US',
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.school },
    sameAs: [site.github],
  };
}
