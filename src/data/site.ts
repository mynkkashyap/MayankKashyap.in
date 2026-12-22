export interface EcosystemNode {
  id: string;
  label: string;
  short: string;
  category: 'Primary' | 'Brand' | 'Clinical' | 'Research' | 'Code' | 'Social';
  description: string;
  href?: string;
  copyValue?: string;
  ctaLabel: string;
  cx: number;
  cy: number;
  radius: number;
  accent: string;
}
export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  volume: string;
  issue: string;
  pages: string;
  publishedLabel: string;
  datePublished: string;
  doi: string;
  doiUrl: string;
  researchGateProfileUrl: string;
  researchGatePaperUrl: string;
  summary: string;
  tags: string[];
}
export const SITE = {
  name: 'Dr. Mayank Kashyap',
  shortName: 'Mayank Kashyap',
  initials: 'MK',
  role: 'MBBS Intern',
  hospital: 'Sharda Hospital',
  city: 'Greater Noida',
  region: 'Uttar Pradesh, India',
  domain: 'mayankkashyap.in',
  url: 'https://mayankkashyap.in',
  otherDomain: 'doctormayank.com',
  medHub: 'medscience.in',
  email: 'mynkkashyap@gmail.com',
  photoUrl: 'https://medscience.in/_astro/mayank_ZEBszQ.webp',
  socials: {
    githubHandle: 'mynkkashyap',
    githubUrl: 'https://github.com/mynkkashyap',
    instagramHandle: 'mayankk0205',
    instagramUrl: 'https://instagram.com/mayankk0205',
    snapchatId: 'drmayankkk',
    researchGateUrl:
      'https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119',
  },
  description:
    'Portfolio of Dr. Mayank Kashyap — MBBS Intern at Sharda Hospital, Greater Noida building zero-dependency clinical calculators and Astro web systems.',
} as const;
export const PUBLICATIONS: Publication[] = [
  {
    id: 'cervical-cancer-gbn-2025',
    title:
      'AWARENESS OF CERVICAL CANCER AMONG ADULT FEMALES IN THE URBAN RESETTLEMENT AREA OF GAUTAM BUDDH NAGAR DISTRICT: A CROSS-SECTIONAL STUDY',
    authors: [
      'Anshu Singh',
      'Prem Kumar',
      'Akansha Kalra',
      'Nikhil Rajput',
      'Prateek Khare',
      'Mayank Kashyap',
    ],
    journal: 'International Journal of Academic Medicine and Pharmacy',
    volume: '7',
    issue: '3',
    pages: '90–94',
    publishedLabel: 'May 2025',
    datePublished: '2025-05',
    doi: '10.47009/jamp.2025.7.3.18',
    doiUrl: 'https://doi.org/10.47009/jamp.2025.7.3.18',
    researchGateProfileUrl: SITE.socials.researchGateUrl,
    researchGatePaperUrl:
      'https://www.researchgate.net/publication/391715042_AWARENESS_OF_CERVICAL_CANCER_AMONG_ADULT_FEMALES_IN_THE_URBAN_RESETTLEMENT_AREA_OF_GAUTAM_BUDDH_NAGAR_DISTRICT_A_CROSS-SECTIONAL_STUDY',
    summary:
      'Cross-sectional community study examining awareness of cervical cancer, HPV infection, and preventive measures among adult females in an urban resettlement area of Gautam Buddh Nagar district, highlighting the need for targeted educational interventions.',
    tags: ['Cross-Sectional Study', 'Public Health', 'HPV & Screening', 'Gautam Buddh Nagar'],
  },
];

export const ECG_PRESETS = [
  { id: 'sinus', label: 'Sinus 72', bpm: 72, status: 'NORMAL SINUS · WARD ROUNDS' },
  { id: 'ward', label: 'Ward Call 96', bpm: 96, status: 'SINUS TACHY · NIGHT DUTY' },
  { id: 'ship', label: 'Ship Mode 118', bpm: 118, status: 'CAFFEINATED · SHIPPING ASTRO' },
  { id: 'pause', label: 'Pause', bpm: 0, status: 'TELEMETRY HOLD · STANDBY' },
] as const;

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'primary',
    label: 'mayankkashyap.in',
    short: 'mayankkashyap.in',
    category: 'Primary',
    description:
      'Flagship Astro static portfolio deployed on Cloudflare Pages edge — telemetry, clinical labs, and active rotation log.',
    href: 'https://mayankkashyap.in',
    copyValue: 'mayankkashyap.in',
    ctaLabel: 'Copy Domain',
    cx: 320,
    cy: 190,
    radius: 30,
    accent: 'var(--accent)',
  },
  {
    id: 'doctormayank',
    label: 'doctormayank.com',
    short: 'doctormayank.com',
    category: 'Brand',
    description:
      'Companion personal clinical domain reserved for long-term medical identity, academic profile, and patient-facing notes.',
    href: 'https://doctormayank.com',
    ctaLabel: 'Visit Domain',
    cx: 155,
    cy: 95,
    radius: 22,
    accent: 'var(--accent-alt)',
  },
  {
    id: 'medscience',
    label: 'medscience.in',
    short: 'medscience.in',
    category: 'Clinical',
    description:
      'Educational clinical calculator and reference hub hosting fast Astro components with explicit formulas and guidelines.',
    href: 'https://medscience.in',
    ctaLabel: 'Open Hub',
    cx: 495,
    cy: 95,
    radius: 22,
    accent: 'var(--ecg)',
  },
  {
    id: 'sharda',
    label: 'Sharda Hospital',
    short: 'Sharda Hosp.',
    category: 'Clinical',
    description:
      'Compulsory Rotating Medical Internship (MBBS) site in Greater Noida — bedside medicine, triage, and ward workflows.',
    copyValue: 'Sharda Hospital, Greater Noida, UP',
    ctaLabel: 'Copy Location',
    cx: 120,
    cy: 265,
    radius: 20,
    accent: 'var(--accent)',
  },
  {
    id: 'github',
    label: 'GitHub · @mynkkashyap',
    short: 'GitHub',
    category: 'Code',
    description:
      'Open Astro templates, standalone Web Component clinical calculators, and Cloudflare Pages deployment pipelines.',
    href: 'https://github.com/mynkkashyap',
    ctaLabel: 'Open GitHub',
    cx: 320,
    cy: 320,
    radius: 21,
    accent: 'var(--ecg)',
  },
  {
    id: 'instagram',
    label: 'Instagram · @mayankk0205',
    short: 'Instagram',
    category: 'Social',
    description:
      'Snapshots from internship life in Greater Noida, travel logs, and behind-the-scenes builds.',
    href: 'https://instagram.com/mayankk0205',
    ctaLabel: 'Open Instagram',
    cx: 515,
    cy: 255,
    radius: 20,
    accent: 'var(--accent-alt)',
  },
  {
    id: 'snapchat',
    label: 'Snapchat · drmayankkk',
    short: 'Snapchat',
    category: 'Social',
    description:
      'Quick ward-shift updates and direct messaging. Tap to copy handle drmayankkk.',
    copyValue: 'drmayankkk',
    ctaLabel: 'Copy Snap ID',
    cx: 445,
    cy: 322,
    radius: 17,
    accent: '#fde047',
  },
];
