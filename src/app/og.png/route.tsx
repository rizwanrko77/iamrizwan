import { ImageResponse } from 'next/og';
import { loadFonts, shareSize, ShareCard } from '@/lib/og';

/*
 * /og.png: the share image shown when a link to the site is posted on
 * LinkedIn, X, WhatsApp, Slack… Generated once at build time.
 * (A route with a .png name rather than opengraph-image.tsx, because static
 * export would otherwise write the file without an extension.)
 */
export const dynamic = 'force-static';

export async function GET() {
  return new ImageResponse(await ShareCard(), { ...shareSize, fonts: await loadFonts() });
}
