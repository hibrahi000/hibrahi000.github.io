import { ProjectItem } from '../types/portfolio.types';

/**
 * Modular Project Registry:
 * Add any new project object to `PROJECTS_DATA` and it automatically renders
 * as a structured Bento card in the Projects section.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fitcheck-ai',
    title: 'FitCheck — AI Clothing Fit Predictor',
    subtitle: 'React Native (Expo), TypeScript/Node.js Core API & Python/FastAPI OCR/Vision Service',
    status: '2025 – Present • Full-Stack & AI System',
    category: 'Distributed Backend & Mobile Platform',
    repositoryUrl: 'https://github.com/hibrahi000/fitcheck',
    summary:
      'Built a React Native (Expo), TypeScript/Node.js, Prisma/PostgreSQL platform (JWT/bcrypt auth, Zod validation) with a Python/FastAPI Tesseract OCR and OpenAI Vision pipeline to parse and normalize brand size charts.',
    highlights: [
      {
        anchor: 'Hybrid OCR + Vision Microservice:',
        detail:
          'Python/FastAPI service combining Tesseract OCR with an OpenAI Vision fallback to parse unstructured brand size charts into strict normalized JSON schemas.',
      },
      {
        anchor: 'Type-Safe Core API & Security:',
        detail:
          'Node.js, Express, and TypeScript backend powered by Prisma ORM, PostgreSQL, and Redis, enforcing JWT/bcrypt authentication, Zod validation middleware, and hot-reload-safe connection pooling.',
      },
      {
        anchor: 'Cross-Platform Mobile Experience:',
        detail:
          'React Native (Expo) mobile client with biometric measurement calibration, garment chart scanning, dimensional ease breakdowns, and post-purchase fit feedback.',
      },
    ],
    techStack: [
      'TypeScript',
      'Node.js',
      'React Native (Expo)',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Prisma ORM',
      'Redis',
      'Zod',
      'Tesseract OCR',
      'OpenAI Vision API',
      'Docker',
    ],
  },
  {
    id: 'annuities-payout',
    title: 'Annuities Payout Platform',
    subtitle: 'Financial Payout Dashboard, Integer-Cent Amortization Engine & ACID PostgreSQL Architecture',
    status: '2026 – Present • FinTech System',
    category: 'Financial Engineering & Full-Stack Platform',
    repositoryUrl: 'https://github.com/hibrahi000/annuities-payout',
    summary:
      'Engineered a TypeScript, Node.js, React, and PostgreSQL payout dashboard and API with integer-cent amortization precision, ACID transaction and idempotency patterns, and automated GitHub Actions CI.',
    highlights: [
      {
        anchor: 'Integer-Cent & Decimal Financial Precision:',
        detail:
          'Executes annuity amortization across Monthly, Quarterly, and Annual frequencies in integer cents with 0%-APR edge-case handling and final-period penny reconciliation down to $0.00.',
      },
      {
        anchor: 'ACID Transactions, Row Locking & Idempotency:',
        detail:
          'Designed around explicit PostgreSQL BEGIN/COMMIT transactions with SELECT ... FOR UPDATE row locking and UNIQUE Idempotency-Key constraints to prevent concurrent double-disbursements.',
      },
      {
        anchor: 'Full-Stack Dashboard & Automated CI:',
        detail:
          'Clean React + Vite policy dashboard and payout estimator paired with modular Express API routes, Docker Compose PostgreSQL setup, and GitHub Actions CI running install, build, and tests.',
      },
    ],
    techStack: [
      'TypeScript',
      'Node.js',
      'Express.js',
      'React',
      'PostgreSQL',
      'Docker',
      'GitHub Actions',
      'REST APIs',
    ],
  },
];
