import React, { useState } from 'react';
import { SiriusMetricCard } from '@sirius/MetricCard/MetricCard';
import { SiriusBadge } from '@sirius/Badge/Badge';

export default function MetricCardDemo() {
  const [activeTab, setActiveTab] = useState('ventes');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      <SiriusMetricCard
        label="Ventes totales"
        value="1 485 000 FCFA"
        delta={18.4}
        deltaPeriod="vs 30j précédents"
        active={activeTab === 'ventes'}
        onClick={() => setActiveTab('ventes')}
      />

      <SiriusMetricCard
        label="Commandes réglées"
        value="142"
        delta={7.2}
        badge={<SiriusBadge tone="wave">Wave 68%</SiriusBadge>}
        active={activeTab === 'commandes'}
        onClick={() => setActiveTab('commandes')}
      />

      <SiriusMetricCard
        label="Panier moyen"
        value="10 450 FCFA"
        delta={-3.1}
        deltaPeriod="vs mois dernier"
        active={activeTab === 'panier'}
        onClick={() => setActiveTab('panier')}
      />
    </div>
  );
}

