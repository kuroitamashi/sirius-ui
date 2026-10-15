import React, { useState } from 'react';
import { SiriusBulkActions } from '@sirius/BulkActions/BulkActions';

export default function BulkActionsDemo() {
  const [selected, setSelected] = useState(3);
  const total = 10;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <p style={{ margin: 0, fontSize: 13, color: '#6d7175' }}>
        Barre d'actions groupées appliquée sur une sélection de lignes d'un tableau (commandes, catalogue) :
      </p>

      <div style={{ border: '1px solid #e1e3e5', borderRadius: 8, overflow: 'hidden' }}>
        <SiriusBulkActions
          selectedCount={selected}
          totalCount={total}
          onToggleAll={(all) => setSelected(all ? total : 0)}
          promotedActions={[
            {
              content: 'Marquer comme payées (Wave/OM)',
              onAction: () => alert(`${selected} commandes marquées payées`),
            },
            {
              content: 'Imprimer les bordereaux',
              onAction: () => alert(`Impression de ${selected} bordereaux`),
            },
            {
              content: 'Supprimer la sélection',
              destructive: true,
              onAction: () => alert(`${selected} éléments supprimés`),
            },
          ]}
        />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={() => setSelected((s) => Math.max(0, s - 1))}
          style={{ padding: '6px 12px', fontSize: 13, borderRadius: 6, border: '1px solid #c9cccf', background: '#fff', cursor: 'pointer' }}
        >
          - 1 ligne
        </button>
        <button
          type="button"
          onClick={() => setSelected((s) => Math.min(total, s + 1))}
          style={{ padding: '6px 12px', fontSize: 13, borderRadius: 6, border: '1px solid #c9cccf', background: '#fff', cursor: 'pointer' }}
        >
          + 1 ligne
        </button>
      </div>
    </div>
  );
}

