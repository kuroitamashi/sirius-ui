import React from 'react';
import { SiriusDataTable } from '@sirius/DataTable/DataTable';
import { SiriusBadge } from '@sirius/Badge/Badge';

const fcfa = (n: number) => `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;

const headings = ['Commande', 'Cliente', 'Paiement', 'Statut', 'Total'];
const columnContentTypes: ('text' | 'numeric')[] = ['text', 'text', 'text', 'text', 'numeric'];

const rows = [
  [
    '#1042',
    'Awa Diop',
    <SiriusBadge tone="wave">Wave</SiriusBadge>,
    <SiriusBadge tone="success">Payée</SiriusBadge>,
    fcfa(24000),
  ],
  [
    '#1043',
    'Modou Fall',
    <SiriusBadge tone="orange_money">Orange Money</SiriusBadge>,
    <SiriusBadge tone="warning">À traiter</SiriusBadge>,
    fcfa(8500),
  ],
  [
    '#1044',
    'Fatou Sow',
    <SiriusBadge tone="cash_on_delivery">Espèces</SiriusBadge>,
    <SiriusBadge tone="attention">En attente</SiriusBadge>,
    fcfa(14900),
  ],
];

export default function TableDemo() {
  return (
    <SiriusDataTable
      title="Dernières commandes marchandes"
      headings={headings}
      rows={rows}
      columnContentTypes={columnContentTypes}
      totals={['', '', '', '3 commandes', fcfa(47400)]}
      showTotalsInFooter={true}
    />
  );
}
