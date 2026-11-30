'use client';

import React from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './badge.css';

export type SiriusBadgeTone =
  | 'neutral'
  | 'info'
  | 'success'
  | 'attention'
  | 'warning'
  | 'critical'
  | 'new'
  | 'magic'
  | 'read-only'
  | 'enabled'
  | 'subdued'
  | 'wave'
  | 'orange_money'
  | 'especes'
  | 'cash_on_delivery';

export type SiriusBadgePip = 'filled' | 'hollow' | 'slashed' | boolean;

export type SiriusBadgeProgress = 'complete' | 'almostComplete' | 'partiallyComplete' | 'incomplete';

/* Icônes d'avancement, reprises du design system Paper (« Avec progression ») :
   pointillés (pas commencé), moitié (en cours), trois quarts (presque fini),
   plein (terminé). Cadre 16x16, tracées en currentColor, donc à la couleur
   d'accent du ton. */
const TRAIT = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const POINTILLES = [
  'M8.978 1.827A6.25 6.25 0 0 1 10.641 2.336', 'M12.419 3.581A6.25 6.25 0 0 1 13.466 4.97',
  'M14.173 7.022A6.25 6.25 0 0 1 14.203 8.762', 'M13.569 10.837A6.25 6.25 0 0 1 12.571 12.262',
  'M10.837 13.569A6.25 6.25 0 0 1 9.193 14.135', 'M7.022 14.173A6.25 6.25 0 0 1 5.359 13.664',
  'M3.581 12.419A6.25 6.25 0 0 1 2.534 11.03', 'M1.827 8.978A6.25 6.25 0 0 1 1.797 7.238',
  'M2.431 5.163A6.25 6.25 0 0 1 3.429 3.738', 'M5.163 2.431A6.25 6.25 0 0 1 6.807 1.865',
];
function ProgressIcon({ progress }: { progress: SiriusBadgeProgress }) {
  return (
    <svg viewBox="-2 -2 20 20" width={16} height={16} aria-hidden="true" focusable="false">
      {progress === 'incomplete' && POINTILLES.map((d) => <path key={d} d={d} {...TRAIT} />)}
      {(progress === 'partiallyComplete' || progress === 'almostComplete') && <circle cx="8" cy="8" r="6.25" {...TRAIT} />}
      {progress === 'partiallyComplete' && <path d="M8 8L8 4.25A3.75 3.75 0 0 1 8 11.75Z" fill="currentColor" />}
      {progress === 'almostComplete' && <path d="M8 8L8 4.25A3.75 3.75 0 1 1 4.25 8Z" fill="currentColor" />}
      {progress === 'complete' && <circle cx="8" cy="8" r="6.875" fill="currentColor" />}
    </svg>
  );
}

/* Les étapes de livraison portent leur avancement d'office ; `progress` passé
   au badge reste prioritaire. */
const KIND_PROGRESS: Record<string, SiriusBadgeProgress> = {
  a_traiter: 'incomplete',
  en_preparation: 'partiallyComplete',
  expediee: 'almostComplete',
  livree: 'complete',
};

/* Ancienne prop `pip` : même idée, autres noms. */
const PIP_TO_PROGRESS: Record<string, SiriusBadgeProgress> = {
  filled: 'complete',
  true: 'complete',
  slashed: 'partiallyComplete',
  hollow: 'incomplete',
};

const LABELS: Record<string, string> = {
  payee: 'Payée',
  paid: 'Payée',
  en_attente: 'En attente',
  pending: 'En attente',
  created: 'Créée',
  echec: 'Échec',
  failed: 'Échec',
  annulee: 'Annulée',
  cancelled: 'Annulée',
  a_traiter: 'À traiter',
  en_preparation: 'En préparation',
  expediee: 'Expédiée',
  livree: 'Livrée',
  wave: 'Wave',
  orange_money: 'Orange Money',
  especes: 'À la livraison',
  cash_on_delivery: 'Espèces',
  starter: 'Starter',
  premium: 'Premium',
  custom: 'Custom',
  a_jour: 'À jour',
  retard: 'En retard',
  suspendu: 'Suspendu',
  actif: 'Actif',
  inactif: 'Inactif',
  published: 'En ligne',
  draft: 'Brouillon',
  outOfStock: 'Rupture',
  rupture: 'Rupture',
  epuise: 'Épuisé',
  featured: 'Vedette',
  expire: 'Expiré',
  due: 'À régler',
  en_retard: 'En retard',
  desactive: 'Désactivé',
  resilie: 'Résilié',
  gele: 'Gelé',
  gerant: 'Gérant',
  vendeur: 'Vendeur',
};

// Mappe un statut e-commerce vers son tone Sirius
function resolveTone(kind: string): SiriusBadgeTone {
  switch (kind) {
    case 'payee':
    case 'paid':
    case 'livree':
    case 'a_jour':
    case 'actif':
    case 'published':
      return 'success';
    case 'a_traiter':
    case 'en_attente':
    case 'pending':
    case 'created':
    case 'gele':
      return 'attention';
    case 'en_preparation':
      return 'warning';
    case 'retard':
    case 'en_retard':
    case 'due':
    case 'expire':
      return 'warning';
    case 'echec':
    case 'failed':
    case 'suspendu':
    case 'outOfStock':
    case 'rupture':
    case 'epuise':
    case 'resilie':
      return 'critical';
    case 'expediee':
    case 'featured':
      return 'info';
    case 'draft':
    case 'inactif':
    case 'desactive':
      return 'subdued';
    case 'wave':
      return 'wave';
    case 'orange_money':
      return 'orange_money';
    case 'especes':
    case 'cash_on_delivery':
      return 'especes';
    case 'annulee':
    case 'cancelled':
    default:
      return 'neutral';
  }
}

export interface SiriusBadgeProps {
  children?: React.ReactNode;
  kind?: string;
  tone?: SiriusBadgeTone;
  /** `strong` : fond plein, pour attirer l'oeil (info, success, warning, attention, critical) */
  variant?: 'subdued' | 'strong';
  /** `medium` (20px de haut, par défaut) ou `large` (24px) */
  size?: 'medium' | 'large';
  /** Icône d'avancement à gauche (pointillés, moitié, trois quarts, plein) */
  progress?: SiriusBadgeProgress;
  /** @deprecated Utiliser `progress`. filled = complete, slashed = partiallyComplete, hollow = incomplete */
  pip?: SiriusBadgePip;
  hasPip?: boolean; // rétrocompatibilité
  /** Icône à gauche : nom d'icône Sirius ou ReactNode */
  icon?: IconName | React.ReactNode;
  className?: string;
}

export function SiriusBadge({
  children,
  kind,
  tone,
  variant = 'subdued',
  size = 'medium',
  progress,
  pip,
  hasPip,
  icon,
  className = '',
}: SiriusBadgeProps) {
  const effectiveTone = tone ?? (kind ? resolveTone(kind) : 'neutral');
  const label = children ?? (kind ? LABELS[kind] ?? kind : '');
  const effectiveProgress =
    progress ?? (pip ? PIP_TO_PROGRESS[String(pip)] : hasPip ? 'complete' : kind ? KIND_PROGRESS[kind] : undefined);

  let prefix: React.ReactNode = null;
  if (effectiveProgress) {
    prefix = <ProgressIcon progress={effectiveProgress} />;
  } else if (icon) {
    prefix = typeof icon === 'string' ? <Icon name={icon as IconName} size={20} /> : icon;
  }

  return (
    <span
      className={[
        'sirius-badge',
        `sirius-badge--${effectiveTone}`,
        variant === 'strong' && 'sirius-badge--strong',
        size === 'large' && 'sirius-badge--large',
        prefix && 'sirius-badge--with-icon',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {prefix && (
        <span className={effectiveProgress ? 'sirius-badge__icon sirius-badge__icon--progress' : 'sirius-badge__icon'}>
          {prefix}
        </span>
      )}
      {label}
    </span>
  );
}
