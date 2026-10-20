import React, { useState } from 'react';
import { SiriusAutocomplete } from '@sirius/Autocomplete/Autocomplete';

export default function AutocompleteDemo() {
  const [selected, setSelected] = useState<string[]>(['abaya']);
  const [query, setQuery] = useState('');

  const options = [
    { value: 'abaya', label: 'Abaya Dubaï & Soie de Médine' },
    { value: 'kimono', label: 'Kimono Modest Fashion' },
    { value: 'hijab', label: 'Hijab Soie et Mousseline' },
    { value: 'robe', label: 'Robe Longue Cérémonie' },
    { value: 'accessoire', label: 'Accessoires & Broches' },
  ];

  const filteredOptions = query
    ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 440 }}>
      <SiriusAutocomplete
        label="Tags de classification produit"
        placeholder="Rechercher une catégorie ou un tissu..."
        value={query}
        onChange={(v) => setQuery(v)}
        options={filteredOptions}
        selected={selected}
        onSelect={(newSelected) => setSelected(newSelected)}
      />

      <div style={{ fontSize: 13, color: '#6d7175' }}>
        Tags sélectionnés : <strong>{selected.join(', ') || 'Aucun'}</strong>
      </div>
    </div>
  );
}

