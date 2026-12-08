import { NavItem, ProfileData } from '../types/portfolio.types';

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'about', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills Matrix' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE_DATA: ProfileData = {
  name: 'Hashmat Ibrahimi',
  headline: 'Software Engineer — Backend, Distributed Systems & Full Stack',
  targetRoles: 'Mid-Level to Senior Software Engineer (Backend / Full Stack)',
  location: 'New York Metro',
  availability: 'Open to Mid-Level & Senior Roles • NYC/NJ, Atlanta, Remote (US) & Relocation',
  yearsOfExperience: '6+ Years',
  summary:
    'Software Engineer with 6+ years of experience building backend services, distributed APIs, and full-stack applications in TypeScript, Node.js, Java/Spring Boot, React, and PostgreSQL. At American Express, I built shared GraphQL validation and Spring Boot testing utilities used across 8+ teams on Tier 0 services. Previously at BAE Systems and Wells Fargo, I cut backend API latency by 70% and migrated legacy COBOL batch workloads to Spring Boot microservices.',
  valueProposition: {
    eyebrow: 'Backend & Distributed Systems Engineering',
    titlePrefix: 'Engineering resilient,',
    titleHighlight: 'high-throughput backend platforms',
    titleSuffix: 'built for scale.',
    description:
      '6+ years building backend microservices, Federated GraphQL subgraphs, and automated test tooling across American Express, BAE Systems, and Wells Fargo.',
  },
  contact: {
    phone: '516-322-8400',
    email: 'hashmat.ibrahimi.21@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/hashmat-ibrahimi',
    linkedinHandle: 'linkedin.com/in/hashmat-ibrahimi',
    githubUrl: 'https://github.com/hibrahi000',
    githubHandle: 'github.com/hibrahi000',
  },
  coreStackPills: [
    'Node.js',
    'TypeScript',
    'Java / Spring Boot',
    'Apollo GraphQL Federation',
    'Express.js',
    'PostgreSQL',
    'React',
    'GitHub Actions & CI/CD',
    'Docker & Cloud Pods',
  ],
  recruiterMetrics: [
    {
      value: '8+ Teams',
      label: 'Platform Adoption',
      context: 'ISO 3166-1 GraphQL validation & Spring Boot snapshot frameworks at Amex',
      accent: 'azure',
    },
    {
      value: '-70%',
      label: 'API Latency Cut',
      context: 'Dropped PostgreSQL & Express response times from 800ms to 240ms at BAE Systems',
      accent: 'emerald',
    },
    {
      value: '99.9%',
      label: 'Zero-Downtime SLA',
      context: 'Top-3 code contributor migrating Node.js monolith to Spring Boot subgraphs',
      accent: 'cyan',
    },
    {
      value: '1M+ Users',
      label: 'Tier-0 Scale',
      context: 'High-security portals & 500K+ daily financial batch transactions',
      accent: 'amber',
    },
  ],
};
