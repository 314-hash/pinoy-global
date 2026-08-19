"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INITIAL_JOBS, INITIAL_COMPANIES, INITIAL_OPPORTUNITIES } from "@/lib/mockData";
import { JobCard } from "@/components/jobs/JobCard";
import { CompanyCard } from "@/components/companies/CompanyCard";
import { FairRateCalculator } from "@/components/salary/FairRateCalculator";
import { SalaryBenchmarkChart } from "@/components/salary/SalaryBenchmarkChart";
import { GlobalOpportunityMap } from "@/components/map/GlobalOpportunityMap";
import {
  Globe2,
  Sparkles,
  ShieldCheck,
  Search,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Zap,
  Building2,
  Layers,
  Scale,
  Award,
  Code2,
  Copy,
  Check,
} from "lucide-react";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [copiedTab, setCopiedTab] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<"ts" | "py" | "rust" | "sol">("ts");

  const filteredJobs = INITIAL_JOBS.filter((job) => {
    if (selectedCategory === "VA") return job.skills.some((s) => s.toLowerCase().includes("assistant") || s.toLowerCase().includes("calendar") || s.toLowerCase().includes("notion"));
    if (selectedCategory === "SOCMED") return job.skills.some((s) => s.toLowerCase().includes("social") || s.toLowerCase().includes("tiktok") || s.toLowerCase().includes("capcut"));
    if (selectedCategory === "ECOM") return job.skills.some((s) => s.toLowerCase().includes("shopify") || s.toLowerCase().includes("amazon") || s.toLowerCase().includes("e-commerce"));
    if (selectedCategory === "AI") return job.skills.some((s) => s.toLowerCase().includes("ai") || s.toLowerCase().includes("python") || s.toLowerCase().includes("chatgpt"));
    if (selectedCategory === "FULLSTACK") return job.skills.some((s) => s.toLowerCase().includes("react") || s.toLowerCase().includes("typescript"));
    return true;
  });

  const codeSnippets: Record<string, string> = {
    ts: `// PinoyGlobal ATS Ingestion SDK
import { PinoyGlobalClient } from '@pinoyglobal/sdk';

const client = new PinoyGlobalClient({ apiKey: process.env.PINOY_API_KEY });

// Query verified global vacancies with fair-rate filter
const vacancies = await client.jobs.search({
  query: 'AI Solutions Engineer',
  remotePolicy: 'REMOTE_WORLDWIDE',
  filipinoFriendly: true,
  minFairnessScore: 85,
});

console.log(\`Found \${vacancies.total} direct ATS opportunities\`);`,
    py: `# Python Global Wage Intelligence Query
from pinoyglobal import EmploymentIntelligence

intel = EmploymentIntelligence()
benchmarks = intel.get_fair_rate(
    role="Senior AI Engineer",
    experience_years=5,
    employer_country="USA"
)

print(f"Recommended Fair Pay: \${benchmarks.recommended_hourly_min}-\${benchmarks.recommended_hourly_max}/hr")`,
    rust: `// Rust High-Throughput Scraper Adapter
use pinoyglobal_core::crawler::GreenhouseAdapter;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let crawler = GreenhouseAdapter::new();
    let jobs = crawler.fetch_company_feed("anthropic").await?;
    println!("Normalized {} canonical vacancies", jobs.len());
    Ok(())
}`,
    sol: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title PinoyGlobal Milestone Escrow
contract FairPayEscrow {
    address public immutable talent;
    address public immutable employer;
    uint256 public immutable rateUsdc;

    event MilestoneReleased(uint256 amount);

    constructor(address _talent, uint256 _rateUsdc) {
        talent = _talent;
        employer = msg.sender;
        rateUsdc = _rateUsdc;
    }
}`,
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeCodeTab]);
    setCopiedTab(true);
    setTimeout(() => setCopiedTab(false), 2000);
  };

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none -z-10"></div>

        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/30 text-xs font-semibold text-blue-300 shadow-md shadow-blue-950">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Empowering Filipino Talent with Global Market Parity</span>
            <span className="text-slate-500">•</span>
            <span className="text-amber-400 font-bold">Anti-Lowball Standard</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]">
            Find Global Jobs. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-400">
              Know Your Worth.
            </span>
          </h1>

          {/* Value Prop */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover legitimate international vacancies, identify verified companies, evaluate fair compensation without geographic discounts, and apply directly to official employer career portals.
          </p>

          {/* Search Bar */}
          <div className="pt-4 max-w-2xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `/jobs?q=${encodeURIComponent(searchQuery)}`;
              }}
              className="glass-panel p-2 rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2 border border-blue-500/30 shadow-xl shadow-black/40"
            >
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search AI, Next.js, Web3, UI/UX, or company name..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none py-2"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-blue-900/40 flex items-center justify-center gap-2"
              >
                <span>Search Vacancies</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Suggestions */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-xs text-slate-400">
              <span className="font-semibold text-slate-500">Popular Direct:</span>
              {[
                "Executive AI Virtual Assistant",
                "Social Media Manager (TikTok/Reels)",
                "Shopify & E-Commerce Operations",
                "Telehealth Medical VA",
                "Real Estate Coordinator",
                "AI Engineer",
              ].map((term, idx) => (
                <Link
                  key={idx}
                  href={`/jobs?q=${encodeURIComponent(term)}`}
                  className="px-2.5 py-0.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href="/fair-rate-checker"
              className="px-6 py-3 rounded-xl font-bold text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-all flex items-center gap-2 shadow-sm"
            >
              <span>🇵🇭 Check My Fair Rate</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </Link>
            <Link
              href="/opportunities"
              className="px-6 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-all"
            >
              Universal Opportunities
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRUST & LIVE INTELLIGENCE COUNTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 text-center">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-white">2,430,000+</div>
            <div className="text-xs font-semibold text-slate-400">Global Vacancies Tracked</div>
            <div className="text-[11px] text-emerald-400 font-medium">Daily Revalidated</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-blue-400">340,000+</div>
            <div className="text-xs font-semibold text-slate-400">Verified Companies</div>
            <div className="text-[11px] text-blue-400 font-medium">Official Domains</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-amber-400">100% Direct</div>
            <div className="text-xs font-semibold text-slate-400">Official Company ATS</div>
            <div className="text-[11px] text-amber-400 font-medium">Zero Middleman Cuts</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">$38.50/hr</div>
            <div className="text-xs font-semibold text-slate-400">Avg Global Tech Rate</div>
            <div className="text-[11px] text-emerald-400 font-medium">Fair Market Benchmark</div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US / THE ANTI-LOWBALL MANIFESTO (BENTO GRID) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
            ENGINEERED FOR VALUE & SOVEREIGNTY
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Why Filipino Talent Chooses PinoyGlobal
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Moving beyond low-paying gig platforms to high-value global employment intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Fair Rate Engine */}
          <div className="glass-card rounded-3xl p-7 flex flex-col justify-between border border-blue-500/20 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30 group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Fair Rate Intelligence Engine</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Empirical calculations based on skill complexity, seniority, and employer jurisdiction. Never accept automatically discounted rates just because you are located in the Philippines.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center text-xs text-blue-400 font-semibold gap-1">
              <span>Explore Fair Rate Algorithms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: 100% Direct ATS Apply */}
          <div className="glass-card rounded-3xl p-7 flex flex-col justify-between border border-emerald-500/20 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Direct Employer ATS Application</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Zero spam redirect pages or third-party lead brokers. Every single vacancy directs straight to the employer’s official Greenhouse, Lever, Ashby, or Workday careers portal.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center text-xs text-emerald-400 font-semibold gap-1">
              <span>View Source Attributions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Authenticity & Anti-Scam Shield */}
          <div className="glass-card rounded-3xl p-7 flex flex-col justify-between border border-amber-500/20 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center border border-amber-500/30 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Job Authenticity & Anti-Scam Shield</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Automated detection of Telegram/WhatsApp recruitment scams, duplicate listings, and suspicious domains. Verified employer domain authentication protects your career privacy.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center text-xs text-amber-400 font-semibold gap-1">
              <span>Review Verification Standards</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED VACANCIES WITH FAIR RATE SCORES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FRESH INDEXED REQUISITIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Latest Verified Global Vacancies</h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            {[
              { id: "ALL", label: "All Direct Jobs" },
              { id: "VA", label: "💼 Virtual Assistant & Ops" },
              { id: "SOCMED", label: "📱 Social Media & TikTok" },
              { id: "ECOM", label: "🛍️ E-Commerce & Shopify" },
              { id: "AI", label: "🤖 AI & Automation" },
              { id: "FULLSTACK", label: "💻 Software & Cloud" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === tab.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors shadow-md"
          >
            <span>Explore All 2,430,000+ Indexed Opportunities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. GLOBAL OPPORTUNITY MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlobalOpportunityMap />
      </section>

      {/* 6. FAIR RATE CALCULATOR SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            SALARY TRANSPARENCY
          </span>
          <h2 className="text-3xl font-black text-white">Interactive Fair Rate Engine</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Compare your current rate or offered terms against verified global market benchmarks.
          </p>
        </div>

        <FairRateCalculator />
      </section>

      {/* 7. WAGE BENCHMARK DATA VISUALIZATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SalaryBenchmarkChart />
      </section>

      {/* 8. DEVELOPER & OPEN-SOURCE ATS FOUNDATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 mb-1">
                <Code2 className="w-4 h-4" />
                <span>OPEN SOURCE & MODULAR ARCHITECTURE</span>
              </div>
              <h3 className="text-2xl font-black text-white">Modular ATS Crawler & Employment API</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Built on open-source foundations (Greenhouse, Lever, Ashby, Workday) with typed SDKs in TypeScript, Python, Rust, and Solidity.
              </p>
            </div>

            {/* Code Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              {(["ts", "py", "rust", "sol"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCodeTab(tab)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                    activeCodeTab === tab ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab === "ts" ? "TypeScript" : tab === "py" ? "Python" : tab === "rust" ? "Rust" : "Solidity"}
                </button>
              ))}
            </div>
          </div>

          {/* Snippet Box */}
          <div className="relative rounded-2xl bg-slate-950 p-5 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
            <button
              onClick={copyCode}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors flex items-center gap-1 text-[11px]"
              title="Copy Code"
            >
              {copiedTab ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedTab ? "Copied!" : "Copy"}</span>
            </button>
            <pre className="text-xs leading-relaxed text-blue-300">
              <code>{codeSnippets[activeCodeTab]}</code>
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
