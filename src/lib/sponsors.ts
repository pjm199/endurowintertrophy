import { getCollection, type CollectionEntry } from 'astro:content';
import { sponsorTiers } from '../content.config';
import type { UIKey } from '../i18n/ui';

export type Sponsor = CollectionEntry<'sponsors'>;
export type SponsorTier = (typeof sponsorTiers)[number];

/** Tiers that get a logo group, in order of prominence (main sponsor has its own components). */
export const partnerTiers = ['official', 'technical', 'supporting', 'sponsor'] as const satisfies readonly SponsorTier[];
export type PartnerTier = (typeof partnerTiers)[number];

export const tierLabel = (tier: SponsorTier): UIKey => `sponsor.${tier}` as UIKey;

export async function getSponsors(): Promise<Sponsor[]> {
  return (await getCollection('sponsors')).sort((a, b) => a.data.order - b.data.order);
}

export async function getMainSponsor(): Promise<Sponsor | undefined> {
  return (await getSponsors()).find((s) => s.data.tier === 'main');
}

/** Non-empty partner groups in tier order. */
export async function getPartnerGroups(): Promise<{ tier: PartnerTier; sponsors: Sponsor[] }[]> {
  const all = await getSponsors();
  return partnerTiers
    .map((tier) => ({ tier, sponsors: all.filter((s) => s.data.tier === tier) }))
    .filter((g) => g.sponsors.length > 0);
}

export async function getSuppliers(): Promise<Sponsor[]> {
  return (await getSponsors()).filter((s) => s.data.tier === 'supplier');
}

/**
 * Optical logo sizing: every logo in a tier gets roughly the same visual AREA,
 * so wide wordmarks and square badges carry similar weight. Aspect ratio is
 * always preserved (only width is set; height follows).
 */
const tierArea: Record<PartnerTier, number> = {
  official: 15000,
  technical: 11000,
  supporting: 7000,
  sponsor: 10000,
};
const tierMaxH: Record<PartnerTier, number> = { official: 110, technical: 90, supporting: 64, sponsor: 84 };

export function logoBox(
  logo: { width: number; height: number },
  tier: PartnerTier,
  scale = 1,
): { w: number; h: number } {
  const aspect = logo.width / logo.height;
  let h = Math.sqrt(tierArea[tier] / aspect) * scale;
  h = Math.min(h, tierMaxH[tier] * scale);
  return { w: Math.round(h * aspect), h: Math.round(h) };
}
