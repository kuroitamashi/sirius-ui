import React, { useState } from 'react';
import { SiriusPagination } from '@sirius/Pagination/Pagination';

export default function PaginationDemo() {
  const [page, setPage] = useState(2);
  const totalPages = 5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ padding: 16, background: '#f6f6f7', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 14, color: '#4a4d50' }}>
          Affichage des résultats pour la <strong>Page {page}</strong> sur {totalPages}
        </span>
        <SiriusPagination
          hasPrevious={page > 1}
          hasNext={page < totalPages}
          onPrevious={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
          label={`${page} sur ${totalPages}`}
        />
      </div>

      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: '#6d7175' }}>
          Variante intégrée pour pied de tableau :
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #e1e3e5', paddingTop: 12 }}>
          <SiriusPagination
            hasPrevious={true}
            hasNext={false}
            onPrevious={() => alert('Précédent')}
            label="10 sur 10 commandes"
          />
        </div>
      </div>
    </div>
  );
}

