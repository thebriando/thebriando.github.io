import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/data/site';
import { getPublishedWork } from '@/lib/collections';
import { type OgInput, renderOg } from '@/lib/og';

export const getStaticPaths = (async () => {
  const work = await getPublishedWork();
  const pages: { params: { slug: string }; props: OgInput }[] = [
    {
      params: { slug: 'home' },
      props: {
        title: `${site.tagline} in ${site.location.replace(', WA', '')}.`,
        kicker: site.name,
      },
    },
    {
      params: { slug: 'work' },
      props: { title: 'Selected work, with the numbers attached.', kicker: 'Work' },
    },
    { params: { slug: 'now' }, props: { title: "What I'm doing now.", kicker: 'Now' } },
    { params: { slug: 'uses' }, props: { title: 'The tools I reach for.', kicker: 'Uses' } },
    ...work.map((entry) => ({
      params: { slug: `work/${entry.id}` },
      props: { title: entry.data.title, kicker: `Work · ${entry.data.company}` },
    })),
  ];
  return pages;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgInput);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
