import React, { useState } from 'react';
import { SiriusFilters, type SiriusFiltersValue } from '@sirius/Filters/Filters';

export default function FiltersDemo() {
  const [query, setQuery] = useState('');
  const [filtersValue, setFiltersValue] = useState<SiriusFiltersValue>({
    payment: { values: ['wave'] },
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SiriusFilters
        queryValue={query}
        queryPlaceholder="Rechercher par client, référence commande..."
        onQueryChange={(q) => setQuery(q)}
        filters={[
          {
            key: 'payment',
            label: 'Mode de paiement',
            choices: [
              { value: 'wave', label: 'Wave Sénégal' },
              { value: 'om', label: 'Orange Money' },
              { value: 'cod', label: 'Espèces à la livraison' },
            ],
          },
          {
            key: 'status',
            label: 'Statut de traitement',
            choices: [
              { value: 'paid', label: 'Payée' },
              { value: 'fulfilled', label: 'Expédiée' },
              { value: 'pending', label: 'En attente' },
            ],
          },
        ]}
        value={filtersValue}
        onChange={(val) => setFiltersValue(val)}
      />

      <div style={{ padding: 14, background: '#f6f6f7', borderRadius: 8, fontSize: 13 }}>
        <div>Recherche textuelle : <strong>{query || '(aucune)'}</strong></div>
        <div style={{ marginTop: 4 }}>
          Filtres actifs : <code>{JSON.stringify(filtersValue)}</code>
        </div>
      </div>
    </div>
  );
}

