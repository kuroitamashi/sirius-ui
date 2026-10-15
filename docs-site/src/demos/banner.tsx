import React, { useState } from 'react';
import { SiriusBanner } from '@sirius/Banner/Banner';

export default function BannerDemo() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <SiriusBanner
        title="Paiement Wave reçu"
        tone="success"
        action={{ content: 'Voir la commande', onAction: () => alert('Voir commande') }}
      >
        Le client a réglé 25 000 FCFA avec succès via Wave Sénégal.
      </SiriusBanner>

      <SiriusBanner
        title="Stock faible sur vos variantes"
        tone="warning"
        action={{ content: 'Réapprovisionner', onAction: () => alert('Réapprovisionnement') }}
      >
        Il ne reste que 2 exemplaires du modèle Abaya Kimono Soie Noir - Taille 56.
      </SiriusBanner>

      <SiriusBanner
        title="Mise à jour requise de votre compte Orange Money"
        tone="info"
        link={{ text: 'En savoir plus', onClick: () => alert('Lien info') }}
      >
        Une nouvelle clé API marchand est disponible pour sécuriser vos règlements.
      </SiriusBanner>

      {!dismissed && (
        <SiriusBanner
          title="Échec de synchronisation du catalogue"
          tone="critical"
          onDismiss={() => setDismissed(true)}
          action={{ content: 'Réessayer', onAction: () => alert('Réessayer') }}
        >
          Impossible de contacter le serveur distant. Vérifiez vos identifiants de boutique.
        </SiriusBanner>
      )}
    </div>
  );
}

