export type ComponentDoc = {
  slug: string;
  name: string;
  category: 'Actions' | 'Statut' | 'Structure' | 'Formulaires' | 'Donnees' | 'Navigation';
  summary: string;
  /** Quand s'en servir, en une phrase par ligne. */
  when: string[];
  /** Quand ne pas s'en servir. */
  avoid: string[];
};

export const components: ComponentDoc[] = [
  // --- ACTIONS ---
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
    slug: 'split-button',
    name: 'SplitButton',
    category: 'Actions',
    summary:
      'Bouton scindé associant une action principale directe et un menu déroulant d’options secondaires immédiates.',
    when: [
      'Proposer un choix par défaut évident (ex: « Publier ») avec des alternatives rares (« Enregistrer en brouillon »).',
      'Économiser l’espace horizontal dans les barres d’actions ou en-têtes.',
    ],
    avoid: [
      'Si toutes les actions ont un poids décisionnel égal : utiliser un ButtonGroup classique.',
    ],
  },
  {
    slug: 'button-group',
    name: 'ButtonGroup',
    category: 'Actions',
    summary:
      'Regroupe visuellement plusieurs boutons liés ou crée un ensemble de boutons segmentés connectés.',
    when: [
      'Associer l’action principale et l’action secondaire en fin de formulaire (« Annuler » et « Enregistrer »).',
      'Filtres de période segmentés (Aujourd’hui, Cette semaine, Ce mois-ci).',
    ],
    avoid: [
      'Empiler plus de 4 boutons sur une même ligne sur écran mobile.',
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
    slug: 'bulk-actions',
    name: 'BulkActions',
    category: 'Actions',
    summary:
      'Barre d’actions groupées apparaissant automatiquement dès qu’une ou plusieurs lignes d’un tableau sont sélectionnées.',
    when: [
      'Modifier l’état de plusieurs commandes d’un coup (Marquer payées, Imprimer les bordereaux).',
      'Suppression ou archivage massif d’articles du catalogue.',
    ],
    avoid: [
      'Si aucune sélection n’est active (la barre doit rester masquée).',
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

  // --- FORMULAIRES ---
  {
    slug: 'text-field',
    name: 'TextField',
    category: 'Formulaires',
    summary:
      'Champ de saisie textuel universel avec support des préfixes, suffixes, compteurs de caractères et validation visuelle.',
    when: [
      'Saisie d’un nom de boutique, d’un titre de produit, d’un code promotionnel ou d’une adresse.',
      'Indiquer clairement les unités avec prefix (#) ou suffix (%).',
    ],
    avoid: [
      'Montants financiers en FCFA : utiliser strictement MoneyField.',
      'Textes longs sur plusieurs lignes : utiliser TextArea.',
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
      'La valeur remontée par onChange est un nombre brut, pas une chaîne formatée.',
    ],
    avoid: [
      'Une quantité ou un pourcentage : utiliser NumberField ou TextField.',
      'Formater un montant en lecture seule : ce champ est fait pour la saisie active.',
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Formulaires',
    summary:
      'Menu déroulant natif accessible pour sélectionner une option parmi une liste définie.',
    when: [
      'Sélection d’une région (Dakar, Thiès, Saint-Louis), d’un mode de tri ou d’un statut.',
      'Quand la liste contient entre 4 et 15 options.',
    ],
    avoid: [
      'Moins de 3 options : préférer des boutons radio ou un ChoiceList.',
      'Listes volumineuses de plus de 20 options : utiliser Autocomplete.',
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Formulaires',
    summary:
      'Case à cocher pour basculer un choix binaire ou sélectionner plusieurs éléments d’une liste.',
    when: [
      'Consentements (CGV, notifications WhatsApp).',
      'Sélection individuelle de lignes dans un tableau de données.',
    ],
    avoid: [
      'Choix mutuellement exclusifs : utiliser Radio.',
    ],
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'Formulaires',
    summary:
      'Bouton radio permettant de choisir une seule option parmi plusieurs choix mutuellement exclusifs.',
    when: [
      'Sélection du moyen de paiement par défaut (Wave, Orange Money, Espèces).',
      'Quand toutes les options doivent être visibles immédiatement à l’écran.',
    ],
    avoid: [
      'Sélection multiple : utiliser Checkbox.',
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Formulaires',
    summary:
      'Interrupteur à bascule pour activer ou désactiver instantanément un réglage système.',
    when: [
      'Activer/désactiver la boutique, la synchronisation automatique ou un canal de vente.',
      'L’effet de l’interrupteur doit être immédiat.',
    ],
    avoid: [
      'Au sein d’un formulaire qui attend un clic sur « Enregistrer » pour être pris en compte.',
    ],
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    category: 'Formulaires',
    summary:
      'Sélecteur de date interactif avec calendrier mensuel francophone et navigation rapide.',
    when: [
      'Filtrer les commandes par date de création ou de règlement.',
      'Planifier une date de livraison ou une période de soldes.',
    ],
    avoid: [
      'Saisie d’une simple date de naissance (un ensemble de champs jour/mois/année est souvent plus rapide).',
    ],
  },
  {
    slug: 'autocomplete',
    name: 'Autocomplete',
    category: 'Formulaires',
    summary:
      'Champ de recherche prédictif avec liste de suggestions instantanée et sélection multiple.',
    when: [
      'Affecter des tags, des catégories ou des variantes à un produit.',
      'Rechercher un client dans une base de plus de 100 enregistrements.',
    ],
    avoid: [
      'Listes très courtes de moins de 4 choix : utiliser Select ou Checkbox.',
    ],
  },
  {
    slug: 'drop-area',
    name: 'DropArea',
    category: 'Formulaires',
    summary:
      'Zone de glisser-déposer pour le téléversement de fichiers, visuels produits et pièces jointes.',
    when: [
      'Importation des photos de collection, bannières hero ou reçus de virement bancaire.',
    ],
    avoid: [
      'Téléversement d’un simple fichier texte sans aperçu.',
    ],
  },
  {
    slug: 'color-picker',
    name: 'ColorPicker',
    category: 'Formulaires',
    summary:
      'Sélecteur de couleur avec nuanceur saturation/luminosité, curseur de teinte et code hexadécimal.',
    when: [
      'Personnalisation des couleurs de la vitrine marchande (couleur d’accent, arrière-plan).',
    ],
    avoid: [
      'Choix d’une couleur de vêtement parmi un nuancier prédéfini (utiliser ClickableChip).',
    ],
  },

  // --- STRUCTURE ---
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
    slug: 'icon',
    name: 'Icon',
    category: 'Structure',
    summary:
      'Collection de 555 icônes vectorielles contours officielles en rendu haute précision (geometricPrecision).',
    when: [
      'Illustrer une action, une navigation, une catégorie de produit ou un statut.',
      'Tailles recommandées : 16, 20, 24 ou 32 px pour un alignement pixel parfait sur la grille.',
      'Hérite naturellement de currentColor ou des tonalités Sirius (subdued, critical, success).',
    ],
    avoid: [
      'Variantes remplies (« filled ») bannies : Sirius UI adopte strictement les contours nets.',
      'Tailles impaires fractionnaires (ex: 17px, 21.5px) qui provoquent du flou sous-pixel.',
    ],
  },
  {
    slug: 'divider',
    name: 'Divider',
    category: 'Structure',
    summary:
      'Ligne de séparation visuelle discrète, horizontale ou verticale, pour aérer les blocs d’information.',
    when: [
      'Séparer deux blocs d’un formulaire sans alourdir l’interface avec des bordures de cartes.',
      'Séparer des métadonnées dans un en-tête horizontal.',
    ],
    avoid: [
      'Multiplier les séparateurs qui créent un bruit visuel inutile.',
    ],
  },
  {
    slug: 'filters',
    name: 'Filters',
    category: 'Structure',
    summary:
      'Barre de filtrage complète combinant champ de recherche globale et filtres dimensionnels à choix multiples.',
    when: [
      'En haut des vues de listes denses (Commandes, Catalogue, Factures).',
    ],
    avoid: [
      'Listes de moins de 10 éléments.',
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
    slug: 'momo-field',
    name: 'MomoField',
    category: 'Structure',
    summary:
      'Conteneur dédié à Momo, le compagnon IA marchand de Sen Kheweul Store, pour les insights et automatisations.',
    when: [
      'Afficher les suggestions d’optimisation du catalogue ou les alertes intelligentes du marchand.',
    ],
    avoid: [
      'Comme simple conteneur générique de formulaire.',
    ],
  },
  {
    slug: 'list',
    name: 'List',
    category: 'Structure',
    summary:
      'Listes typographiques structurées à puces ou numérotées, conformes au rythme de lecture marchand.',
    when: [
      'Présenter une suite d’étapes ou une liste de caractéristiques produit.',
    ],
    avoid: [
      'Listes de données comparatives à plusieurs attributs : utiliser Table.',
    ],
  },

  // --- STATUT ---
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
    ],
  },
  {
    slug: 'contextual-save-bar',
    name: 'ContextualSaveBar',
    category: 'Statut',
    summary:
      'Bandeau d’enregistrement persistant en haut d’écran signalant des modifications non sauvegardées.',
    when: [
      'Dès qu’un champ du formulaire est modifié par rapport à sa valeur initiale.',
      'Offre un accès immédiat aux boutons « Enregistrer » et « Annuler » quel que soit le défilement.',
    ],
    avoid: [
      'Sur des pages en lecture seule ou si les modifications sont persistées en direct (auto-save).',
    ],
  },

  // --- DONNEES ---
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

  // --- NAVIGATION ---
  {
    slug: 'link',
    name: 'Link',
    category: 'Navigation',
    summary:
      'Lien hypertexte accessible respectant la sémantique de navigation avec support des liens externes.',
    when: [
      'Naviguer vers une autre page interne ou un lien externe.',
      'Mentions légales ou aides secondaires (subdued).',
    ],
    avoid: [
      'Déclencher une action métier ou soumettre un formulaire (utiliser Button).',
    ],
  },
  {
    slug: 'menu',
    name: 'Menu',
    category: 'Navigation',
    summary:
      'Menu contextuel flottant avec déclencheur libre et fermeture automatique au clic extérieur.',
    when: [
      'Afficher une liste d’actions ou d’options secondaires derrière un déclencheur compact.',
    ],
    avoid: [
      'Navigation principale de premier niveau.',
    ],
  },
];
