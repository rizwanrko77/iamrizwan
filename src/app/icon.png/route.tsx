import { ImageResponse } from 'next/og';
import { loadFonts, Monogram } from '@/lib/og';

// /icon.png: browser tab icon, generated at build time
export const dynamic = 'force-static';

export async function GET() {
  return new ImageResponse(<Monogram size={64} />, { width: 64, height: 64, fonts: await loadFonts() });
}
