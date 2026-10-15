import React from 'react';
import { SiriusDivider } from '@sirius/Divider/Divider';

export default function DividerDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 14 }}>Section supérieure (Détails du marchand)</p>
        <SiriusDivider />
        <p style={{ margin: '12px 0 0', fontSize: 14 }}>Section inférieure (Coordonnées bancaires & Wave)</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', height: 40, gap: 16 }}>
        <span>Boutique Dakar</span>
        <SiriusDivider orientation="vertical" style={{ height: 24 }} />
        <span>Devise : FCFA (XOF)</span>
        <SiriusDivider orientation="vertical" style={{ height: 24 }} />
        <span>Région : Sénégal</span>
      </div>
    </div>
  );
}

