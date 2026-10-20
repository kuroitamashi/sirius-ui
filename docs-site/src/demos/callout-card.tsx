import React from 'react';
import { SiriusCalloutCard } from '@sirius/CalloutCard/CalloutCard';

export default function CalloutCardDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SiriusCalloutCard
        title="Activez les paiements Wave & Orange Money"
        primaryAction={{
          content: 'Configurer maintenant',
          onAction: () => alert('Configuration paiement'),
        }}
        secondaryAction={{
          content: 'En savoir plus',
          onAction: () => alert('En savoir plus'),
        }}
      >
        Permettez à vos clientes dakaroises et de la diaspora de régler leurs commandes instantanément
        avec 0% de frais de mise en service.
      </SiriusCalloutCard>

      <SiriusCalloutCard
        title="Personnalisez votre boutique en ligne"
        primaryAction={{
          content: 'Ouvrir l’éditeur de thème',
          onAction: () => alert('Ouvrir thème'),
        }}
        onDismiss={() => alert('Fermer la carte')}
      >
        Ajoutez vos bannières de collection, ajustez les typographies et les couleurs de votre marque
        en temps réel.
      </SiriusCalloutCard>
    </div>
  );
}

