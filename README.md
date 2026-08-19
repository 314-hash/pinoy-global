<div align="center">

# 🇵🇭 PinoyGlobal
### Global Filipino Talent Marketplace & Fair-Rate Employment Intelligence Platform

[![CI Pipeline](https://github.com/pinoyglobal/platform/actions/workflows/ci.yml/badge.svg)](https://github.com/pinoyglobal/platform)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Production%20Ready-black?logo=vercel)](https://vercel.com)

**PinoyGlobal** is an enterprise-grade employment intelligence platform designed to empower Filipino professionals to discover legitimate international vacancies, identify verified global employers, know their true global market value, and apply directly to official company career ATS portals — with zero intermediary agency fees or dead links.

[Explore Live Vacancies](http://localhost:3000/jobs) • [Companies Hiring Now](http://localhost:3000/companies) • [Check Fair Market Pay](http://localhost:3000/fair-rate-checker) • [Documentation](#architecture)

---

</div>

## 🌟 Mission & Anti-Lowball Principle

Filipino talent should compete globally based on skills and market value, not be automatically discounted because they are located in the Philippines.

**PinoyGlobal** is not a generic job scraper. It is a **Global Employment Intelligence Engine** that provides:
1. **Direct Employer Application Engine**: Links directly to official employer ATS portals (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, BambooHR). No aggregator loops (LinkedIn/Indeed).
2. **Active Vacancy & Dead-Link Recovery**: Continuous Scrapling adaptive element crawler detecting 404s/expired links and auto-recovering the canonical employer link.
3. **Fair Rate Engine (0–100)**: Calculates non-discounted market value (Global Enterprise, Regional Remote, PH Top Tier).
4. **Job Authenticity & Anti-Scam Shield**: Flags Telegram/WhatsApp scam patterns, phishing portals, and pay-to-work loops.
5. **🇵🇭 Filipino-Friendly Filter**: Evidence-based compatibility ranking (Verified contractor payroll via Wise/Deel, APAC overlap, verified alumni).
6. **High-Demand Direct Roles**: Dedicated coverage of Executive AI Virtual Assistants, Short-Form Video Social Media Managers, E-Commerce Operators, Real Estate Coordinators, and Telehealth Medical VAs.
7. **AI Career Copilot & Resume Intelligence**: Database-grounded conversational search and ATS keyword gap auditing.

---

## 🏗️ Architecture & Open-Source Foundations

The ingestion and normalization pipeline integrates lessons and architectures from open-source job intelligence tools:
- **`Scrapling`**: Adaptive DOM element extraction, concurrent crawling, pause/resume, blocked-request detection, robots.txt compliance.
- **`Job Seek` & `ats-scrapers`**: 50+ reusable ATS adapters, continuous career-page monitoring, canonical deduplication.
- **`freehire` & `ATS Job Scraper`**: Direct public ATS API discovery (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, BambooHR, Personio, Recruitee, Breezy).
- **`CareerPulse`**: Application button extraction and destination validation.

```
[ ATS Feeds / Public APIs / Scrapling Crawler ] (Greenhouse, Lever, Ashby, Workday, iCIMS)
                 │
                 ▼
     ┌───────────────────────┐
     │ Ingestion & Normalizer│ ──► [ Schema Validation & Entity Parsing ]
     └───────────────────────┘
                 │
                 ▼
     ┌───────────────────────┐
     │ Deduplication Engine  │ ──► [ Cross-Source Fuzzy Fingerprint Matching ]
     └───────────────────────┘
                 │
                 ▼
     ┌─────────────────────────────────────────────────────────┐
     │                  Intelligence Pipeline                  │
     │  ├─ Active Company Discovery (active_hiring_score)      │
     │  ├─ Dead-Link Self-Healing & Scrapling Recovery         │
     │  ├─ Fair Rate Engine (Global vs APAC vs PH Competitive) │
     │  ├─ Authenticity & Anti-Scam Verification Shield        │
     │  └─ Filipino Compatibility & Direct B2B Payout Index    │
     └─────────────────────────────────────────────────────────┘
                 │
                 ▼
    [ Canonical Vacancy with Direct Apply Link ] ──► [ Candidate Application ]
```

---

## 📊 Real-Time CSV Datasets & API Endpoints

- **Active Companies Hiring Now**: [`public/data/active_companies.csv`](public/data/active_companies.csv) (download via `/api/export/active-companies`)
- **Active Direct Job Listings**: [`public/data/active_jobs.csv`](public/data/active_jobs.csv) (download via `/api/export/active-jobs`)
- **Direct Employer Directory**: [`public/data/direct_companies.csv`](public/data/direct_companies.csv) (download via `/api/export/direct-companies`)
- **Direct Requisitions**: [`public/data/direct_jobs.csv`](public/data/direct_jobs.csv) (download via `/api/export/direct-jobs`)
- **Dead-Link Revalidation Suite**: `POST /api/revalidate-vacancies`

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Sync database schema
npx prisma generate
npx prisma db push

# 3. Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to access the application.

---

## 🛡️ License

MIT License. Designed and engineered for global Filipino professionals.
