import React, { useState } from 'react';
import { SiriusDatePicker } from '@sirius/DatePicker/DatePicker';

export default function DatePickerDemo() {
  const [selectedDate, setSelectedDate] = useState('2026-10-15');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: '#6d7175' }}>
          Date de livraison choisie : <strong>{selectedDate}</strong>
        </p>
        <div style={{ maxWidth: 300, border: '1px solid #e1e3e5', borderRadius: 8, padding: 12, background: '#ffffff' }}>
          <SiriusDatePicker
            value={selectedDate}
            onChange={(d) => setSelectedDate(d)}
          />
        </div>
      </div>
    </div>
  );
}

