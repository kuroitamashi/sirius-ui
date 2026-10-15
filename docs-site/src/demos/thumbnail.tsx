import React from 'react';
import { SiriusThumbnail } from '@sirius/Thumbnail/Thumbnail';

export default function ThumbnailDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Différentes tailles disponibles (avec repli icône contour si pas d'image) :
        </p>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <SiriusThumbnail alt="Vignette extra petite" size="extraSmall" />
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#6d7175' }}>extraSmall (24px)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <SiriusThumbnail alt="Vignette petite" size="small" />
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#6d7175' }}>small (36px)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <SiriusThumbnail alt="Vignette moyenne" size="medium" />
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#6d7175' }}>medium (60px)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <SiriusThumbnail alt="Vignette large" size="large" />
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#6d7175' }}>large (80px)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
