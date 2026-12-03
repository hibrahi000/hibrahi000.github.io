import { ExperienceItem } from '../types/portfolio.types';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'american-express',
    company: 'American Express',
    role: 'Software Engineer',
    location: 'New York, NY',
    period: 'August 2022 – January 2026',
    domain: 'fintech',
    domainLabel: 'Tier-0 Enterprise Fintech',
    isCurrentOrRecent: true,
    headerMetrics: [
      '8+ Federated Teams Adopted',
      '99.9% Availability SLA',
      'Top-3 Migration Contributor',
      'UK / India / France KYC',
    ],
    bullets: [
      {
        anchor: 'ISO 3166-1 GraphQL Scalar Standard:',
        description:
          'Architected a custom GraphQL scalar (Node.js, Apollo Federation) for ISO 3166-1 address validation, adopted by 8+ federated teams to support UK, India, and France KYC compliance.',
        impactTag: '8+ Teams Standard',
      },
      {
        anchor: 'Java/Spring Boot Snapshot Utility:',
        description:
          'Engineered a Java/Spring Boot snapshot testing utility using Jackson recursive schema traversal and path-based field exclusion, stabilizing CI/CD across 8+ microservices teams.',
        impactTag: 'CI/CD Reliability',
      },
      {
        anchor: 'Zero-Downtime Monolith Migration:',
        description:
          'Accelerated a zero-downtime migration from a Node.js/TypeScript GraphQL monolith to Java/Spring Boot federated microservices as a top-3 contributor at 99.9% availability.',
        impactTag: '99.9% Availability',
      },
      {
        anchor: 'Distributed Subgraph Defect Resolution:',
        description:
          'Diagnosed and fixed a critical distributed subgraph type-mapping bug where valid mutations returned null queries, preventing cascading Tier 0 platform failures prior to release.',
        impactTag: 'Zero Prod Outages',
      },
      {
        anchor: 'Resolver Refactoring & Enablement:',
        description:
          'Refactored GraphQL resolvers for an account-to-customer migration; partnered with SRE on Splunk telemetry and E3 rollouts, and built Java/JUnit regression suites and onboarding runbooks.',
      },
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'GraphQL (Apollo Federation)',
      'Node.js',
      'TypeScript',
      'Jackson',
      'JUnit',
      'Splunk',
      'Jenkins',
    ],
  },
  {
    id: 'bae-systems',
    company: 'BAE Systems',
    role: 'Full Stack Developer',
    location: 'New York, NY',
    period: 'July 2021 – August 2022',
    domain: 'defense',
    domainLabel: 'Defense & High-Security Portal',
    headerMetrics: [
      '-70% API Latency (800ms → 240ms)',
      '1M+ Active Users',
      '-30% Prod Incident Tickets',
    ],
    bullets: [
      {
        anchor: '70% API Latency Reduction:',
        description:
          'Cut backend API latency by 70% (800ms to 240ms) by eliminating PostgreSQL N+1 query patterns with batched SQL queries and refactored Node.js/Express.js route handlers.',
        impactTag: '800ms → 240ms',
      },
      {
        anchor: 'Rapid Core API Ownership:',
        description:
          'Assumed ownership of backend APIs (Node.js, TypeScript, Express, Hapi.js, React/Redux) within two weeks, supporting resume processing and clearance verification for 1M+ active users.',
        impactTag: '1M+ Active Users',
      },
      {
        anchor: 'Security Hardening & OpenAPI Standardization:',
        description:
          'Documented REST APIs with OpenAPI/Swagger, hardened document uploads with OAuth 2.0/JWT, and added structured error handling that cut production incident tickets by over 30%.',
        impactTag: '-30% Incidents',
      },
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'Hapi.js',
      'TypeScript',
      'PostgreSQL',
      'React',
      'Redux',
      'OAuth 2.0 / JWT',
      'Swagger / OpenAPI',
      'SQL Query Tuning',
    ],
  },
  {
    id: 'wells-fargo',
    company: 'Wells Fargo',
    role: 'Software Engineer Associate',
    location: 'New York, NY',
    period: 'July 2020 – July 2021',
    domain: 'fintech',
    domainLabel: 'Enterprise Banking & Batch Infrastructure',
    headerMetrics: [
      '1M+ Accounts Processed',
      '500K+ Daily Transactions',
      'COBOL → Spring Batch',
    ],
    bullets: [
      {
        anchor: 'Mainframe-to-Microservices Migration:',
        description:
          'Migrated legacy mainframe COBOL batch jobs to Java, Spring Boot, and Spring Batch microservices processing 1M+ accounts and 500K+ daily transactions; built onboarding runbooks.',
        impactTag: '500K+ Daily Txns',
      },
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Batch',
      'Microservices',
      'JUnit',
      'Jenkins',
    ],
  },
  {
    id: 'strongarm-technologies',
    company: 'StrongArm Technologies',
    role: 'Software Engineer Intern',
    location: 'Brooklyn, NY',
    period: 'January 2020 – June 2020',
    domain: 'iot-enterprise',
    domainLabel: 'Industrial IoT & Telemetry',
    headerMetrics: [
      '10,000+ Active Workers (Walmart)',
      '-60% Deploy Time',
      '-35% QA Overhead',
    ],
    bullets: [
      {
        anchor: 'Enterprise IoT Safety Engine & CI/CD:',
        description:
          'Built Python/SQLAlchemy REST APIs for a Walmart IoT safety platform serving 10,000+ workers; automated Docker/Pytest CI/CD pipelines, cutting deploy time by 60% and QA overhead by 35%.',
        impactTag: '10K+ IoT Workers',
      },
    ],
    technologies: [
      'Python',
      'SQLAlchemy',
      'RESTful APIs',
      'PostgreSQL',
      'Docker',
      'Pytest',
      'CI/CD Automation',
    ],
  },
];
