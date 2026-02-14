export interface Skill {
  name: string
  category: string
}

export const skillCategories = [
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Redux', 'Styled Components'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'NestJS', 'Express.js', 'GraphQL', 'REST APIs', 'Microservices'],
  },
  {
    label: 'Data',
    skills: ['ETL / Data Pipelines', 'MongoDB', 'PostgreSQL', 'DynamoDB / RDS', 'Redis / Caching'],
  },
  {
    label: 'Infrastructure',
    skills: ['AWS (CDK / Fargate / ECS)', 'Docker', 'CI/CD', 'NGINX / Traefik'],
  },
  {
    label: 'Protocols',
    skills: ['OAuth / SSO', 'Websockets', 'MQTT', 'Firebase / Firestore'],
  },
  {
    label: 'Quality',
    skills: ['Jest / Testing', 'Git'],
  },
]

export const languages = ['Portuguese (Native)', 'English (Fluent)']
