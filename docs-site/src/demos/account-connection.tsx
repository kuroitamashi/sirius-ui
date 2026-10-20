import React, { useState } from 'react';
import { SiriusAccountConnection } from '@sirius/AccountConnection';
import { SiriusBadge } from '@sirius/Badge/Badge';

export default function AccountConnectionDemo() {
  const [connected, setConnected] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SiriusAccountConnection
        accountName="Wave Business Sénégal"
        connected={connected}
        badge={
          connected ? (
            <SiriusBadge tone="wave">Actif</SiriusBadge>
          ) : (
            <SiriusBadge tone="subdued">Déconnecté</SiriusBadge>
          )
        }
        details={
          connected
            ? 'Connecté au compte marchand SN-883920. Règlements automatiques chaque jour ouvré à 18h.'
            : 'Aucun compte Wave lié. Vos clientes ne pourront pas payer via QR code ou numéro Wave.'
        }
        action={{
          text: connected ? 'Déconnecter' : 'Lier mon compte Wave',
          destructive: connected,
          onAction: () => setConnected(!connected),
        }}
        termsOfService={
          <p style={{ margin: 0, fontSize: 12, color: '#6d7175' }}>
            En connectant votre compte marchand, vous acceptez les conditions de service de Wave Digital Finance.
          </p>
        }
      />
    </div>
  );
}

