/*
 * Shared drawing code for the generated share image (Open Graph / X) and
 * the site icons. Runs only at build time; uses the site's own fonts and
 * colours so the images match the design.
 */

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const colors = {
  paper: '#FAF8F3',
  paperSide: '#F1EEE6',
  ink: '#141413',
  inkSoft: '#46443E',
  inkMuted: '#6F6B63',
  line: '#E2DDD2',
  accent: '#E5532D',
  accentInk: '#B23A16',
};

const font = (file: string) => readFile(join(process.cwd(), 'assets/fonts', file));

export async function loadFonts() {
  const [serif, serifItalic, sans500, sans600, mono] = await Promise.all([
    font('instrument-serif-latin-400-normal.woff'),
    font('instrument-serif-latin-400-italic.woff'),
    font('inter-latin-500-normal.woff'),
    font('inter-latin-600-normal.woff'),
    font('jetbrains-mono-latin-500-normal.woff'),
  ]);
  return [
    { name: 'Serif', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'Serif', data: serifItalic, weight: 400 as const, style: 'italic' as const },
    { name: 'Sans', data: sans500, weight: 500 as const, style: 'normal' as const },
    { name: 'Sans', data: sans600, weight: 600 as const, style: 'normal' as const },
    { name: 'Mono', data: mono, weight: 500 as const, style: 'normal' as const },
  ];
}

async function portrait() {
  const data = await readFile(join(process.cwd(), 'public/images/rizwan-portrait.jpg'), 'base64');
  return `data:image/jpeg;base64,${data}`;
}

export const shareSize = { width: 1200, height: 630 };
export const shareAlt = 'Rizwan: a working sales team in 90 days. Then it’s yours.';

/** The 1200×630 share card shown when a link to the site is posted. */
export async function ShareCard() {
  const photo = await portrait();

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: colors.paper,
        fontFamily: 'Sans',
      }}
    >
      {/* Left: the "sidebar" with the portrait, echoing the site layout */}
      <div
        style={{
          width: 380,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          background: colors.paperSide,
          borderRight: `2px solid ${colors.line}`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          width={224}
          height={280}
          alt=""
          style={{ borderRadius: 28, border: `2px solid ${colors.line}`, objectFit: 'cover' }}
        />
        <div style={{ display: 'flex', fontFamily: 'Serif', fontSize: 60, color: colors.ink, lineHeight: 1 }}>
          Rizwan
        </div>
      </div>

      {/* Right: the offer */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 80px 0 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 34 }}>
          <div style={{ width: 12, height: 12, background: colors.accent }} />
          <div style={{ display: 'flex', fontFamily: 'Mono', fontSize: 22, letterSpacing: 2.5, color: colors.accentInk }}>
            FOR FOUNDERS WITH A PRODUCT
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Serif',
            fontSize: 78,
            lineHeight: 1.02,
            color: colors.ink,
            letterSpacing: -0.5,
          }}
        >
          <div style={{ display: 'flex' }}>A working sales team</div>
          <div style={{ display: 'flex' }}>in 90 days.</div>
          <div style={{ display: 'flex', fontStyle: 'italic', color: colors.accentInk }}>Then it’s yours.</div>
        </div>

        <div style={{ width: 64, height: 3, background: colors.accent, margin: '40px 0 26px' }} />

        <div style={{ display: 'flex', fontSize: 28, fontWeight: 600, color: colors.ink }}>iamrizwan.com</div>
      </div>
    </div>
  );
}

/** Square "R" monogram used for the favicon and Apple touch icon. */
export function Monogram({ size, rounded = true }: { size: number; rounded?: boolean }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: colors.ink,
        borderRadius: rounded ? size * 0.22 : 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontFamily: 'Serif',
          fontSize: size * 0.78,
          lineHeight: 1,
          color: colors.paper,
          marginTop: size * 0.06,
        }}
      >
        R
      </div>
      <div
        style={{
          position: 'absolute',
          right: size * 0.17,
          bottom: size * 0.2,
          width: size * 0.12,
          height: size * 0.12,
          background: colors.accent,
        }}
      />
    </div>
  );
}
