import React, { useState } from 'react';
import { SiriusContextualSaveBar } from '@sirius/ContextualSaveBar/ContextualSaveBar';
import { SiriusButton } from '@sirius/Button/Button';

export default function ContextualSaveBarDemo() {
  const [dirty, setDirty] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 14, color: '#4a4d50' }}>
          La barre de sauvegarde contextuelle apparaît de manière persistante lorsque l'utilisateur modifie un paramètre ou une fiche produit :
        </p>
        <SiriusButton onClick={() => setDirty(!dirty)}>
          {dirty ? 'Masquer la barre de sauvegarde' : 'Simuler une modification (Afficher la barre)'}
        </SiriusButton>
      </div>

      <div style={{ position: 'relative', height: 100, border: '1px dashed #c9cccf', borderRadius: 8, overflow: 'hidden' }}>
        <SiriusContextualSaveBar
          visible={dirty}
          message="Modifications de la boutique non enregistrées"
          saveAction={{
            label: 'Enregistrer',
            onAction: () => {
              alert('Modifications sauvegardées');
              setDirty(false);
            },
          }}
          discardAction={{
            label: 'Annuler',
            onAction: () => setDirty(false),
          }}
        />
      </div>
    </div>
  );
}
