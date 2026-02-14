export interface Project {
  title: string
  description: string
  impact: string
  tech: string[]
  builtAt: string
  category: 'platforms' | 'fintech' | 'data' | 'gaming'
}

export const projects: Project[] = [
  {
    title: 'txTsuko',
    description: 'Payment processing and fee management platform with NestJS backend, React frontend, and session-based SSO authentication. Includes event-driven data indexing for account tracking.',
    impact: 'Core product powering the transaction processing ecosystem at txFusion.',
    tech: ['React', 'NestJS', 'TypeScript', 'AWS CDK', 'Fargate', 'SSO'],
    builtAt: 'txFusion',
    category: 'fintech',
  },
  {
    title: 'Lido Platform',
    description: 'Maintained and enhanced a financial services platform (React/Next.js) with rewards and analytics pages. Built a new NestJS backend API with caching and rate limiting, plus an open-source NPM SDK.',
    impact: 'Served a large-scale financial services user base with real-time data.',
    tech: ['React', 'Next.js', 'NestJS', 'TypeScript', 'NPM SDK'],
    builtAt: 'Shard Labs',
    category: 'fintech',
  },
  {
    title: 'Apollo / Themis / Ares',
    description: 'Suite of 3 ecosystem web apps: Apollo (analytics & asset management), Themis (governance platform with community voting), and Ares (guild management with Discord integration).',
    impact: 'Full ecosystem of tools for a community of thousands of active users.',
    tech: ['React', 'Node.js', 'REST APIs', 'MongoDB', 'Discord API'],
    builtAt: 'Mirai Labs',
    category: 'platforms',
  },
  {
    title: 'EBC Gaming Tools',
    description: 'Data ingestion pipelines from external APIs to MongoDB, analysis tools with charts, a custom marketplace for asset trading, and real-time listing alerts.',
    impact: 'End-to-end gaming analytics and trading platform used daily by the community.',
    tech: ['React', 'Node.js', 'MongoDB', 'Websockets', 'Data Pipelines'],
    builtAt: 'EBC Gaming',
    category: 'gaming',
  },
  {
    title: 'PEPData',
    description: 'Full-stack anti-money laundering compliance system with dynamic form components, complex validations, and regulatory data processing using React and Node.js/Express.',
    impact: 'Compliance platform helping businesses meet AML regulatory requirements.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    builtAt: 'Freelance',
    category: 'fintech',
  },
  {
    title: 'Doppio Games',
    description: 'Voice-activated game for the Netflix 3% Challenge using Google Interactive Canvas, plus the Doppio ID gamer progress tracking infrastructure with voice assistant integrations.',
    impact: 'Shipped a Netflix-partnered game reaching a broad consumer audience.',
    tech: ['React', 'Node.js', 'MongoDB', 'Alexa Skills', 'Google Assistant'],
    builtAt: 'Freelance',
    category: 'gaming',
  },
]

export const categories = [
  { key: 'all', label: 'All' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'fintech', label: 'Fintech' },
  { key: 'data', label: 'Data' },
  { key: 'gaming', label: 'Gaming' },
] as const
