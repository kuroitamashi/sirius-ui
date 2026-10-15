import React, { useState } from 'react';
import { SiriusSelect } from '@sirius/Form/Select';

export default function SelectDemo() {
  const [region, setRegion] = useState('dakar');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 440 }}>
      <SiriusSelect
        label="Zone de livraison"
        value={region}
        onChange={(v) => setRegion(v)}
        options={[
          { label: 'Dakar & Environs (Plateau, Almadies, Mermoz)', value: 'dakar' },
          { label: 'Banlieue & Rufisque (Pikine, Guédiawaye, Bargny)', value: 'banlieue' },
          { label: 'Région de Thiès (Mbour, Saly, Somone)', value: 'thies' },
          { label: 'Autres Régions (Saint-Louis, Touba, Ziguinchor)', value: 'regions' },
        ]}
        details="Les frais de livraison sont calculés automatiquement selon la zone."
      />

      <SiriusSelect
        labelInline
        label="Trier par"
        defaultValue="date_desc"
        options={[
          { label: 'Date de commande (plus récente)', value: 'date_desc' },
          { label: 'Montant total (décroissant)', value: 'amount_desc' },
          { label: 'Statut de paiement', value: 'status' },
        ]}
      />
    </div>
  );
}
