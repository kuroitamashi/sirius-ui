import React from 'react';
import * as PolarisIcons from '@shopify/polaris-icons';
import { SIRIUS_ICONS, ICON_ALIASES } from './sirius-icons';
import { SHOPIFY_REDESIGN_ICONS, type ShopifyIconEntry } from './shopify-icons';
import './icon.css';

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
 * Résout une icône directement issue du nouveau redesign officiel Shopify Admin (contours uniquement).
 */
export function resolveShopifyRedesignIcon(name: string): ShopifyIconEntry | undefined {
  if (!name) return undefined;

  // On ignore explicitement les requêtes 'filled' pour n'utiliser que les contours
  const cleanName = name.replace(/-filled$/, '');

  // 1. Mapping explicite SKS
  const explicit = ICON_NAME_MAP[cleanName] || ICON_NAME_MAP[cleanName.toLowerCase()];
  if (explicit && SHOPIFY_REDESIGN_ICONS[explicit]) {
    return SHOPIFY_REDESIGN_ICONS[explicit];
  }

  // 2. Recherche directe
  if (SHOPIFY_REDESIGN_ICONS[cleanName]) return SHOPIFY_REDESIGN_ICONS[cleanName];
  const lower = cleanName.toLowerCase();
  if (SHOPIFY_REDESIGN_ICONS[lower]) return SHOPIFY_REDESIGN_ICONS[lower];

  // 3. Via ICON_ALIASES
  const alias = ICON_ALIASES[cleanName] || ICON_ALIASES[lower];
  if (alias && SHOPIFY_REDESIGN_ICONS[alias]) return SHOPIFY_REDESIGN_ICONS[alias];

  // 4. Kebab-case depuis PascalCase (ex: AlertCircleIcon -> alert-circle)
  const baseName = cleanName.replace(/Icon$/, '');
  const kebab = baseName.replace(/[A-Z]/g, (letter, idx) => (idx > 0 ? '-' : '') + letter.toLowerCase());
  if (SHOPIFY_REDESIGN_ICONS[kebab]) return SHOPIFY_REDESIGN_ICONS[kebab];

  return undefined;
}

/**
 * Index dynamique de l'ensemble des icônes Polaris du package npm (fallback contours).
 */
const POLARIS_INDEX: Record<string, PolarisComponent> = {};

for (const [key, comp] of Object.entries(PolarisIcons)) {
  if (typeof comp === 'function' || (typeof comp === 'object' && comp !== null)) {
    if (key.includes('Filled')) continue; // Exclusion des variantes pleines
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
  const clean = name.replace(/-filled$/, '');
  if (POLARIS_INDEX[clean]) return POLARIS_INDEX[clean];
  if (POLARIS_INDEX[clean.toLowerCase()]) return POLARIS_INDEX[clean.toLowerCase()];
  const alias = ICON_ALIASES[clean];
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
 * Composant Icon officiel Sirius UI (Contours uniquement).
 * - Résolution sur le nouveau Redesign officiel Shopify Admin (0 0 16 16, trait net vectoriel).
 * - Rendu vectoriel haute précision sans flou de sous-pixels (shape-rendering: geometricPrecision).
 * - Exclusion automatique des versions filled au profit des contours modernes.
 */
export function Icon({ name, size = 20, className, style, ...props }: IconProps) {
  // 1. Recherche dans les nouvelles icônes contours du redesign Shopify
  const shopifyIcon = resolveShopifyRedesignIcon(name);
  if (shopifyIcon) {
    const isRedesign = shopifyIcon.isNewRedesign;
    // Le redesign dessine sur 16 (ou 12), les tailles des appelants visent la
    // grille Polaris de 20 : on centre le dessin dans 20, size 20 donne 16 px.
    const grid = Number(shopifyIcon.viewBox.split(' ')[2]);
    const pad = (grid - 20) / 2;
    return (
      <svg
        width={size}
        height={size}
        viewBox={`${pad} ${pad} 20 20`}
        xmlns="http://www.w3.org/2000/svg"
        className={`sirius-icon ${isRedesign ? 'sirius-icon--shopify-redesign' : ''} ${className || ''}`.trim()}
        style={style}
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: shopifyIcon.inner }}
        {...props}
      />
    );
  }

  // 2. Fallback Polaris React Components (contours uniquement)
  const PolarisComp = resolvePolarisIcon(name);
  if (PolarisComp) {
    return (
      <PolarisComp
        width={size}
        height={size}
        className={`sirius-icon ${className || ''}`.trim()}
        style={{ fill: 'currentColor', ...style }}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  }

  // 3. Fallback glyphes vectoriels historiques (nettoyé des -filled)
  const cleanGlyphName = name.replace(/-filled$/, '');
  const glyph = SIRIUS_ICONS[cleanGlyphName] || SIRIUS_ICONS[ICON_ALIASES[cleanGlyphName]];
  if (!glyph) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sirius-icon ${className || ''}`.trim()}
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
