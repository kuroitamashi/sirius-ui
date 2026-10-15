import React from 'react';
import * as PolarisIcons from '@shopify/polaris-icons';
import { SIRIUS_ICONS, ICON_ALIASES } from './sirius-icons';

type PolarisComponent = React.FunctionComponent<React.SVGProps<SVGSVGElement>>;

/** Mapping explicite pour les alias historiques SKS / français vers Polaris */
const POLARIS_EXPLICIT_MAP: Record<string, PolarisComponent> = {
  // Navigation principale
  dashboard: PolarisIcons.HomeIcon,
  home: PolarisIcons.HomeIcon,
  accueil: PolarisIcons.HomeIcon,
  commandes: PolarisIcons.OrderIcon,
  orders: PolarisIcons.OrderIcon,
  produits: PolarisIcons.ProductIcon,
  products: PolarisIcons.ProductIcon,
  clients: PolarisIcons.PersonIcon,
  customers: PolarisIcons.PersonIcon,
  promotions: PolarisIcons.DiscountIcon,
  discounts: PolarisIcons.DiscountIcon,
  promo: PolarisIcons.DiscountIcon,
  templates: PolarisIcons.ThemeTemplateIcon,
  themes: PolarisIcons.ThemeTemplateIcon,
  reglages: PolarisIcons.SettingsIcon,
  settings: PolarisIcons.SettingsIcon,
  paiements: PolarisIcons.PaymentFilledIcon || PolarisIcons.CreditCardIcon,
  categories: PolarisIcons.CollectionIcon,
  boutiques: PolarisIcons.StoreIcon,
  utilisateurs: PolarisIcons.PersonIcon,
  facturation: PolarisIcons.OrderDraftIcon,
  inactivite: PolarisIcons.ProfileIcon,

  // Contrôles & UI
  search: PolarisIcons.SearchIcon,
  recherche: PolarisIcons.SearchIcon,
  menu: PolarisIcons.MenuIcon,
  sidebar: PolarisIcons.LayoutSidebarLeftIcon,
  cloche: PolarisIcons.NotificationIcon,
  notifications: PolarisIcons.NotificationIcon,
  plus: PolarisIcons.PlusIcon,
  ia: PolarisIcons.WandIcon,
  delete: PolarisIcons.DeleteIcon,
  trash: PolarisIcons.DeleteIcon,
  edit: PolarisIcons.EditIcon,
  calendar: PolarisIcons.CalendarIcon,
  check: PolarisIcons.CheckIcon,
};

/**
 * Index dynamique de l'ensemble des 534+ icônes officielles Shopify Polaris.
 * Permet la résolution par :
 * - Nom direct du composant (ex: 'OrderIcon', 'ProductIcon')
 * - Nom sans suffixe (ex: 'Order', 'Product')
 * - Kebab-case (ex: 'alert-circle', 'arrows-in-horizontal', 'apps-filled')
 * - Minuscules (ex: 'order', 'product', 'home')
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

    // Convertit PascalCase en kebab-case (ex: AlertCircle -> alert-circle)
    const kebab = baseName.replace(/[A-Z]/g, (letter, idx) => (idx > 0 ? '-' : '') + letter.toLowerCase());
    POLARIS_INDEX[kebab] = fn;
  }
}

/**
 * Résout une icône Polaris à partir de son nom, d'un alias ou d'une variante.
 */
export function resolvePolarisIcon(name: string): PolarisComponent | undefined {
  if (!name) return undefined;

  // 1. Correspondance explicite (alias SKS / français prioritaires)
  if (POLARIS_EXPLICIT_MAP[name]) return POLARIS_EXPLICIT_MAP[name];

  const resolvedAlias = ICON_ALIASES[name];
  if (resolvedAlias && POLARIS_EXPLICIT_MAP[resolvedAlias]) {
    return POLARIS_EXPLICIT_MAP[resolvedAlias];
  }

  // 2. Recherche directe dans l'index Polaris global (nom exact ou minuscules)
  if (POLARIS_INDEX[name]) return POLARIS_INDEX[name];
  if (POLARIS_INDEX[name.toLowerCase()]) return POLARIS_INDEX[name.toLowerCase()];

  // 3. Recherche via l'alias Sirius dans l'index Polaris
  if (resolvedAlias) {
    if (POLARIS_INDEX[resolvedAlias]) return POLARIS_INDEX[resolvedAlias];
    if (POLARIS_INDEX[resolvedAlias.toLowerCase()]) return POLARIS_INDEX[resolvedAlias.toLowerCase()];
  }

  // 4. Recherche avec ajout du suffixe Icon
  if (!name.endsWith('Icon') && !name.endsWith('icon')) {
    const withIcon = `${name}Icon`;
    if (POLARIS_INDEX[withIcon]) return POLARIS_INDEX[withIcon];
    if (POLARIS_INDEX[withIcon.toLowerCase()]) return POLARIS_INDEX[withIcon.toLowerCase()];
  }

  return undefined;
}

/** Nom d'une icone du jeu Sirius / Polaris */
export type IconName = string;

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name: IconName;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Composant Icon officiel Sirius UI intégrant les 534+ icônes Shopify Polaris.
 * - viewBox: 0 0 20 20
 * - fill: "currentColor" (hérite des couleurs CSS, hover, états actifs et thèmes)
 * - Résolution dynamique de toutes les icônes Polaris + fallback fluide sur les glyphes Sirius UI.
 */
export function Icon({ name, size = 20, className, style, ...props }: IconProps) {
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

// Ré-export de l'ensemble des icônes individuelles et du namespace Polaris
export * as PolarisIcons from '@shopify/polaris-icons';
export * from '@shopify/polaris-icons';

export default Icon;
