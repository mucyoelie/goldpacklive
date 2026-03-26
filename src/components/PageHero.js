import React from 'react';

// BG images per page — all from Unsplash (free, no auth needed)
const BG_IMAGES = {
  default:     'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1800&q=80',
  about:       'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  services:    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1800&q=80',
  products:    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1800&q=80',
  partnership: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1800&q=80',
  contact:     'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=80',
};

export default function PageHero({ label, title, subtitle, cta, bgKey = 'default' }) {
  const img = BG_IMAGES[bgKey] || BG_IMAGES.default;

  return (
    <section
      className="bg-section"
      style={{
        backgroundImage: `url("${img}")`,
        minHeight: 420,
        display: 'flex',
        alignItems: 'center',
        paddingTop: 140,
        paddingBottom: 96,
      }}
    >
      <div className="bg-overlay" />
      <div className="inner">
        <div style={{ maxWidth: 720, animation: 'fadeUp 0.5s ease both' }}>
          <div className="label on-img">{label}</div>
          <h1
            className="page-title on-img"
            style={{ fontSize: 'clamp(32px, 5.5vw, 58px)' }}
          >
            {title}
          </h1>
          <p
            className="subtitle on-img-muted"
            style={{ marginBottom: cta ? 36 : 0 }}
          >
            {subtitle}
          </p>
          {cta && (
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {cta}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
