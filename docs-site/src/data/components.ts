export type ComponentDoc = {
  slug: string;
  name: string;
  category: 'Actions' | 'Statut' | 'Structure' | 'Formulaires' | 'Donnees';
  summary: string;
  /** Quand s'en servir, en une phrase par ligne. */
  when: string[];
  /** Quand ne pas s'en servir. */
  avoid: string[];
};

export const components: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    summary:
      "Déclenche une action. Huit variantes, de la plus engageante (primary) à la plus discrète (plain), plus les variantes destructrices.",
    when: [
      'Enregistrer, publier, supprimer : tout ce qui modifie l’état du système.',
      'Une seule action primaire par écran, jamais deux.',
      'Les actions destructrices prennent une variante destructive, jamais primary en rouge fait main.',
    ],
    avoid: [
      "Naviguer vers une autre page : c'est un Link, pas un Button.",
      "Mettre une icône dans un bouton avec du texte si l'action n'est pas évidente.",
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Statut',
    summary:
      "Affiche un état en un coup d'œil. Les tons Wave, Orange Money et espèces sont propres à Sen Kheweul Store.",
    when: [
      "Statut d'une commande (payée, en cours, annulée), d'un produit, d'un abonnement.",
      'Mode de paiement dans une liste de commandes (Wave, OM, Cash).',
      "Avec kind, le libellé français est déduit tout seul de l'identifiant technique.",
    ],
    avoid: [
      'Comme bouton cliquable. Un Badge ne se clique pas, utiliser ClickableChip.',
      'Pour un compteur. Un Badge annonce un statut qualitatif, pas un décompte numérique.',
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Structure',
    summary:
      'Regroupe un bloc de contenu cohérent, avec un titre, une action d’en-tête et un pied de page optionnels.',
    when: [
      "Découper une page de réglages ou une fiche produit en sections lisibles.",
      "padded={false} pour coller un tableau ou une liste bord à bord.",
    ],
    avoid: [
      'Empiler des Card dans des Card. Une seule profondeur visuelle.',
      "Créer une Card pour un seul champ de saisie isolé.",
    ],
  },
  {
    slug: 'money-field',
    name: 'MoneyField',
    category: 'Formulaires',
    summary:
      'Champ montant qui formate en FCFA à la saisie : entiers stricts (XOF), espace tous les trois chiffres.',
    when: [
      'Tout montant saisi par le marchand : prix de vente, remise, frais de livraison.',
      "La valeur remontée par onChange est un nombre brut, pas une chaîne formatée.",
    ],
    avoid: [
      "Une quantité ou un pourcentage : utiliser NumberField.",
      'Formater un montant en lecture seule : ce champ est fait pour la saisie active.',
    ],
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'Donnees',
    summary:
      'Tableau de données avec colonnes typées, rendu personnalisé par cellule, pagination et état vide.',
    when: [
      'Listes de commandes, produits, clientes.',
      'render sur une colonne pour y poser un Badge ou un montant formaté.',
      'embedded pour poser le tableau dans une Card en padded={false}.',
    ],
    avoid: [
      "Moins de trois colonnes : une List se lit mieux sur téléphone.",
      'Une mise en page générale. Un tableau sert à comparer des lignes structurées.',
    ],
  },
  {
    slug: 'icon',
    name: 'Icon',
    category: 'Structure',
    summary:
      'Collection de 555 icônes vectorielles contours extraites du redesign officiel de Shopify Polaris 2.0 (2026), avec rendu geometricPrecision.',
    when: [
      'Illustrer une action, une navigation, une catégorie de produit ou un statut.',
      'Tailles recommandées : 16, 20, 24 ou 32 px pour un alignement pixel parfait sur la grille.',
      'Hérite naturellement de currentColor ou des tonalités Sirius (subdued, critical, success).',
    ],
    avoid: [
      'Variantes remplies (« filled ») bannies : Sirius UI adopte strictement les contours Polaris 2.0.',
      'Tailles impaires fractionnaires (ex: 17px, 21.5px) qui provoquent du flou sous-pixel.',
    ],
  },
  {
    slug: 'banner',
    name: 'Banner',
    category: 'Statut',
    summary:
      'Message proéminent d’information, d’avertissement ou de succès, avec action inline et bouton de fermeture.',
    when: [
      'Informer le marchand d’un événement important (paiement Wave reçu, rupture imminente).',
      'Avertir d’un problème système ou d’un échec de synchronisation.',
      'Placer en tête de page ou au-dessus de la section concernée.',
    ],
    avoid: [
      'Pour une simple confirmation éphémère (utiliser un Toast ou notification passagère).',
      'Multiplier les bannières sur un même écran : une seule bannière active à la fois.',
    ],
  },
  {
    slug: 'modal',
    name: 'Modal',
    category: 'Actions',
    summary:
      'Dialogue superposé pour les confirmations critiques, créations rapides ou choix sans quitter le contexte.',
    when: [
      'Confirmer une action irréversible (suppression, remboursement marchand, annulation).',
      'Afficher une fiche rapide sans perdre la saisie en cours de la page parente.',
      'Prend en charge la touche Échap, le clic backdrop et le focus trap accessible.',
    ],
    avoid: [
      'Formulaires longs de plus de 4 champs : préférer une page dédiée.',
      'Ouvrir un modal depuis un autre modal.',
    ],
  },
  {
    slug: 'callout-card',
    name: 'CalloutCard',
    category: 'Structure',
    summary:
      'Encadré incitatif mettant en avant une nouvelle fonctionnalité, une intégration ou une étape d’onboarding.',
    when: [
      'Guider le marchand dans la configuration de sa boutique (activer Wave, connecter son domaine).',
      'Annoncer une nouvelle fonctionnalité avec illustration et bouton d’action clair.',
    ],
    avoid: [
      'Messages d’erreur ou alertes système : utiliser Banner.',
      'Saturer l’interface quotidienne du marchand une fois la tâche terminée (inclure onDismiss).',
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Structure',
    summary:
      'Sections repliables permettant d’organiser du contenu dense sans encombrer la hauteur de page.',
    when: [
      'Foires aux questions (FAQ), politiques de livraison et retour.',
      'Options de configuration avancées ou secondaires.',
    ],
    avoid: [
      'Masquer des informations vitales pour la finalisation d’une commande.',
      'Sections contenant des tableaux larges qui nécessitent une vue globale constante.',
    ],
  },
  {
    slug: 'progress-bar',
    name: 'ProgressBar',
    category: 'Statut',
    summary:
      'Barre de progression linéaire affichant l’avancement d’une tâche ou d’un seuil quantitatif.',
    when: [
      'Progression du profil marchand ou des étapes de validation de compte.',
      'Objectifs de ventes mensuels ou volume de commandes expédiées.',
    ],
    avoid: [
      'Opérations de durée indéterminée : utiliser Spinner plutôt qu’une fausse progression.',
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'Actions',
    summary:
      'Navigation séquentielle entre pages de données volumineuses (commandes, catalogue, clients).',
    when: [
      'En bas d’un tableau ou d’une grille de données dépassant 20 éléments.',
      'Prise en charge native des raccourcis clavier et libellés accessibles.',
    ],
    avoid: [
      'Moins d’une page de résultats complète.',
      'Faire défiler un contenu continu d’un seul article.',
    ],
  },
  {
    slug: 'clickable-chip',
    name: 'ClickableChip',
    category: 'Actions',
    summary:
      'Pastille interactive de sélection rapide ou de filtre multicritère (variantes, tailles, statuts).',
    when: [
      'Sélection de tailles (52", 54", 56", 58", 60") ou couleurs dans une fiche produit.',
      'Filtres instantanés sur les listes de commandes.',
    ],
    avoid: [
      'Affichage d’un statut passif en lecture seule : utiliser Badge.',
      'Actions primaires de soumission : utiliser Button.',
    ],
  },
  {
    slug: 'metric-card',
    name: 'MetricCard',
    category: 'Donnees',
    summary:
      'Carte d’indicateur clé de performance (KPI) avec montant, pourcentage d’évolution et état sélectionné.',
    when: [
      'Tableaux de bord d’accueil : CA du jour, commandes passées, panier moyen.',
      'Filtres interactifs liés aux graphiques d’évolution des ventes.',
    ],
    avoid: [
      'Données non quantitatives ou sans contexte temporel comparatif.',
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Statut',
    summary:
      'Bulle d’aide contextuelle flottante au survol ou au focus clavier d’un élément compact.',
    when: [
      'Expliciter un bouton à icône seule (ex: « Exporter les commandes »).',
      'Donner un détail technique sans alourdir le libellé principal.',
    ],
    avoid: [
      'Informations critiques qu’un utilisateur mobile ne pourrait pas lire facilement.',
      'Contenus interactifs cliquables à l’intérieur de la bulle.',
    ],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Statut',
    summary:
      'Indicateur visuel rotatif signalant une opération asynchrone en cours (chargement, synchronisation).',
    when: [
      'Attente d’une réponse d’API externe (Wave, SureCart, SMS).',
      'Chargement initial d’une section de données.',
    ],
    avoid: [
      'Bloquer toute la page quand seule une sous-partie est en chargement.',
      'Pour des temps d’attente supérieurs à 10 secondes : afficher un message explicatif.',
    ],
  },
  {
    slug: 'thumbnail',
    name: 'Thumbnail',
    category: 'Donnees',
    summary:
      'Vignette carrée avec coins arrondis et bordure douce pour aperçus de produits ou visuels.',
    when: [
      'Lignes de tableau de commandes ou de produits.',
      'Aperçu d’un panier ou d’une variante avec repli automatique sur icône contour.',
    ],
    avoid: [
      'Images haute résolution en pleine largeur (bannières hero).',
    ],
  },
  {
    slug: 'account-connection',
    name: 'AccountConnection',
    category: 'Structure',
    summary:
      "Gère l'état de liaison d'un compte tiers ou passerelle de paiement (Wave, Orange Money, WhatsApp).",
    when: [
      'Intégration d’une passerelle de paiement mobile money.',
      'Connexion à un service d’expédition ou de notification.',
      'Afficher le compte lié, son statut et permettre de connecter ou déconnecter en un clic.',
    ],
    avoid: [
      'Pour la simple connexion utilisateur (session marchand).',
    ],
  },
  {
    slug: 'action-list',
    name: 'ActionList',
    category: 'Actions',
    summary:
      'Menu contextuel vertical d’actions ou d’options, utilisable seul ou dans un Popover déclenchable.',
    when: [
      'Regrouper plusieurs actions secondaires derrière un bouton « Actions ▾ ».',
      'Menu contextuel de ligne de tableau ou de document.',
    ],
    avoid: [
      'Navigation principale de niveau supérieur : utiliser la barre latérale.',
    ],
  },
  {
    slug: 'page-header',
    name: 'PageHeader',
    category: 'Structure',
    summary:
      'En-tête de page standardisé avec fil d’Ariane, titre, badges de statut et boutons d’actions principales.',
    when: [
      'En haut de chaque vue principale ou fiche détaillée de commande / produit.',
      'Fournit un point d’ancrage visuel immédiat pour l’utilisateur.',
    ],
    avoid: [
      'Sous-sections ou boîtes modales internes.',
    ],
  },
];
