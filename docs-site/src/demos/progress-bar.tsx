import React, { useState } from 'react';
import { SiriusProgressBar } from '@sirius/ProgressBar/ProgressBar';
import { SiriusButton } from '@sirius/Button/Button';

export default function ProgressBarDemo() {
  const [progress, setProgress] = useState(65);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 500 }}>
          <span>Progression de la configuration boutique</span>
          <span>{progress}%</span>
        </div>
        <SiriusProgressBar progress={progress} tone="primary" size="medium" />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 500 }}>
          <span>Objectif de ventes mensuel (1 200 000 FCFA atteints)</span>
          <span style={{ color: '#008060' }}>100%</span>
        </div>
        <SiriusProgressBar progress={100} tone="success" size="small" />
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <SiriusButton onClick={() => setProgress((p) => Math.max(0, p - 15))}>
          -15%
        </SiriusButton>
        <SiriusButton onClick={() => setProgress((p) => Math.min(100, p + 15))}>
          +15%
        </SiriusButton>
      </div>
    </div>
  );
}

