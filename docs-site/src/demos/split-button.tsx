import React from 'react';
import { SiriusSplitButton } from '@sirius/Button/SplitButton';

export default function SplitButtonDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minHeight: 220, overflow: 'visible' }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: '#6d7175' }}>
          Action principale directe avec menu déroulant pour les options secondaires :
        </p>
        <SiriusSplitButton
          primaryAction={{
            content: 'Enregistrer et publier',
            onAction: () => alert('Produit publié'),
          }}
          actions={[
            {
              content: 'Enregistrer comme brouillon',
              onAction: () => alert('Brouillon sauvegardé'),
            },
            {
              content: 'Dupliquer comme nouvelle variante',
              onAction: () => alert('Variante dupliquée'),
            },
            {
              content: 'Archiver l’article',
              destructive: true,
              onAction: () => alert('Article archivé'),
            },
          ]}
        />
      </div>
    </div>
  );
}

