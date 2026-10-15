import React, { useState } from 'react';
import { SiriusModal } from '@sirius/Modal/Modal';
import { SiriusButton } from '@sirius/Button/Button';

export default function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 14, color: '#6d7175' }}>
          Cliquez sur le bouton ci-dessous pour tester l'ouverture du dialogue avec son overlay et gestion d'échappement :
        </p>
        <SiriusButton variant="primary" onClick={() => setOpen(true)}>
          Ouvrir le dialogue interactif
        </SiriusButton>
      </div>

      {open && (
        <SiriusModal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirmer le remboursement"
          primaryAction={{
            content: 'Rembourser 15 000 FCFA',
            destructive: true,
            onAction: () => {
              alert('Remboursement effectué');
              setOpen(false);
            },
          }}
          secondaryActions={[
            {
              content: 'Annuler',
              onAction: () => setOpen(false),
            },
          ]}
        >
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
            Cette action va restituer 15 000 FCFA sur le compte Wave de la cliente <strong>Awa Diop</strong>.
            Cette opération est irréversible.
          </p>
        </SiriusModal>
      )}

      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 600, color: '#202223' }}>
          Aperçu statique (mode <code>inline</code>) :
        </p>
        <div style={{ border: '1px solid #e1e3e5', borderRadius: 8, overflow: 'hidden' }}>
          <SiriusModal
            inline
            title="Créer un nouveau coupon de réduction"
            primaryAction={{
              content: 'Enregistrer le coupon',
              onAction: () => {},
            }}
            secondaryActions={[
              {
                content: 'Fermer',
                onAction: () => {},
              },
            ]}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                  Code promotionnel
                </label>
                <input
                  type="text"
                  defaultValue="KORITE2026"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    fontSize: 14,
                    border: '1px solid #c9cccf',
                    borderRadius: 6,
                  }}
                />
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#6d7175' }}>
                Offre 15% de remise sur toute la collection Tabaski et Fêtes.
              </p>
            </div>
          </SiriusModal>
        </div>
      </div>
    </div>
  );
}

