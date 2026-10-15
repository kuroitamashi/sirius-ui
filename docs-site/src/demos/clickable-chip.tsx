import React, { useState } from 'react';
import { SiriusClickableChip } from '@sirius/ClickableChip/ClickableChip';

export default function ClickableChipDemo() {
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['54', '56']);
  const [selectedPayment, setSelectedPayment] = useState<string>('wave');

  const toggleSize = (s: string) => {
    setSelectedSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Longueurs Abaya disponibles (sélection multiple) :
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['52"', '54"', '56"', '58"', '60"'].map((size) => (
            <SiriusClickableChip
              key={size}
              selected={selectedSizes.includes(size.replace('"', ''))}
              onClick={() => toggleSize(size.replace('"', ''))}
            >
              Longueur {size}
            </SiriusClickableChip>
          ))}
        </div>
      </div>

      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Filtrer par passerelle de paiement :
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'wave', label: 'Wave Sénégal' },
            { id: 'om', label: 'Orange Money' },
            { id: 'cod', label: 'Paiement à la livraison' },
          ].map((item) => (
            <SiriusClickableChip
              key={item.id}
              selected={selectedPayment === item.id}
              variant="outline"
              onClick={() => setSelectedPayment(item.id)}
            >
              {item.label}
            </SiriusClickableChip>
          ))}
        </div>
      </div>
    </div>
  );
}

