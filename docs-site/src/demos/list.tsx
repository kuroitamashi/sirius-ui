import React from 'react';
import { SiriusList, SiriusListItem } from '@sirius/List/List';

export default function ListDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600 }}>
          Liste à puces (bullet) :
        </p>
        <SiriusList type="bullet">
          <SiriusListItem>Intégration directe avec l'API Wave Business</SiriusListItem>
          <SiriusListItem>Prise en charge des montants entiers en Francs CFA (XOF)</SiriusListItem>
          <SiriusListItem>Synchronisation instantanée avec WhatsApp Web et mobile</SiriusListItem>
        </SiriusList>
      </div>

      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600 }}>
          Liste numérotée ordonnée (number) :
        </p>
        <SiriusList type="number">
          <SiriusListItem>Créer votre compte marchand sur Sen Kheweul Store</SiriusListItem>
          <SiriusListItem>Lier votre numéro Wave ou Orange Money</SiriusListItem>
          <SiriusListItem>Ajouter votre première collection de produits et variantes</SiriusListItem>
        </SiriusList>
      </div>
    </div>
  );
}

