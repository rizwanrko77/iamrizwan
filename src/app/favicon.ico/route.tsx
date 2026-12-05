import { ImageResponse } from 'next/og';
import { loadFonts, Monogram } from '@/lib/og';

/*
 * /favicon.ico: browsers and some crawlers request this address directly.
 * A 48×48 PNG wrapped in an .ico container (supported by all modern browsers).
 */
export const dynamic = 'force-static';

export async function GET() {
  const png = Buffer.from(
    await new ImageResponse(<Monogram size={48} />, { width: 48, height: 48, fonts: await loadFonts() }).arrayBuffer(),
  );

  // ICONDIR (6 bytes) + one ICONDIRENTRY (16 bytes), then the PNG data
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(48, 6); // width
  header.writeUInt8(48, 7); // height
  header.writeUInt8(0, 8); // no palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset

  return new Response(new Uint8Array(Buffer.concat([header, png])), {
    headers: { 'Content-Type': 'image/x-icon' },
  });
}
