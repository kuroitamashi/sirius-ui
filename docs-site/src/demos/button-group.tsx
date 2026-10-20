import React, { useState } from 'react';
import { SiriusButtonGroup } from '@sirius/ButtonGroup/ButtonGroup';
import { SiriusButton } from '@sirius/Button/Button';

export default function ButtonGroupDemo() {
  const [period, setPeriod] = useState('day');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Groupe segmenté / connecté (filtres de tableau de bord) :
        </p>
        <SiriusButtonGroup connected>
          <SiriusButton
            variant={period === 'day' ? 'primary' : undefined}
            onClick={() => setPeriod('day')}
          >
            Aujourd'hui
          </SiriusButton>
          <SiriusButton
            variant={period === 'week' ? 'primary' : undefined}
            onClick={() => setPeriod('week')}
          >
            Cette semaine
          </SiriusButton>
          <SiriusButton
            variant={period === 'month' ? 'primary' : undefined}
            onClick={() => setPeriod('month')}
          >
            Ce mois-ci
          </SiriusButton>
        </SiriusButtonGroup>
      </div>

      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Groupe standard avec boutons espacés :
        </p>
        <SiriusButtonGroup>
          <SiriusButton>Annuler</SiriusButton>
          <SiriusButton variant="plain">Enregistrer en brouillon</SiriusButton>
          <SiriusButton variant="primary">Publier le produit</SiriusButton>
        </SiriusButtonGroup>
      </div>
    </div>
  );
}

