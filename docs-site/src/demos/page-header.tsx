import React from 'react';
import { SiriusPageHeader } from '@sirius/PageHeader/PageHeader';
import { SiriusButton } from '@sirius/Button/Button';
import { SiriusBadge } from '@sirius/Badge/Badge';

export default function PageHeaderDemo() {
  return (
    <div style={{ background: '#ffffff', border: '1px solid #e1e3e5', borderRadius: 8, padding: '20px 24px' }}>
      <SiriusPageHeader
        icon="orders"
        breadcrumbs={[
          { label: 'Commandes', onClick: () => alert('Retour aux commandes') },
          { label: 'SN-2026-0842' },
        ]}
        title={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span>Commande #1042</span>
            <SiriusBadge tone="success">Payée</SiriusBadge>
            <SiriusBadge tone="wave">Wave</SiriusBadge>
          </span>
        }
        subtitle="Passée le 15 Octobre 2026 à 14:22 par Aïssatou Sow (Dakar)"
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            <SiriusButton onClick={() => alert('Dupliquer')}>Dupliquer</SiriusButton>
            <SiriusButton variant="primary" onClick={() => alert('Expédier')}>
              Expédier la commande
            </SiriusButton>
          </div>
        }
      />
    </div>
  );
}

