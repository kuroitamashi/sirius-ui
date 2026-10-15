import React, { useState } from 'react';
import { SiriusTextField } from '@sirius/Form/TextField';

export default function TextFieldDemo() {
  const [val, setVal] = useState('Boutique Dakar Plateau');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 440 }}>
      <SiriusTextField
        label="Nom de l'établissement marchand"
        value={val}
        onChange={(v) => setVal(v)}
        clearButton
        showCharacterCount
        maxLength={50}
        details="Ce nom apparaîtra sur vos reçus Wave et vos factures clientes."
      />

      <SiriusTextField
        label="Numéro de commande"
        placeholder="ex: SN-2026-0042"
        prefix="#"
      />

      <SiriusTextField
        label="Remise exceptionnelle"
        defaultValue="15"
        suffix="%"
        align="right"
      />

      <SiriusTextField
        label="Identifiant fiscal NINEA"
        placeholder="000123456"
        error="Le NINEA saisi est invalide (9 chiffres requis)"
      />
    </div>
  );
}
