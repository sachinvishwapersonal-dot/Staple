import { ImageResponse } from 'next/og';
import { HERO, SITE } from '@/config/site';

// Share preview for links to the site (WhatsApp, LinkedIn, X).
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FFD600',
          color: '#142B6F',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>
          Staple
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#142B6F', marginLeft: 6, marginTop: 14 }} />
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -4, maxWidth: 900 }}>
          {HERO.title}
        </div>
        <div style={{ display: 'flex', fontSize: 30, maxWidth: 900 }}>
          Omega-3 and magnesium for India. In development.
        </div>
      </div>
    ),
    size,
  );
}
