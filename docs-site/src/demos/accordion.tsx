import React from 'react';
import { SiriusAccordion, SiriusAccordionItem } from '@sirius/Accordion/Accordion';
import { SiriusBadge } from '@sirius/Badge/Badge';

export default function AccordionDemo() {
  return (
    <SiriusAccordion>
      <SiriusAccordionItem
        id="item-1"
        title="Modes de livraison disponibles à Dakar"
        badge={<SiriusBadge tone="success">Actif</SiriusBadge>}
        defaultOpen
      >
        <p style={{ margin: '8px 0', fontSize: 14, color: '#4a4d50', lineHeight: 1.5 }}>
          Livraison express en 2h sur Dakar-Plateau, Almadies, Mermoz (2 500 FCFA).
          Livraison standard en 24h sur Banlieue et Rufisque (1 500 FCFA).
        </p>
      </SiriusAccordionItem>

      <SiriusAccordionItem
        id="item-2"
        title="Gestion des retours et remboursements"
        badge={<SiriusBadge tone="subdued">Politique standard</SiriusBadge>}
      >
        <p style={{ margin: '8px 0', fontSize: 14, color: '#4a4d50', lineHeight: 1.5 }}>
          Les retours sont acceptés sous 7 jours après réception si l’article n'a pas été porté
          et conserve son étiquette d'origine. Les remboursements sont émis sous 48h via le moyen
          de paiement d’origine.
        </p>
      </SiriusAccordionItem>

      <SiriusAccordionItem
        id="item-3"
        title="Intégration WhatsApp Business direct"
        badge={<SiriusBadge tone="wave">Connecté</SiriusBadge>}
      >
        <p style={{ margin: '8px 0', fontSize: 14, color: '#4a4d50', lineHeight: 1.5 }}>
          Chaque nouvelle commande génère un bon de commande pré-rempli envoyé directement
          au numéro WhatsApp du marchand pour validation manuelle.
        </p>
      </SiriusAccordionItem>
    </SiriusAccordion>
  );
}

