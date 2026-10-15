import React from 'react';
import * as PolarisIcons from '@shopify/polaris-icons';
import { SIRIUS_ICONS, ICON_ALIASES } from './sirius-icons';
import { SHOPIFY_REDESIGN_ICONS, type ShopifyIconEntry } from './shopify-icons';

type PolarisComponent = React.FunctionComponent<React.SVGProps<SVGSVGElement>>;

/** Mapping explicite pour les alias historiques SKS / français vers les noms d'icônes standard */
const ICON_NAME_MAP: Record<string, string> = {
  dashboard: 'home',
  accueil: 'home',
  commandes: 'order',
  produits: 'product',
  clients: 'person',
  promotions: 'discount',
  promo: 'discount',
  templates: 'theme-template',
  themes: 'theme-template',
  reglages: 'settings',
  paiements: 'payment',
  categories: 'collection',
  boutiques: 'store',
  utilisateurs: 'person',
  facturation: 'order-draft',
  inactivite: 'profile',
  recherche: 'search',
  cloche: 'notification',
  notifications: 'notification',
  ia: 'wand',
  trash: 'delete',
};

/**
 * Résout une icône directement issue du nouveau redesign officiel Shopify Admin (Polaris 2.0 CDN).
 */
export function resolveShopifyRedesignIcon(name: string): ShopifyIconEntry | undefined {
  if (!name) return undefined;

  // 1. Mapping explicite SKS
  const explicit = ICON_NAME_MAP[name] || ICON_NAME_MAP[name.toLowerCase()];
  if (explicit && SHOPIFY_REDESIGN_ICONS[explicit]) {
    return SHOPIFY_REDESIGN_ICONS[explicit];
  }

  // 2. Recherche directe
  if (SHOPIFY_REDESIGN_ICONS[name]) return SHOPIFY_REDESIGN_ICONS[name];
  const lower = name.toLowerCase();
  if (SHOPIFY_REDESIGN_ICONS[lower]) return SHOPIFY_REDESIGN_ICONS[lower];

  // 3. Via ICON_ALIASES
  const alias = ICON_ALIASES[name] || ICON_ALIASES[lower];
  if (alias && SHOPIFY_REDESIGN_ICONS[alias]) return SHOPIFY_REDESIGN_ICONS[alias];

  // 4. Kebab-case depuis PascalCase (ex: AlertCircleIcon -> alert-circle)
  const baseName = name.replace(/Icon$/, '');
  const kebab = baseName.replace(/[A-Z]/g, (letter, idx) => (idx > 0 ? '-' : '') + letter.toLowerCase());
  if (SHOPIFY_REDESIGN_ICONS[kebab]) return SHOPIFY_REDESIGN_ICONS[kebab];

  return undefined;
}

/**
 * Index dynamique de l'ensemble des icônes Polaris du package npm (fallback).
 */
const POLARIS_INDEX: Record<string, PolarisComponent> = {};

for (const [key, comp] of Object.entries(PolarisIcons)) {
  if (typeof comp === 'function' || (typeof comp === 'object' && comp !== null)) {
    const fn = comp as PolarisComponent;
    POLARIS_INDEX[key] = fn;
    POLARIS_INDEX[key.toLowerCase()] = fn;

    const baseName = key.replace(/Icon$/, '');
    POLARIS_INDEX[baseName] = fn;
    POLARIS_INDEX[baseName.toLowerCase()] = fn;

    const kebab = baseName.replace(/[A-Z]/g, (letter, idx) => (idx > 0 ? '-' : '') + letter.toLowerCase());
    POLARIS_INDEX[kebab] = fn;
  }
}

export function resolvePolarisIcon(name: string): PolarisComponent | undefined {
  if (!name) return undefined;
  if (POLARIS_INDEX[name]) return POLARIS_INDEX[name];
  if (POLARIS_INDEX[name.toLowerCase()]) return POLARIS_INDEX[name.toLowerCase()];
  const alias = ICON_ALIASES[name];
  if (alias && POLARIS_INDEX[alias]) return POLARIS_INDEX[alias];
  return undefined;
}

/** Nom d'une icone du jeu Sirius / Shopify */
export type IconName = string;

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name: IconName;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Composant Icon officiel Sirius UI intégrant les 651 icônes du nouveau dashboard marchand Shopify 2026.
 * - Priorité 1 : Vraies icônes du nouveau redesign Shopify Admin (0 0 16 16, trait moderne fin).
 * - Priorité 2 : Bibliothèque Polaris complète.
 * - Priorité 3 : Glyphes vectoriels historiques Sirius.
 */
export function Icon({ name, size = 20, className, style, ...props }: IconProps) {
  // 1. Recherche dans les nouvelles icônes du redesign Shopify
  const shopifyIcon = resolveShopifyRedesignIcon(name);
  if (shopifyIcon) {
    const isRedesign = shopifyIcon.isNewRedesign;
    return (
      <svg
        width={size}
        height={size}
        viewBox={shopifyIcon.viewBox}
        xmlns="http://www.w3.org/2000/svg"
        className={`sirius-icon ${isRedesign ? 'sirius-icon--shopify-redesign' : ''} ${className || ''}`.trim()}
        style={{
          display: 'inline-block',
          verticalAlign: 'middle',
          color: 'inherit',
          ...(isRedesign
            ? {
                fill: 'none',
                stroke: 'currentColor',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                strokeWidth: 1.5,
              }
            : {
                fill: 'currentColor',
              }),
          ...style,
        }}
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: shopifyIcon.inner }}
        {...props}
      />
    );
  }

  // 2. Fallback Polaris React Components
  const PolarisComp = resolvePolarisIcon(name);
  if (PolarisComp) {
    return (
      <PolarisComp
        width={size}
        height={size}
        className={className}
        style={{ fill: 'currentColor', ...style }}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  }

  // 3. Fallback glyphes vectoriels historiques
  const glyph = SIRIUS_ICONS[name] || SIRIUS_ICONS[ICON_ALIASES[name]];
  if (!glyph) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {glyph.map((pathData, idx) => (
        <path
          key={idx}
          d={pathData[0]}
          fillRule={pathData[1] === 1 ? 'evenodd' : undefined}
          clipRule={pathData[1] === 1 ? 'evenodd' : undefined}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

// Ré-export des icônes Polaris et de la base de données du redesign
export * as PolarisIcons from '@shopify/polaris-icons';
export * from '@shopify/polaris-icons';
export { SHOPIFY_REDESIGN_ICONS } from './shopify-icons';

export default Icon;
