import React, { useState } from 'react';
import { SiriusRadio } from '@sirius/Form/Radio';

export default function RadioDemo() {
  const [method, setMethod] = useState('wave');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
        Moyen de règlement par défaut à l'encaissement :
      </p>

      <SiriusRadio
        id="pay-wave"
        name="payment_method"
        value="wave"
        label="Wave Sénégal (Code QR instantané)"
        details="Règlement sans frais pour le marchand avec virement immédiat."
        checked={method === 'wave'}
        onChange={() => setMethod('wave')}
      />

      <SiriusRadio
        id="pay-om"
        name="payment_method"
        value="om"
        label="Orange Money (Paiement marchand)"
        details="Code USSD *144# ou validation via l'application Max it."
        checked={method === 'om'}
        onChange={() => setMethod('om')}
      />

      <SiriusRadio
        id="pay-cod"
        name="payment_method"
        value="cod"
        label="Paiement à la livraison (Espèces)"
        details="Le livreur encaisse directement les espèces auprès du client."
        checked={method === 'cod'}
        onChange={() => setMethod('cod')}
      />
    </div>
  );
}

