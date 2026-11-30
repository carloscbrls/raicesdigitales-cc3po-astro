import { getCollection } from 'astro:content';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export async function GET(context) {
  const posts = (await getCollection('historias')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const items = posts
    .map(
      (p) =>
        `<item><title>${esc(p.data.title)}</title><link>${context.site}historias/${p.id}/</link>` +
        `<guid isPermaLink="true">${context.site}historias/${p.id}/</guid>` +
        `<pubDate>${p.data.pubDate.toUTCString()}</pubDate>` +
        `<description>${esc(p.data.description)}</description></item>`,
    )
    .join('');
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>Raíces Digitales — Historias</title>` +
    `<link>${context.site}historias/</link>` +
    `<atom:link href="${context.site}historias/rss.xml" rel="self" type="application/rss+xml" />` +
    `<description>Historias de la comunidad — mentoría, tecnología y fe en el Central Valley. Cada historia se publica con su versión en audio.</description>` +
    `<language>es-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
