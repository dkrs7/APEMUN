export type CommitteeId = 'UNHRC' | 'UNSC' | 'UNODC' | 'FIA';

export interface CommitteeInfo {
  id: CommitteeId;
  index: string;
  acronym: string;
  name: string;
  category: string;
  portfolioLabel: string;
  summary: string;
  mandate: string;
  portfolios: string[];
}

export const CONFERENCE_INFO = {
  name: 'APEMUN 2026',
  subtitle: 'Model United Nations',
  format: '100% Online via Google Meet',
  dates: '25–27 December 2026',
  duration: '3 Days',
  platform: 'Google Meet',
  itineraryNotice: 'Sent 1 week before the conference',
  email: 'apemun.official@gmail.com',
  mymunUrl: 'https://mymun.com/conferences/apemun-2026',
  logoPath: '/assets/aistudio/02786b6b0e19e27fdb3c4aac139de9c151b7de40_logo-512-v1_1c8848a2.webp',
} as const;

export const COMMITTEES: CommitteeInfo[] = [
  {
    id: 'UNHRC',
    index: '01',
    acronym: 'UNHRC',
    name: 'United Nations Human Rights Council',
    category: 'Human Rights & Humanitarian Law',
    portfolioLabel: 'Member States',
    summary:
      'Intergovernmental body responsible for strengthening the promotion and protection of human rights across the globe.',
    mandate:
      'Delegates examine systemic human rights challenges, draft multilateral resolutions, and negotiate accountability mechanisms across 47 sovereign member delegations.',
    portfolios: [
      'Albania',
      'Algeria',
      'Argentina',
      'Bangladesh',
      'Belgium',
      'Benin',
      'Brazil',
      'Bulgaria',
      'Burundi',
      'Cameroon',
      'Chile',
      'China',
      'Costa Rica',
      "Côte d'Ivoire",
      'Cuba',
      'Dominican Republic',
      'Eritrea',
      'Finland',
      'France',
      'Gambia',
      'Georgia',
      'Germany',
      'Ghana',
      'Honduras',
      'India',
      'Indonesia',
      'Japan',
      'Kazakhstan',
      'Kuwait',
      'Kyrgyzstan',
      'Lithuania',
      'Luxembourg',
      'Malawi',
      'Malaysia',
      'Maldives',
      'Montenegro',
      'Morocco',
      'Netherlands',
      'Paraguay',
      'Qatar',
      'Romania',
      'Somalia',
      'South Africa',
      'Sudan',
      'United Arab Emirates',
      'United States',
      'Viet Nam',
    ],
  },
  {
    id: 'UNSC',
    index: '02',
    acronym: 'UNSC',
    name: 'United Nations Security Council',
    category: 'International Peace & Security',
    portfolioLabel: 'Council Delegations',
    summary:
      'Primary United Nations organ charged with maintaining international peace, security, and crisis response.',
    mandate:
      'Fifteen delegations deliberate on peacekeeping mandates, sanctions regimes, and binding resolutions under high-stakes diplomatic procedure.',
    portfolios: [
      'Algeria',
      'China',
      'Ecuador',
      'France',
      'Japan',
      'Republic of Korea',
      'Malta',
      'Mozambique',
      'Netherlands',
      'Russian Federation',
      'Slovenia',
      'South Africa',
      'Switzerland',
      'United Kingdom',
      'United States',
    ],
  },
  {
    id: 'UNODC',
    index: '03',
    acronym: 'UNODC',
    name: 'United Nations Office on Drugs and Crime',
    category: 'Transnational Justice & Policy',
    portfolioLabel: 'Member Delegations',
    summary:
      'Global authority leading international cooperation against illicit trafficking, organized crime, corruption, and terrorism.',
    mandate:
      'Twenty participating states craft cross-border enforcement frameworks, judicial assistance treaties, and prevention strategies.',
    portfolios: [
      'Afghanistan',
      'Belgium',
      'Bolivia',
      'Brazil',
      'Colombia',
      'Ecuador',
      'Germany',
      'India',
      'Mexico',
      'Morocco',
      'Myanmar',
      'Netherlands',
      'Nigeria',
      'Pakistan',
      'Peru',
      'Thailand',
      'Türkiye',
      'United Kingdom',
      'United States',
      'Uzbekistan',
    ],
  },
  {
    id: 'FIA',
    index: '04',
    acronym: 'FIA',
    name: 'Fédération Internationale de l’Automobile (Formula 1)',
    category: 'Motorsport Governance & Crisis',
    portfolioLabel: 'Drivers & Team Principals',
    summary:
      'Specialized executive motorsport committee bringing together Formula 1 drivers, team principals, and technical leadership.',
    mandate:
      'Thirty-three key paddock figures negotiate technical regulations, cost-cap governance, race stewardship, and sporting accords.',
    portfolios: [
      'Adrian Newey',
      'Alan Permane',
      'Alexander Albon',
      'Andrea Stella',
      'Arvid Lindblad',
      'Ayao Komatsu',
      'Carlos Sainz',
      'Charles Leclerc',
      'Estaban Ocon',
      'Fernando Alonso',
      'Flavio Briatore',
      'Franco Colapinto',
      'Frédéric Vasseur',
      'Gabriel Bortoleto',
      'George Russell',
      'Isack Hadjar',
      'James Vowles',
      'Kimi Antonelli',
      'Laim Lawson',
      'Lance Stroll',
      'Lando Norris',
      'Laurent Mekies',
      'Lewis Hamilton',
      'Marcin Budkowski',
      'Mattia Binotto',
      'Max Verstappen',
      'Nico Hulkenberg',
      'Oliver Bearman',
      'Oscar Piastri',
      'Pierre Gasly',
      'Sergio Perez',
      'Toto Wolff',
      'Valtteri Bottas',
    ],
  },
];

export const TOTAL_ALLOCATIONS = COMMITTEES.reduce(
  (sum, committee) => sum + committee.portfolios.length,
  0
);

export interface FaqItem {
  id: string;
  index: string;
  topic: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'dates-itinerary',
    index: '01',
    topic: 'Schedule & Itinerary',
    question: 'When is APEMUN 2026 taking place, and when will the itinerary be sent?',
    answer:
      'APEMUN 2026 is a 3-day online conference running on 25, 26, and 27 December 2026. The complete conference itinerary—including committee session timings, break schedules, and opening/closing ceremony hours—will be sent to all registered delegates 1 week before the conference.',
  },
  {
    id: 'platform-tech',
    index: '02',
    topic: 'Online Platform & Tech',
    question: 'Which platform hosts the sessions, and what are the technical requirements?',
    answer:
      'All committee sessions, caucuses, and ceremonies will be conducted live on Google Meet. Delegates need a stable internet connection, a working microphone and camera, a Google account, and an up-to-date desktop browser (Chrome, Edge, Safari, or Firefox) or the official Google Meet app on mobile or tablet. Using headphones is recommended for clear audio during moderated debate.',
  },
  {
    id: 'rules-procedure',
    index: '03',
    topic: 'Conference Rules',
    question: 'What rules of procedure and conduct guidelines apply during debate?',
    answer:
      'UNHRC, UNSC, and UNODC follow standard UNA-USA Model United Nations parliamentary procedure (Roll Call, General Speakers’ List, Moderated & Unmoderated Caucuses, Working Papers, and Draft Resolutions). FIA (Formula 1) operates under specialized executive motorsport governance and crisis debate rules. Delegates must maintain diplomatic decorum at all times; plagiarism and AI-generated speeches or resolutions are strictly prohibited.',
  },
  {
    id: 'dress-code',
    index: '04',
    topic: 'Dress Code',
    question: 'What is the required dress code for delegates on Google Meet?',
    answer:
      'Formal Western Business Attire is required throughout all official committee sessions and ceremonies—such as a blazer or suit jacket, collared shirt or formal blouse, and tie or formal attire. Delegates are expected to keep their cameras switched on during formal speeches, motions, and voting.',
  },
  {
    id: 'registration-allocations',
    index: '05',
    topic: 'Registration & Portfolios',
    question: 'How do I register and confirm my country or FIA portfolio?',
    answer:
      'Official registrations are managed through our MyMUN listing at mymun.com/conferences/apemun-2026. You can also browse all 115 allocations in the Country Matrix above and prepare your 1st and 2nd preference dossier on this website. For delegation inquiries or allocation assistance, email apemun.official@gmail.com.',
  },
  {
    id: 'links-access',
    index: '06',
    topic: 'Session Access',
    question: 'How and when will I receive my Google Meet committee links?',
    answer:
      'Your committee Google Meet links and final delegate briefing will be delivered via email alongside the official 3-day itinerary 1 week prior to the conference start on 25 December 2026. Please ensure the email address used on MyMUN is active and checked regularly.',
  },
  {
    id: 'committee-awards',
    index: '07',
    topic: 'Awards & Recognition',
    question: 'What awards are presented in each committee?',
    answer:
      'UNHRC, UNSC, and UNODC present four official awards: Best Delegate, Commendable Delegate, Honorable Delegate, and Best Position Paper. FIA (Formula 1) presents three delegate awards: Best Delegate, Commendable Delegate, and Honorable Delegate (Best Position Paper is not awarded in FIA).',
  },
];

export interface AwardItem {
  index: string;
  title: string;
  eligibility: string;
  description: string;
}

export const COMMITTEE_AWARDS: AwardItem[] = [
  {
    index: '01',
    title: 'Best Delegate',
    eligibility: 'UNHRC · UNSC · UNODC · FIA',
    description:
      'Highest council distinction for exemplary diplomacy, command of procedure, and resolution leadership.',
  },
  {
    index: '02',
    title: 'Commendable Delegate',
    eligibility: 'UNHRC · UNSC · UNODC · FIA',
    description:
      'Recognizes strong substantive debate, coalition building, and sustained diplomatic impact.',
  },
  {
    index: '03',
    title: 'Honorable Delegate',
    eligibility: 'UNHRC · UNSC · UNODC · FIA',
    description:
      'Awarded for constructive negotiation, active floor participation, and policy clarity.',
  },
  {
    index: '04',
    title: 'Best Position Paper',
    eligibility: 'UNHRC · UNSC · UNODC only',
    description:
      'Conferred for rigorous pre-conference research, accurate portfolio representation, and practical proposals.',
  },
];


