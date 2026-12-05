import { ImageResponse } from 'next/og';
import { loadFonts, Monogram } from '@/lib/og';

// /apple-icon.png: iPhone / iPad home-screen icon (iOS rounds the corners itself)
export const dynamic = 'force-static';

export async function GET() {
  return new ImageResponse(<Monogram size={180} rounded={false} />, { width: 180, height: 180, fonts: await loadFonts() });
}
