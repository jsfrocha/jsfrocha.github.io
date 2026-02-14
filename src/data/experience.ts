export interface ExperienceEntry {
  role: string
  company: string
  period: string
  location: string
  bullets: string[]
  tech: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Full-Stack Developer',
    company: 'txFusion',
    period: '2023 – Present',
    location: 'Remote',
    bullets: [
      'Part of the R&D team building multiple PoCs and MVPs on top of a high-throughput transaction processing platform.',
      'Built txTsuko, a payment processing and fee management platform, with NestJS backend, React frontend, and session-based authentication (SSO).',
      'Created an event-driven data indexing service to track account creation and deployed payment processors across the platform.',
      'Architected AWS deployment infrastructure using CDK (Fargate) with CI/CD via GitHub Actions for automated builds and deployments.',
    ],
    tech: ['React', 'NestJS', 'TypeScript', 'AWS CDK', 'Fargate', 'GitHub Actions'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Shard Labs',
    period: '2022 – 2023',
    location: 'Remote',
    bullets: [
      'Handled all API integrations and backend service interactions across both Backend and Frontend for a services-focused team.',
      'Maintained and enhanced a financial services platform (React/Next.js), adding new feature pages, and built a new NestJS backend API with caching and rate limiting.',
      'Published an open-source SDK on NPM for streamlined API interactions, and created data indexing pipelines for real-time event tracking.',
      'Built a lending platform frontend enabling users to take asset-backed loans, using React and TypeScript.',
    ],
    tech: ['React', 'Next.js', 'NestJS', 'TypeScript', 'NPM SDK', 'Data Pipelines'],
  },
  {
    role: 'R&D Team Lead',
    company: 'Mirai Labs',
    period: '2021 – 2022',
    location: 'Remote',
    bullets: [
      'Led a multidisciplinary team of developers and data scientists aggregating and analysing real-time and historical data, simulating in-game economy outcomes, and applying new game design solutions.',
      'Built 3 ecosystem web apps backed by REST APIs: Apollo (analytics and advanced asset management), Themis (governance platform with community voting), and Ares (guild management with Discord integration).',
    ],
    tech: ['React', 'Node.js', 'REST APIs', 'MongoDB', 'Data Analysis', 'Discord API'],
  },
  {
    role: 'Tech Lead',
    company: 'EBC Gaming',
    period: '2020 – 2021',
    location: 'Remote',
    bullets: [
      'Led development and coordinated all products for an online gaming ecosystem, including simulators and data analysis tools.',
      'Built data ingestion pipelines (external APIs → MongoDB), data analysis tools and charts, a custom marketplace for asset trading, and real-time listing alerts.',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Data Pipelines', 'REST APIs', 'Websockets'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Freelance',
    period: '2018 – 2020',
    location: 'Remote',
    bullets: [
      'PEPData: Developed a full-stack anti-money laundering compliance system with dynamic form components and validations, using React and Node.js/Express.',
      'Doppio Games: Built the frontend for the Netflix 3% Challenge voice-activated game using React with Google Interactive Canvas for Alexa and Google Assistant.',
      'Developed the Doppio ID infrastructure for tracking gamer progress, with React frontend, Node.js + MongoDB backend, and voice assistant integrations.',
      'Onshore Guide: Developed a sailing POI web platform for sailors cruising along the coast of Portugal, using React and Cloud Firestore on Firebase.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Alexa Skills'],
  },
]
