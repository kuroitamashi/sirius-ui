import React, { useState } from 'react';
import { DropArea } from '@sirius/Form/DropArea';

export default function DropAreaDemo() {
  const [fileCount, setFileCount] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <DropArea
        label="Photos du produit ou de la collection"
        subtext="Glissez-déposez vos photos JPEG, PNG ou WebP (max 5 Mo par image)"
        buttonText="Parcourir mes fichiers"
        accept="image/*"
        onFilesSelected={(files) => setFileCount(files.length)}
      />

      {fileCount !== null && (
        <div style={{ padding: '10px 14px', background: '#e8f5e9', color: '#008060', borderRadius: 6, fontSize: 13, fontWeight: 500 }}>
          ✓ {fileCount} fichier(s) prêt(s) au téléversement vers le serveur de médias.
        </div>
      )}
    </div>
  );
}

