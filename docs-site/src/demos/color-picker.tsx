import React, { useState } from 'react';
import { ColorPicker } from '@sirius/Form/ColorPicker';

export default function ColorPickerDemo() {
  const [color, setColor] = useState('#008060');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: '#6d7175' }}>
          Couleur sélectionnée :{' '}
          <strong style={{ fontFamily: 'monospace', color }}>{color}</strong>
        </p>
        <ColorPicker color={color} onChange={(c) => setColor(c)} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 6,
            background: color,
            border: '1px solid rgba(0,0,0,0.1)',
          }}
        />
        <span style={{ fontSize: 13 }}>Aperçu de la couleur d'accent du thème</span>
      </div>
    </div>
  );
}

