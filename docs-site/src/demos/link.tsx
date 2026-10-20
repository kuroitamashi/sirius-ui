import React from 'react';
import { SiriusLink } from '@sirius/Link/Link';

export default function LinkDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <p style={{ margin: 0, fontSize: 14 }}>
        Consulter la documentation officielle sur{' '}
        <SiriusLink href="https://github.com/kuroitamashi/sirius-ui" external>
          GitHub (Dépôt du design system)
        </SiriusLink>
      </p>

      <p style={{ margin: 0, fontSize: 14 }}>
        Ou revenir à la vue d'ensemble du catalogue :{' '}
        <SiriusLink href="/">
          Retour à l'accueil
        </SiriusLink>
      </p>

      <p style={{ margin: 0, fontSize: 14 }}>
        Lien discret pour mentions secondaires :{' '}
        <SiriusLink subdued onClick={() => alert('Conditions de vente')}>
          Voir les conditions générales d'utilisation
        </SiriusLink>
      </p>
    </div>
  );
}
