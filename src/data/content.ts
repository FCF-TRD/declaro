import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Archive,
  BadgeCheck,
  BarChart3,
  Clock,
  FileCheck2,
  Headphones,
  Lock,
  Mail,
  MessageSquare,
  Paintbrush,
  RefreshCcw,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  UserCog,
  Users,
  Wallet,
  Workflow,
  Zap,
} from 'lucide-react';

export type NavLink = { label: string; href: string };

export const company = {
  name: 'Déclaro',
  baseline: 'Simple, efficace et gratuit',
  tagline:
    "Plateforme partenaire de l'Ordre des Experts-Comptables, conçue pour automatiser les déclarations annuelles des cabinets.",
  phone: '0 801 27 00 14',
  phoneLabel: 'Numéro vert · appel gratuit',
  email: 'support@declaro.fr',
  dpoEmail: 'dpo@declaro.fr',
  address: '66 Avenue des Champs Élysées, 75008 Paris',
  linkedin: 'https://www.linkedin.com',
  rating: '4.9',
  ratingSource: 'Google',
  partners: '1 500',
};

export const nav: NavLink[] = [
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Avantages', href: '#avantages' },
  { label: 'Sécurité', href: '#securite' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Prendre RDV', href: '#rdv' },
];

export const hero = {
  badge: `${company.rating} ★ sur ${company.ratingSource}`,
  title: 'Vos déclarations annuelles, automatisées du premier clic au paiement.',
  subtitle:
    "Déclaro accompagne les cabinets d'expertise comptable dans la production des déclarations administratives produites pour le compte de leurs clients : formation professionnelle continue, fléchages SOLTéA et pilotage en temps réel.",
  primaryCta: { label: 'Accéder au logiciel', href: '#rdv' },
  secondaryCta: { label: 'Voir la présentation', href: '#fonctionnalites' },
  bullets: [
    'Gratuit, sans engagement',
    'Mise en service en 24 h',
    'Données hébergées en France',
  ],
};

export const socialProof = {
  title: `Déjà plus de ${company.partners} cabinets comptables partenaires`,
  subtitle:
    "Des cabinets indépendants aux groupes nationaux, Déclaro est utilisé chaque jour par des milliers d'experts-comptables et de collaborateurs.",
  logos: [
    'EuroCompta',
    'FidéliConseil',
    'Cabinet Maréchal',
    'Audit & Stratégie',
    'NovaCompta',
    'Atlas Experts',
    'Cabinet Lefèvre',
    'Pôle Comptable+',
    'Solvéo Audit',
    'Cabinet Renaud',
    'Synergie Conseil',
    'OmégaCompta',
  ],
};

export type FeatureTag = string;
export type Feature = {
  id: string;
  eyebrow: string;
  eyebrowColor: string;
  title: string;
  description: string;
  paragraphs?: string[];
  tags: FeatureTag[];
  cta: { label: string; href: string };
  mockupTitle: string;
  mockupMeta: string;
  mockupRows: { label: string; status: string; tone: 'ok' | 'pending' | 'info' }[];
};

export const features: Feature[] = [
  {
    id: 'formation',
    eyebrow: 'Déclarations de février',
    eyebrowColor: 'bg-emerald-100 text-emerald-700',
    title:
      'Formation professionnelle continue : générez tous vos bordereaux en quelques clics.',
    description:
      'Déclaro produit automatiquement les bordereaux de contribution à la formation professionnelle continue et au paritarisme, conventionnels et non conventionnels, à partir des données de paie de vos clients.',
    paragraphs: [
      "Plus de saisie manuelle, plus de fichiers Excel à recouper : la plateforme calcule les contributions, prépare les bordereaux à la mise en page de votre cabinet, et orchestre l'envoi aux clients depuis votre adresse email.",
    ],
    tags: [
      'Bordereaux conventionnels',
      'Bordereaux paritarisme',
      'Envoi depuis votre email',
      'Envoi en un clic',
      'Marque blanche',
      'Suivi jusqu’au paiement',
    ],
    cta: { label: 'Tester la génération automatique', href: '#rdv' },
    mockupTitle: 'Bordereaux Formation 2026',
    mockupMeta: '128 clients · Campagne de février',
    mockupRows: [
      { label: 'Cabinet Maréchal — Convention SYNTEC', status: 'Envoyé', tone: 'ok' },
      { label: 'SARL Bertin — Paritarisme', status: 'Payé', tone: 'ok' },
      { label: 'Atlas SAS — Hors convention', status: 'En attente', tone: 'pending' },
      { label: 'NovaTech — Convention HCR', status: 'Relance prévue', tone: 'info' },
    ],
  },
  {
    id: 'soltea',
    eyebrow: 'Taxe d’apprentissage',
    eyebrowColor: 'bg-sky-100 text-sky-700',
    title:
      'Fléchages SOLTéA : recueillez les choix de vos clients, on fait le reste.',
    description:
      "Vos clients vous indiquent les établissements qu'ils souhaitent soutenir. Déclaro configure automatiquement les portefeuilles sur Net-entreprises.fr et exécute les fléchages directement sur SOLTéA, la plateforme officielle gérée par la Caisse des Dépôts.",
    paragraphs: [
      "La taxe d'apprentissage représente 0,68 % de la masse salariale. Elle se divise en deux parts : 87 % (0,59 %) collectés via la DSN pour financer l'apprentissage, et 13 % (0,09 %) qui constituent le solde — c'est précisément ce solde que la plateforme vous aide à répartir.",
      "Ce solde est déclaré et versé via la DSN, collecté par l'URSSAF, puis sa répartition vers les établissements habilités s'effectue obligatoirement sur SOLTéA. C'est l'unique canal autorisé : Déclaro l'industrialise pour votre cabinet.",
    ],
    tags: [
      '100 % des écoles disponibles sur SOLTéA',
      'Récupération des choix clients N-1',
      'Configuration Net-entreprises automatisée',
      'Période de fléchage configurable',
      'Suivi jusqu’au paiement',
      'Rapports d’activité',
    ],
    cta: { label: 'Découvrir le module SOLTéA', href: '#rdv' },
    mockupTitle: 'Campagne SOLTéA 2026',
    mockupMeta: 'Solde de 13 % — 342 clients accompagnés',
    mockupRows: [
      { label: 'Lycée Saint-Joseph — 4 200 €', status: 'Fléché', tone: 'ok' },
      { label: 'CFA Région Île-de-France — 8 750 €', status: 'Fléché', tone: 'ok' },
      { label: 'École Polytechnique — 12 000 €', status: 'En attente du client', tone: 'pending' },
      { label: 'IUT de Toulouse — 3 100 €', status: 'Pré-configuré', tone: 'info' },
    ],
  },
  {
    id: 'pilotage',
    eyebrow: 'Tableau de bord',
    eyebrowColor: 'bg-violet-100 text-violet-700',
    title:
      'Pilotez l’avancement de tout votre cabinet, en temps réel.',
    description:
      "Un espace centralisé pour suivre l'avancement de toutes les démarches, visualiser la charge des collaborateurs, consulter des statuts simples et archiver tous les bordereaux d'un seul clic.",
    paragraphs: [
      "Le tableau de bord agrège l'ensemble des campagnes (formation, SOLTéA, paritarisme) et expose des indicateurs lisibles, partageables avec vos associés et clients.",
    ],
    tags: [
      'Vue cabinet · vue collaborateur',
      'Statuts en clair',
      'Archive consultable 5 ans',
      'Export PDF & CSV',
      'Alertes intelligentes',
      'Reporting partageable',
    ],
    cta: { label: 'Voir le tableau de bord', href: '#rdv' },
    mockupTitle: 'Pilotage cabinet · Février 2026',
    mockupMeta: '6 collaborateurs · 412 dossiers actifs',
    mockupRows: [
      { label: 'Émilie L. — 84 dossiers', status: '92 % traités', tone: 'ok' },
      { label: 'Karim B. — 71 dossiers', status: '78 % traités', tone: 'ok' },
      { label: 'Sophie R. — 66 dossiers', status: '54 % traités', tone: 'pending' },
      { label: 'Marc D. — 53 dossiers', status: 'À démarrer', tone: 'info' },
    ],
  },
];

export const dashboard = {
  eyebrow: 'Pilotage cabinet',
  title: 'Un tableau de bord pensé pour les associés et les collaborateurs.',
  subtitle:
    "Déclaro centralise l'ensemble de vos campagnes administratives dans une interface lisible, partageable et collaborative.",
  arguments: [
    {
      icon: Activity,
      title: 'Suivi en temps réel',
      description:
        "Chaque bordereau, chaque fléchage, chaque relance est tracé. Vous savez en un coup d'œil où en est le cabinet.",
    },
    {
      icon: BadgeCheck,
      title: 'Statuts simples et clairs',
      description:
        "« Préparé », « Envoyé », « Payé », « Relancé » — un langage commun pour tous les collaborateurs.",
    },
    {
      icon: Archive,
      title: 'Archivage en 1 clic',
      description:
        "Tous les bordereaux et accusés de réception sont rangés, datés et exportables instantanément.",
    },
    {
      icon: Clock,
      title: 'Temps moyen divisé par 4',
      description:
        "Nos cabinets clients traitent en moyenne 4 fois plus de dossiers par jour qu'avec un process manuel.",
    },
  ],
};

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: Activity,
    title: 'Suivi en temps réel',
    description:
      'Visualisez instantanément l’état de chaque déclaration, sans avoir à relancer vos collaborateurs.',
  },
  {
    icon: Headphones,
    title: 'Assistance réactive en 5 min',
    description:
      'Une équipe support dédiée aux cabinets, joignable au numéro vert avec un temps de réponse moyen de 5 minutes.',
  },
  {
    icon: Zap,
    title: 'Zéro perte de temps',
    description:
      'Imports automatiques, modèles préremplis et workflows guidés : vos collaborateurs gardent leur énergie pour le conseil.',
  },
  {
    icon: Wallet,
    title: 'Suivi jusqu’au paiement',
    description:
      'Déclaro suit les versements et les accusés de réception, et vous alerte au moindre écart.',
  },
  {
    icon: Archive,
    title: 'Archive en 1 clic',
    description:
      'Conservez tous vos bordereaux, attestations et historiques dans une archive consultable pendant 5 ans.',
  },
  {
    icon: Workflow,
    title: 'Zéro friction',
    description:
      'Aucune installation, pas de plug-in, pas de migration : un simple navigateur suffit pour démarrer.',
  },
  {
    icon: UserCheck,
    title: 'Interlocuteur dédié',
    description:
      "Chaque cabinet est suivi par un référent unique qui connaît votre structure et vos process.",
  },
  {
    icon: Sparkles,
    title: 'Ateliers quotidiens en février',
    description:
      "Pendant la campagne de février, nous animons un atelier de 30 minutes chaque matin pour répondre à vos questions.",
  },
  {
    icon: Paintbrush,
    title: 'Marque blanche',
    description:
      "Bordereaux et emails reprennent l'identité de votre cabinet : logo, couleurs, signature, mentions.",
  },
];

export type SecurityPillar = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const security = {
  eyebrow: 'Sécurité & conformité',
  title: 'Votre tranquillité, notre priorité.',
  subtitle:
    "Déclaro est construit pour les cabinets : confidentialité absolue, conformité RGPD native, hébergement souverain en France.",
  pillars: [
    {
      icon: Lock,
      title: 'Chiffrement des données',
      description:
        "Toutes les données sont chiffrées en transit (TLS 1.3) et au repos (AES-256), sur des serveurs basés en France.",
    },
    {
      icon: ScrollText,
      title: 'Transparence',
      description:
        "Politique de confidentialité claire, registre des traitements public et journalisation détaillée de toute action.",
    },
    {
      icon: Target,
      title: 'Minimisation des données',
      description:
        "Nous ne collectons que les données strictement nécessaires à la production des déclarations.",
    },
    {
      icon: UserCog,
      title: 'Respect des droits',
      description:
        "Accès, rectification, portabilité, effacement : vos clients peuvent exercer leurs droits en quelques clics.",
    },
    {
      icon: BadgeCheck,
      title: 'Consentement explicite',
      description:
        "Tout traitement repose sur une base légale documentée et, lorsqu'il le faut, un consentement explicite et révocable.",
    },
    {
      icon: FileCheck2,
      title: 'Registre des données',
      description:
        "Un registre des traitements complet, mis à jour en continu, à disposition de votre DPO.",
    },
  ] as SecurityPillar[],
  certifications: [
    { label: 'Conforme RGPD', sub: 'Hébergement en France' },
    { label: 'ISO 27001', sub: 'Sécurité de l’information' },
  ],
};

export const booking = {
  eyebrow: 'Activez Déclaro',
  title: 'Gagnez du temps et de l’argent.',
  subtitle:
    "Réservez une démonstration de 30 minutes avec un référent. Nous configurons votre espace cabinet pendant l'appel.",
  bullets: [
    'Démonstration personnalisée à votre cabinet',
    'Import gratuit de votre portefeuille N-1',
    'Activation immédiate, sans engagement',
  ],
  cta: { label: 'Réserver mon créneau', href: '#rdv' },
};

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: 'Pourquoi changer de solution si nous traitons déjà nos déclarations en interne ?',
    answer:
      "Déclaro ne remplace pas votre savoir-faire : il l'industrialise. Vos collaborateurs continuent de superviser les dossiers, mais la plateforme automatise la production, l'envoi et le suivi. Les cabinets équipés traitent en moyenne 4 fois plus de dossiers à effectifs constants.",
  },
  {
    question: 'Que se passe-t-il en cas de départ d’un collaborateur ?',
    answer:
      "Tous les dossiers sont stockés dans l'espace cabinet, pas dans l'espace personnel d'un collaborateur. La réaffectation d'un portefeuille se fait en un clic, sans perte d'information ni de pièce.",
  },
  {
    question: 'Plusieurs collaborateurs peuvent-ils travailler en même temps sur le même client ?',
    answer:
      "Oui. Déclaro est nativement collaboratif : les rôles, droits et statuts sont synchronisés en temps réel. Vous pouvez assigner un dossier à un binôme et suivre la contribution de chacun.",
  },
  {
    question: 'Comment les bordereaux sont-ils envoyés aux clients ?',
    answer:
      "Les bordereaux partent depuis l'adresse email de votre cabinet (ou de chaque collaborateur), avec votre signature, vos couleurs et vos mentions légales. Les clients reçoivent un email natif, pas un email « via Déclaro ».",
  },
  {
    question: 'Peut-on personnaliser les bordereaux à l’image du cabinet ?',
    answer:
      "Oui, intégralement. Logo, couleurs, polices, signature, mentions et conditions générales sont paramétrables. Le mode marque blanche est inclus dans toutes les offres.",
  },
  {
    question: 'Comment sont sécurisées les données de mes clients ?',
    answer:
      "Toutes les données sont hébergées en France, chiffrées en transit et au repos. Déclaro est conforme RGPD et certifié ISO 27001. Un DPO est joignable à dpo@declaro.fr pour toute demande.",
  },
  {
    question: 'Pourquoi Déclaro est-il gratuit ?',
    answer:
      "Déclaro est partenaire de communication de l'Ordre des Experts-Comptables : la plateforme est financée par un modèle B2B distinct du cabinet utilisateur. Vous bénéficiez ainsi de toutes les fonctionnalités sans coût caché ni limite par dossier.",
  },
  {
    question: 'Comment Déclaro gère-t-il les fléchages SOLTéA ?',
    answer:
      "Vous collectez les choix de vos clients dans Déclaro (établissements à soutenir, montants). La plateforme configure automatiquement les portefeuilles sur Net-entreprises.fr puis exécute les fléchages sur SOLTéA, l'unique canal officiel de répartition du solde de 13 % de la taxe d'apprentissage.",
  },
];

export const footer = {
  baseline: 'La plateforme officielle des cabinets d’expertise comptable.',
  menu: [
    { label: 'Fonctionnalités', href: '#fonctionnalites' },
    { label: 'Avantages', href: '#avantages' },
    { label: 'Éthique', href: '#securite' },
    { label: 'Activation', href: '#rdv' },
    { label: 'RGPD', href: '#securite' },
  ],
  links: [
    { label: 'Base de connaissances', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'Mentions légales', href: '#' },
    { label: 'Politique de cookies', href: '#' },
  ],
};

export const icons = {
  Mail,
  MessageSquare,
  Send,
  Users,
  BarChart3,
  ShieldCheck,
  RefreshCcw,
};
