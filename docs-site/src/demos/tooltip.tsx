import React from 'react';
import { SiriusTooltip } from '@sirius/Tooltip/Tooltip';
import { SiriusButton } from '@sirius/Button/Button';
import { Icon } from '@sirius/Icon/Icon';

export default function TooltipDemo() {
  return (
    <div style={{ display: 'flex', gap: 40, alignItems: 'center', padding: '60px 16px', overflow: 'visible' }}>
      <SiriusTooltip content="Télécharger le fichier récapitulatif des commandes au format CSV" preferredPosition="above">
        <SiriusButton icon="export">Exporter les commandes</SiriusButton>
      </SiriusTooltip>

      <SiriusTooltip content="Statut de l'agrégateur de paiement : Service Wave 100% opérationnel" preferredPosition="below">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 14 }}>
          <Icon name="check-circle" size={16} tone="success" />
          <span>Passerelle connectée</span>
        </span>
      </SiriusTooltip>
    </div>
  );
}

