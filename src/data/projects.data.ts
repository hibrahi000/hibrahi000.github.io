import { ProjectItem } from '../types/portfolio.types';

/**
 * Modular Project Registry:
 * Add any new project object to `PROJECTS_DATA` and it automatically renders
 * as a structured Bento card in the Projects section.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fitcheck-ai',
    title: 'FitCheck — AI-Driven Apparel Fit Engine',
    subtitle: 'Cross-Platform Mobile Client, Node.js/TypeScript Core API & Async OCR/Vision Pipeline',
    status: 'Active Architecture • Full-Stack & AI System',
    category: 'Distributed Backend & Mobile Platform',
    repositoryUrl: 'https://github.com/hibrahi000/fitcheck',
    summary:
      'Developing an advanced cross-platform clothing fit optimization system utilizing React Native (Expo), a Node.js and TypeScript backend API, Prisma ORM, and PostgreSQL. Integrates an asynchronous OCR (Tesseract) and OpenAI Vision API ingestion pipeline for structural analysis of sizing metrics, anchored by a machine learning feedback loop providing personalized clothing size recommendations.',
    highlights: [
      {
        anchor: 'Hybrid OCR + Vision Ingestion:',
        detail:
          'Asynchronous worker pipeline combining Tesseract OCR with the OpenAI Vision API to extract structured garment measurements from unstructured care labels and sizing charts.',
      },
      {
        anchor: 'Type-Safe Core Engine:',
        detail:
          'Node.js & TypeScript backend powered by Prisma ORM and PostgreSQL, managing normalized brand geometry schemas, user biometric profiles, and low-latency fit scoring.',
      },
      {
        anchor: 'Closed-Loop Fit Personalization:',
        detail:
          'Post-purchase drape and comfort feedback loop that continuously recalibrates ease allowances across Chest, Shoulder, and Torso dimensions.',
      },
    ],
    techStack: [
      'Node.js',
      'TypeScript',
      'React Native (Expo)',
      'Prisma ORM',
      'PostgreSQL',
      'REST APIs',
      'Tesseract OCR',
      'OpenAI Vision API',
    ],
  },
  {
    id: 'annuities-payout',
    title: 'Annuities Payout & Amortization Engine',
    subtitle: 'High-Accuracy Financial Calculation & Policy Payout Pipeline with PostgreSQL Persistence',
    status: 'Production Architecture • FinTech System',
    category: 'Financial Engineering & Backend Microservice',
    repositoryUrl: 'https://github.com/hibrahi000/annuities-payout',
    summary:
      'High-precision financial microservice built in TypeScript, Node.js, Express, and PostgreSQL. Implements deterministic annuity amortization schedules using periodic interest rate compounding, strict integer-cent currency arithmetic to eliminate IEEE 754 floating-point drift, zero-interest edge case handling, and final-period cent balance reconciliation to zero.',
    highlights: [
      {
        anchor: 'Integer-Cent Currency Math:',
        detail:
          'Eliminates floating-point rounding errors across high-frequency financial disbursements by executing all principal, interest, and payout calculations in integer cents.',
      },
      {
        anchor: 'Periodic Compounding & Amortization:',
        detail:
          'Computes exact payout schedules across Monthly, Quarterly, and Annual frequencies with period-by-period interest deduction, principal reduction, and remaining balance tracking.',
      },
      {
        anchor: 'Resilient API & Database Persistence:',
        detail:
          'Modular Express routing, defensive input validation with typed HTTP error contracts, and ACID-compliant PostgreSQL integration for policy and payout history.',
      },
    ],
    techStack: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'Financial Mathematics',
      'REST APIs',
      'Docker',
    ],
  },
];
