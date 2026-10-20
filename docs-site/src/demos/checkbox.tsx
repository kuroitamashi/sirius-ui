import React, { useState } from 'react';
import { SiriusCheckbox } from '@sirius/Form/Checkbox';

export default function CheckboxDemo() {
  const [waNotify, setWaNotify] = useState(true);
  const [stockAlert, setStockAlert] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <SiriusCheckbox
        label="Notifier le marchand sur WhatsApp à chaque nouvelle commande"
        checked={waNotify}
        onChange={(checked) => setWaNotify(checked)}
        details="Envoie immédiatement le récapitulatif client avec lien direct vers le panier."
      />

      <SiriusCheckbox
        label="Activer l'alerte de stock critique"
        checked={stockAlert}
        onChange={(checked) => setStockAlert(checked)}
        details="Recevoir une notification dès qu'une variante passe sous le seuil de 3 unités."
      />

      <SiriusCheckbox
        label="Sélection partielle des commandes (état indéterminé)"
        checked="indeterminate"
        details="Utilisé dans les tableaux quand seulement une partie des lignes est cochée."
      />
    </div>
  );
}
