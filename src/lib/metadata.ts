import type { Metadata } from 'next';
import { site } from './site';

/*
 * Full metadata for a page. Next.js replaces (rather than merges) the
 * openGraph and twitter objects from the layout when a page sets its own,
 * so every page gets the complete set here: title, description, canonical
 * URL, share image and X card.
 */

export const shareImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Rizwan: a working sales team in 90 days. Then it’s yours.',
  type: 'image/png',
};

export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'profile';
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'en_US',
      siteName: site.shortName,
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage.url],
    },
  };
}
