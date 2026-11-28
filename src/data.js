// Contenu du portfolio : tout le texte modifiable est ici.

export const contact = {
  email: 'navalnorthpro@gmail.com',
  phone: '+33 7 53 47 40 50',
  phoneHref: 'tel:+33753474050',
  linkedin: 'https://www.linkedin.com/in/mohamed-navalnorth-10061626b/',
  github: 'https://github.com/navalnorth',
}

// Projets phares : ce que je fais tourner en production ou que j'ai livré à un client.
export const featured = [
  {
    id: 'filiayla',
    name: 'Filiayla',
    kind: 'Appli web installable · produit personnel',
    pitch: "Une appli d'arbre généalogique qui s'organise toute seule, s'installe comme une appli et marche sans internet.",
    points: [
      "Les données restent sur l'appareil de l'utilisateur : rien n'est envoyé au serveur.",
      'Import et export GEDCOM, le format standard de la généalogie.',
      'Noms écrits aussi en arabe, chinois, cyrillique, grec, japonais, coréen, hindi ou thaï.',
      "Un assistant à qui l'on écrit ou dit ce que l'on veut faire, des statistiques, des affiches et un livre de famille.",
      'Une offre Pro avec licence vérifiée côté serveur.',
    ],
    stack: ['JavaScript', 'PWA hors ligne', 'Service worker', 'PHP', 'Apache', 'CSP stricte'],
    links: [{ label: 'Ouvrir Filiayla', href: 'https://filiayla.com/' }],
    visual: 'filiayla',
  },
  {
    id: 'nahla',
    name: 'Nahla Délices',
    kind: 'Boutique en ligne · conçue et maintenue de A à Z',
    pitch: 'La boutique en ligne de miels rares et produits naturels : du site jusqu’au serveur qui l’héberge.',
    points: [
      'Boutique WooCommerce complète : catalogue, codes promo, livraison, paiement.',
      'Migration depuis Shopify, puis sécurisation du serveur : pare-feu, en-têtes de sécurité, accès protégés.',
      'Passage en HTTP/2 et PHP-FPM : score PageSpeed mobile de 92 sur l’accueil.',
      'Référencement : Yoast, Google Merchant Center, fiche Google, plan du site.',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'PHP 8.3', 'Apache', 'SEO'],
    links: [{ label: 'Voir la boutique', href: 'https://nahladelices.com/' }],
    image: 'nahladelices',
  },
  {
    id: 'pauline',
    name: 'Pauline Bourdarias',
    kind: 'Projet client · plateforme professionnelle',
    pitch: 'Le site d’une formatrice en bilans de compétences, avec une interface pour gérer ses contenus.',
    points: [
      'Front Vue.js et API Node.js reliée à une base MySQL.',
      'Espace de gestion pour créer, modifier et supprimer les contenus sans toucher au code.',
      'Front sur Netlify, API et base de données sur Railway.',
    ],
    stack: ['Vue.js', 'Node.js', 'Express', 'MySQL', 'Netlify', 'Railway'],
    links: [{ label: 'Voir le site', href: 'https://pauline-bourdarias.netlify.app/' }],
    image: 'pauline',
  },
]

// Autres projets : chacun avec un lien visible vers la démo et/ou le code.
export const projects = [
  {
    name: 'Planify',
    desc: 'Planifier ses voyages : étapes, hôtels, activités, avec comptes utilisateurs.',
    stack: ['Vue.js', 'Node.js', 'MySQL'],
    image: 'planify',
    demo: 'https://navalnorth.com/planify/',
    code: 'https://github.com/navalnorth/planify_front_vuejs',
  },
  {
    name: 'QuizApp',
    desc: 'Créer, jouer et gérer des quiz, avec authentification et API REST.',
    stack: ['Vue.js', 'Node.js', 'MySQL'],
    image: 'quiz',
    demo: 'https://navalnorth.com/quiz/',
    code: 'https://github.com/navalnorth/quizApp_front_vue.js',
  },
  {
    name: 'Terapiya Center',
    desc: 'Appli mobile d’un centre de bien-être et de thérapies.',
    stack: ['Flutter', 'Firebase', 'Cloud Functions'],
    image: 'terapiya',
    code: 'https://github.com/navalnorth/terpiyaCenter_flutter',
  },
  {
    name: 'E-commerce mobile',
    desc: 'Appli mobile de vente de vêtements.',
    stack: ['Flutter', 'Firebase', 'Firestore'],
    image: 'ecomFlutter',
    code: 'https://github.com/navalnorth/ecomApp_flutter',
  },
  {
    name: 'Commande Café',
    desc: 'Commander son café, avec le bon nombre de sucres.',
    stack: ['Flutter', 'Firebase', 'Firestore'],
    image: 'cafe',
    code: 'https://github.com/navalnorth/CommandeCafe_flutter',
  },
  {
    name: 'Morpion',
    desc: 'Le jeu du morpion, publié en application Android.',
    stack: ['Flutter', 'Android'],
    image: 'morpion',
    demo: 'https://apkpure.com/p/com.navalnorth.morpion',
    demoLabel: 'Télécharger',
    code: 'https://github.com/navalnorth/morpion_flutter',
  },
  {
    name: 'Pexing Bar',
    desc: 'Site vitrine d’un bar à jeux, pensé d’abord pour le mobile.',
    stack: ['Vue.js', 'Node.js'],
    image: 'pexingbar',
    demo: 'https://pexingbar.netlify.app/',
    code: 'https://github.com/navalnorth/pexingbar_vue.js',
  },
  {
    name: 'Recettes espagnoles',
    desc: 'Site de recettes traduit en plusieurs langues.',
    stack: ['Vue.js', 'i18n'],
    image: 'i18n',
    demo: 'https://recettesi18n.netlify.app/',
    code: 'https://github.com/navalnorth/recettes_I18n_vue.js',
  },
  {
    name: "Amorre d'Italia",
    desc: 'Site vitrine d’un restaurant italien, sans framework.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: 'amorre',
    demo: 'https://navalnorth.github.io/amorreDitalia_html_css_javascript/',
    code: 'https://github.com/navalnorth/amorreDitalia_html_css_javascript',
  },
]

export const services = [
  {
    title: 'Sites et boutiques',
    text: 'Sites vitrines et boutiques WordPress / WooCommerce rapides, bien référencés et faciles à gérer.',
  },
  {
    title: 'Applis web',
    text: 'Applications Vue.js avec API Node.js et base MySQL ou MongoDB : comptes, back-office, tableaux de bord.',
  },
  {
    title: 'Applis mobiles',
    text: 'Applis Flutter pour Android et iOS, avec Firebase pour les comptes, les données et les notifications.',
  },
  {
    title: 'Hébergement et sécurité',
    text: 'Mise en ligne sur serveur Linux : Apache, HTTPS, pare-feu, sauvegardes, mises à jour et en-têtes de sécurité.',
  },
]

export const skills = [
  { group: 'Front', items: ['Vue.js', 'Nuxt', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML / CSS'] },
  { group: 'Back', items: ['Node.js', 'Express', 'PHP', 'MySQL', 'MongoDB', 'API REST'] },
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Cloud Functions'] },
  { group: 'CMS et e-commerce', items: ['WordPress', 'WooCommerce', 'Elementor', 'Yoast SEO'] },
  { group: 'Serveur', items: ['Linux Ubuntu', 'Apache', 'PM2', "Let's Encrypt", 'UFW / fail2ban'] },
  { group: 'Outils', items: ['Git / GitHub', 'Figma', 'Jest', 'Jira', 'Trello', 'Slack'] },
]
