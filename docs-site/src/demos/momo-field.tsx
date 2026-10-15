import React from 'react';
import { SiriusMomoField } from '@sirius/MomoField/MomoField';
import { SiriusButton } from '@sirius/Button/Button';
import { Icon } from '@sirius/Icon/Icon';

export default function MomoFieldDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <p style={{ margin: 0, fontSize: 13, color: '#6d7175' }}>
        Le conteneur dédié à Momo, le compagnon IA marchand de Sen Kheweul Store :
      </p>

      <SiriusMomoField>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>🤖</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Momo • Assistant IA Marchand</div>
              <div style={{ fontSize: 12, color: '#6d7175' }}>Prêt à optimiser vos fiches produits et analyser vos ventes</div>
            </div>
          </div>

          <div style={{ padding: '12px 16px', background: '#f6f6f7', borderRadius: 8, fontSize: 13, color: '#202223' }}>
            « Bonjour ! J'ai détecté 3 commandes Wave en attente de validation aujourd'hui à Dakar. Voulez-vous expédier les colis ? »
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <SiriusButton variant="primary">Valider les expéditions</SiriusButton>
            <SiriusButton>Poser une question</SiriusButton>
          </div>
        </div>
      </SiriusMomoField>
    </div>
  );
}

