import React, { useMemo, useState } from 'react';
import { Icon } from '@sirius/Icon/Icon';
import { ICON_ALIASES } from '@sirius/Icon/sirius-icons';
import { SHOPIFY_REDESIGN_ICONS } from '@sirius/Icon/shopify-icons';

const SHOPIFY_OUTLINES = Object.keys(SHOPIFY_REDESIGN_ICONS)
  .filter((n) => !n.includes('filled'))
  .sort();

const SHOPIFY_NEW_OUTLINES = SHOPIFY_OUTLINES.filter(
  (n) => SHOPIFY_REDESIGN_ICONS[n]?.isNewRedesign
);

const ALIAS_OUTLINES = Object.keys(ICON_ALIASES)
  .filter((n) => !n.includes('filled'))
  .sort();

type Filtre = 'nouvelles' | 'toutes' | 'alias';

export default function IconGalleryDemo() {
  const [q, setQ] = useState('');
  const [filtre, setFiltre] = useState<Filtre>('nouvelles');
  const [copie, setCopie] = useState<string | null>(null);

  const liste = useMemo(() => {
    const base =
      filtre === 'nouvelles' ? SHOPIFY_NEW_OUTLINES
      : filtre === 'toutes' ? SHOPIFY_OUTLINES
      : ALIAS_OUTLINES;
    const t = q.trim().toLowerCase();
    return t ? base.filter((n) => n.includes(t)) : base;
  }, [q, filtre]);

  const copier = (nom: string) => {
    navigator.clipboard?.writeText(`<Icon name="${nom}" />`);
    setCopie(nom);
    setTimeout(() => setCopie((c) => (c === nom ? null : c)), 1200);
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher une icône (ex: home, order, product, search)..."
          style={{
            flex: '1 1 260px',
            padding: '9px 14px',
            fontSize: 14,
            border: '1px solid #232936',
            borderRadius: 6,
            outline: 'none',
            background: '#181d26',
            color: '#f0f3f6',
          }}
        />
        {(
          [
            ['nouvelles', `✨ Redesign 2026 (${SHOPIFY_NEW_OUTLINES.length})`],
            ['toutes', `Toutes les contours (${SHOPIFY_OUTLINES.length})`],
            ['alias', `Alias SKS (${ALIAS_OUTLINES.length})`],
          ] as const
        ).map(([v, label]) => (
          <button
            key={v}
            type="button"
            onClick={() => setFiltre(v)}
            style={{
              padding: '8px 16px',
              fontSize: 13,
              cursor: 'pointer',
              borderRadius: 6,
              border: `1px solid ${filtre === v ? '#10b981' : '#232936'}`,
              background: filtre === v ? '#142a22' : '#181d26',
              color: filtre === v ? '#34d399' : '#9aa1b0',
              fontWeight: filtre === v ? 600 : 400,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: 12,
        }}
      >
        {liste.map((nom) => (
          <button
            key={nom}
            type="button"
            onClick={() => copier(nom)}
            title={`Copier <Icon name="${nom}" />`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              padding: '16px 8px',
              cursor: 'pointer',
              background: copie === nom ? '#142a22' : '#181d26',
              border: `1px solid ${copie === nom ? '#10b981' : '#232936'}`,
              borderRadius: 8,
              transition: 'all 0.15s ease',
              color: copie === nom ? '#34d399' : '#e5e9f0',
            }}
          >
            <Icon name={nom} size={20} />
            <span
              style={{
                fontSize: 11,
                lineHeight: 1.3,
                wordBreak: 'break-all',
                color: copie === nom ? '#34d399' : '#8b94a5',
                fontWeight: copie === nom ? 600 : 400,
              }}
            >
              {copie === nom ? 'Copié !' : nom}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

