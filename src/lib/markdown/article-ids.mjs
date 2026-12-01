/**
 * Satteri (Astro 7 Markdown engine) HAST visitor plugin.
 * Gives regulation headings short, stable anchors:
 *   "Art. 8 – Equipaggiamento" → #art-8,  "8.3 – Vestiario…" → #art-8-3
 * Astro's own heading-ids plugin runs afterwards and keeps ids that already exist.
 */
export default function articleIds() {
  return {
    name: 'ewt-article-ids',
    element: {
      filter: ['h2', 'h3'],
      visit(node, ctx) {
        const t = ctx.textContent(node).trim();
        const art = t.match(/^Art\.\s*(\d+)/i);
        const sub = t.match(/^(\d+)\.(\d+)\s/);
        if (art) ctx.setProperty(node, 'id', `art-${art[1]}`);
        else if (sub) ctx.setProperty(node, 'id', `art-${sub[1]}-${sub[2]}`);
      },
    },
  };
}
