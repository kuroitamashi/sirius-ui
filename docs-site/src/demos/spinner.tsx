import React from 'react';
import { SiriusSpinner } from '@sirius/Spinner/Spinner';

export default function SpinnerDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <SiriusSpinner size="small" />
          <p style={{ margin: '8px 0 0', fontSize: 12, color: '#6d7175' }}>Small (20px)</p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <SiriusSpinner size="large" />
          <p style={{ margin: '8px 0 0', fontSize: 12, color: '#6d7175' }}>Large (44px)</p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <SiriusSpinner size="large" tone="primary" />
          <p style={{ margin: '8px 0 0', fontSize: 12, color: '#6d7175' }}>Tone Primary</p>
        </div>
      </div>

      <div style={{ padding: 20, background: '#f6f6f7', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
        <SiriusSpinner size="small" />
        <span style={{ fontSize: 14, color: '#202223' }}>Synchronisation des stocks avec SureCart en cours...</span>
      </div>
    </div>
  );
}
