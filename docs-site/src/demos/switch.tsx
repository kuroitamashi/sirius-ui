import React, { useState } from 'react';
import { SiriusSwitch } from '@sirius/Form/Switch';

export default function SwitchDemo() {
  const [storeOpen, setStoreOpen] = useState(true);
  const [autoReceipt, setAutoReceipt] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SiriusSwitch
        label="Boutique ouverte aux commandes"
        details="Lorsque désactivé, un bandeau informe les visiteurs que la boutique est en pause."
        checked={storeOpen}
        onChange={(checked) => setStoreOpen(checked)}
      />

      <SiriusSwitch
        label="Émission automatique des reçus PDF"
        details="Génère un reçu de paiement horodaté dès réception de la confirmation Wave ou OM."
        checked={autoReceipt}
        onChange={(checked) => setAutoReceipt(checked)}
      />

      <SiriusSwitch
        label="Mode maintenance (désactivé par l'administrateur)"
        details="Option verrouillée pendant les périodes de fortes promotions (Korité, Tabaski)."
        disabled
        checked={false}
      />
    </div>
  );
}

