import React from 'react';
import { SiriusMenu } from '@sirius/Menu/Menu';
import { SiriusButton } from '@sirius/Button/Button';
import { Icon } from '@sirius/Icon/Icon';

export default function MenuDemo() {
  return (
    <div style={{ padding: '24px 0', minHeight: 220, overflow: 'visible' }}>
      <p style={{ margin: '0 0 16px', fontSize: 13, color: '#6d7175' }}>
        Menu contextuel déroulant déclenché par un bouton :
      </p>

      <SiriusMenu
        trigger={
          <SiriusButton icon="more-horizontal" disclosure>
            Actions sur la commande
          </SiriusButton>
        }
        items={[
          {
            id: 'receipt',
            label: 'Envoyer le reçu WhatsApp',
            icon: <Icon name="share" size={16} />,
            onClick: () => alert('Reçu WhatsApp envoyé'),
          },
          {
            id: 'print',
            label: 'Imprimer la facture',
            icon: <Icon name="print" size={16} />,
            onClick: () => alert('Impression lancée'),
          },
          {
            id: 'cancel',
            label: 'Annuler la commande',
            destructive: true,
            icon: <Icon name="delete" size={16} />,
            onClick: () => alert('Commande annulée'),
          },
        ]}
      />
    </div>
  );
}

