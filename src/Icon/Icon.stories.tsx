import React, { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { ICON_ALIASES } from './sirius-icons';
import { SHOPIFY_REDESIGN_ICONS } from './shopify-icons';

const meta = {
  title: 'All Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { name: 'home', size: 20 },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

// Filtrage strict : uniquement les icônes en contours (zéro version filled)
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

function Galerie() {
  const [q, setQ] = useState('');
  const [filtre, setFiltre] = useState<Filtre>('nouvelles');
  const [copie, setCopie] = useState<string | null>(null);

  const liste = useMemo(() => {
    const base =
      filtre === 'nouvelles' ? SHOPIFY_NEW_OUTLINES
      : filtre === 'toutes' ? SHOPIFY_OUTLINES
      : filtre === 'alias' ? ALIAS_OUTLINES
      : SHOPIFY_NEW_OUTLINES;
    const t = q.trim().toLowerCase();
    return t ? base.filter((n) => n.includes(t)) : base;
  }, [q, filtre]);

  const copier = (nom: string) => {
    navigator.clipboard?.writeText(nom);
    setCopie(nom);
    setTimeout(() => setCopie((c) => (c === nom ? null : c)), 1200);
  };

  const onglet = (v: Filtre, texte: string) => (
    <button
      key={v}
      type="button"
      onClick={() => setFiltre(v)}
      aria-pressed={filtre === v}
      style={{
        padding: '6px 14px',
        fontSize: 13,
        cursor: 'pointer',
        borderRadius: 'var(--sirius-radius-sm, 6px)',
        border: '1px solid var(--sirius-border, #e1e3e5)',
        background: filtre === v ? 'var(--sirius-primary-surface, #e8f5e9)' : 'var(--sirius-surface, #ffffff)',
        color: filtre === v ? 'var(--sirius-primary, #008060)' : 'var(--sirius-text, #202223)',
        fontWeight: filtre === v ? 600 : 400,
        transition: 'all 0.15s ease',
      }}
    >
      {texte}
    </button>
  );

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher une icône (ex: home, order, product, search...)"
          aria-label="Chercher une icône"
          style={{
            flex: '1 1 240px',
            padding: '7px 12px',
            fontSize: 13,
            color: 'var(--sirius-text, #202223)',
            background: 'var(--sirius-surface, #ffffff)',
            border: '1px solid var(--sirius-border, #e1e3e5)',
            borderRadius: 'var(--sirius-radius-sm, 6px)',
          }}
        />
        {onglet('nouvelles', `✨ Redesign 2026 (${SHOPIFY_NEW_OUTLINES.length})`)}
        {onglet('toutes', `Toutes les contours (${SHOPIFY_OUTLINES.length})`)}
        {onglet('alias', `Alias SKS (${ALIAS_OUTLINES.length})`)}
      </div>

      <p style={{ margin: '0 0 16px', fontSize: 13, color: 'var(--sirius-text-subdued, #6d7175)' }}>
        {liste.length} icônes en contours purs. Rendu vectoriel net calé sur la grille (sans flou de sous-pixel).
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: 10,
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
              gap: 8,
              padding: '14px 8px',
              cursor: 'pointer',
              background: copie === nom ? 'var(--sirius-primary-surface, #e8f5e9)' : 'var(--sirius-surface, #ffffff)',
              border: `1px solid ${copie === nom ? 'var(--sirius-primary, #008060)' : 'var(--sirius-border, #e1e3e5)'}`,
              borderRadius: 'var(--sirius-radius-base, 8px)',
              color: 'var(--sirius-text, #202223)',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name={nom} size={20} />
            <span
              style={{
                fontSize: 11,
                lineHeight: 1.3,
                wordBreak: 'break-all',
                color: copie === nom ? 'var(--sirius-primary, #008060)' : 'var(--sirius-text-subdued, #6d7175)',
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

/**
 * Galerie complète des 555 icônes du dashboard marchand Shopify 2026 en contours stricts (zéro version pleine).
 */
export const Galerie_: Story = {
  name: 'Galerie Contours 2026',
  render: () => <Galerie />,
};

/**
 * Navigation du nouveau dashboard marchand en mode sombre (sidebar repliable).
 */
export const MenuLateralShopify: Story = {
  name: 'Navigation Marchand',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        maxWidth: 240,
        padding: 12,
        background: '#1a1a1a',
        borderRadius: 8,
        color: '#ffffff',
      }}
    >
      <div style={{ fontSize: 11, textTransform: 'uppercase', color: '#8c8c8c', letterSpacing: '0.05em', padding: '4px 8px' }}>
        Menu Marchand
      </div>
      {[
        ['home', 'Accueil'],
        ['order', 'Commandes'],
        ['product', 'Produits'],
        ['person', 'Clients'],
        ['discount', 'Promotions'],
        ['chart-vertical', 'Analyses'],
        ['theme-template', 'Boutique'],
        ['settings', 'Paramètres'],
      ].map(([icon, label]) => (
        <div
          key={icon}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 10px',
            borderRadius: 6,
            background: icon === 'home' ? 'rgba(255,255,255,0.1)' : 'transparent',
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          <Icon name={icon} size={18} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  ),
};

/** L'icône hérite de currentColor sans aucune couleur codée en dur. */
export const Couleurs: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      {[
        ['var(--sirius-text, #202223)', 'texte'],
        ['var(--sirius-primary, #008060)', 'primaire'],
        ['var(--sirius-critical, #d72c0d)', 'critique'],
        ['#00adef', 'wave'],
        ['#ff7900', 'orange money'],
      ].map(([c, l]) => (
        <span key={l} style={{ color: c, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <Icon name="order" size={20} />
          {l}
        </span>
      ))}
    </div>
  ),
};

/** Tailles calées sur la grille des pixels (16px, 20px, 24px, 32px) sans pixellisation. */
export const TaillesNetetes: Story = {
  name: 'Tailles & Netteté',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {[16, 20, 24, 32].map((s) => (
        <span key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontSize: 11, color: '#6d7175' }}>
          <Icon name="product" size={s} />
          {s}px
        </span>
      ))}
    </div>
  ),
};
