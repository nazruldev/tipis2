import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/seo';

export const alt = `${SITE.name} — Toko minuman alkohol original Jakarta`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0A0A',
          padding: '64px 72px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            color: '#C5A059',
            fontSize: 28,
            letterSpacing: 8,
            textTransform: 'uppercase',
          }}
        >
          21+  ·  ORIGINAL  ·  JAKARTA
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#E5E5E5', fontSize: 72, lineHeight: 1, letterSpacing: -2 }}>
            tipis<span style={{ color: '#C5A059' }}>2</span>
          </div>
          <div style={{ color: '#C5A059', fontSize: 36, marginTop: 18 }}>
            Toko Minuman Alkohol Original
          </div>
          <div style={{ color: '#A3A3A3', fontSize: 26, marginTop: 12 }}>
            Whiskey · Vodka · Wine · Gin · Bir · Soju
          </div>
        </div>
        <div style={{ color: '#737373', fontSize: 22 }}>Pengiriman dingin se-Indonesia</div>
      </div>
    ),
    { ...size },
  );
}
