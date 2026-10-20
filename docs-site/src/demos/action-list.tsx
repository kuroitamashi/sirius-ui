import React from 'react';
import { SiriusActionList } from '@sirius/ActionList';
import { SiriusBadge } from '@sirius/Badge/Badge';

export default function ActionListDemo() {
  return (
    <div style={{ maxWidth: 320, background: '#ffffff', border: '1px solid #e1e3e5', borderRadius: 8, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
      <SiriusActionList
        sections={[
          {
            title: 'Gestion de commande',
            items: [
              {
                content: 'Marquer comme payée',
                icon: 'check',
                onAction: () => alert('Payée'),
              },
              {
                content: 'Générer le reçu WhatsApp',
                icon: 'share',
                badge: <SiriusBadge tone="success">Nouveau</SiriusBadge>,
                onAction: () => alert('Reçu WhatsApp généré'),
              },
              {
                content: 'Imprimer le bordereau',
                icon: 'print',
                onAction: () => alert('Impression'),
              },
            ],
          },
          {
            title: 'Zone critique',
            items: [
              {
                content: 'Annuler la commande',
                destructive: true,
                icon: 'delete',
                helpText: 'Libère le stock réservé immédiatement',
                onAction: () => alert('Commande annulée'),
              },
            ],
          },
        ]}
      />
    </div>
  );
}

