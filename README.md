# Hashmat Ibrahimi

**Senior Software Engineer** with **6+ years of experience** designing high-scale backend systems, federated APIs, and full-stack platforms across **American Express**, **BAE Systems**, and **Wells Fargo**.

📍 **Based in Suwanee, GA** · Open to **Remote (US)** and **relocation for strong growth roles**

[![Portfolio](https://img.shields.io/badge/Portfolio-hibrahi000.github.io-0F7652?style=for-the-badge&logo=safari&logoColor=white)](https://hibrahi000.github.io/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hashmat--ibrahimi-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hashmat-ibrahimi)
[![GitHub](https://img.shields.io/badge/GitHub-hibrahi000-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hibrahi000)

---

## About Me

I specialize in building reliable, low-latency distributed systems and developer-friendly platform tooling—from Tier 0 Federated GraphQL subgraphs adopted across 8+ teams at **American Express**, to high-throughput PostgreSQL API optimization (cutting latency by 70%) at **BAE Systems**, and legacy mainframe modernization at **Wells Fargo**.

### Core Tech Stack

- **Languages & Frontend:** TypeScript, JavaScript, Java, Python, React, React Native
- **Backend & APIs:** Node.js, GraphQL (Apollo Federation), Java / Spring Boot, Express.js, FastAPI, REST
- **Data & Cloud:** PostgreSQL, Prisma ORM, SQL Performance Tuning, AWS (S3, Lambda, CloudWatch, ECS/SQS), Docker, CI/CD (GitHub Actions)

---

## Featured Projects

| Project | Summary | Key Stack |
| :--- | :--- | :--- |
| [**fitcheck**](https://github.com/hibrahi000/fitcheck) | AI-powered apparel fit prediction platform that ingests brand size charts via OCR/LLM pipelines and continuously calibrates fit recommendations from user measurements and post-purchase feedback. | React Native (Expo), TypeScript, Node.js, Python/FastAPI, PostgreSQL, Prisma, Tesseract OCR, OpenAI Vision |
| [**annuities-payout**](https://github.com/hibrahi000/annuities-payout) | Full-stack financial payout engine featuring deterministic integer-cent/decimal amortization schedules, ACID PostgreSQL transactions with locking, idempotent disbursements, and AWS S3 receipt archival. | TypeScript, Node.js, React, PostgreSQL, Docker, AWS (S3, Lambda, CloudWatch), GitHub Actions |

---

## Portfolio Repository (`hibrahi000.github.io`)

This repository also hosts the source code for my live personal portfolio site: **[https://hibrahi000.github.io/](https://hibrahi000.github.io/)**.

### Site Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3 + Lucide React
- **Deployment:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

### Project Structure

```text
├── .github/workflows/
│   └── deploy.yml              # CI/CD workflow for GitHub Pages
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, and print-formatted resume view
│   │   ├── sections/           # Page sections (Hero, Experience, Skills, Projects, Education, Contact)
│   │   └── ui/                 # Reusable UI primitives (BentoCard, Badge, Button, SectionHeader, Toast)
│   ├── data/                   # Typed content configuration (experience, skills, projects, education, profile)
│   ├── styles/
│   │   └── index.css           # Tailwind base imports, custom scrollbars, and @media print rules
│   ├── types/
│   │   └── portfolio.types.ts  # TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run type-check
npm run build
npm run preview
```

### Updating Portfolio Content

All portfolio data lives in `src/data/` (`profile.data.ts`, `experience.data.ts`, `skills.data.ts`, `projects.data.ts`, and `education.data.ts`). Updating any data module automatically refreshes both the web portfolio and the print-formatted resume view (`src/components/layout/PrintResume.tsx`).

## License

MIT © Hashmat Ibrahimi
