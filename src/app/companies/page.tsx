"use client";

import React, { useState } from "react";
import { INITIAL_COMPANIES } from "@/lib/mockData";
import { CompanyCard } from "@/components/companies/CompanyCard";
import {
  Building2,
  Search,
  Sparkles,
  Globe2,
  ShieldCheck,
  Award,
  TrendingUp,
  Download,
  Flame,
  CheckCircle2,
} from "lucide-react";

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);
  const [filterActivelyHiring, setFilterActivelyHiring] = useState(false);

  const filtered = INITIAL_COMPANIES.filter((comp) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = comp.name.toLowerCase().includes(q);
      const matchInd = comp.industry.toLowerCase().includes(q);
      const matchSkill = comp.skillsCommonlyRequested.some((s) => s.toLowerCase().includes(q));
      if (!matchName && !matchInd && !matchSkill) return false;
    }
    if (filterVerified && comp.filipinoHiringStatus !== "VERIFIED") return false;
    if (filterActivelyHiring && (comp.openVacanciesCount || 0) < 3) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>ACTIVE COMPANY HIRING INDEX</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Companies Hiring Now
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Empirical hiring velocity, verified official ATS portals, Active Hiring Scores (0–100), and direct contractor payroll.
          </p>
        </div>

        {/* Search & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company, industry, ATS..."
              className="glass-input rounded-xl pl-9 pr-4 py-2 text-xs text-white"
            />
          </div>

          <button
            onClick={() => setFilterActivelyHiring(!filterActivelyHiring)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              filterActivelyHiring
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "bg-slate-900 text-slate-400 border border-slate-800"
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-emerald-400" />
            <span>🔥 Actively Hiring Only</span>
          </button>

          <button
            onClick={() => setFilterVerified(!filterVerified)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              filterVerified
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "bg-slate-900 text-slate-400 border border-slate-800"
            }`}
          >
            🇵🇭 Verified PH Hiring
          </button>

          <a
            href="/api/export/active-companies"
            download="active_companies.csv"
            className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center gap-1.5 transition-colors"
            title="Download active companies dataset"
          >
            <Download className="w-3.5 h-3.5 text-blue-400" />
            <span>CSV</span>
          </a>
        </div>
      </div>

      {/* Active Hiring Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl glass-panel border border-slate-800 text-center">
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Actively Hiring Employers</div>
          <div className="text-2xl font-black text-white">{INITIAL_COMPANIES.length} Verified</div>
          <div className="text-[11px] text-emerald-400">100% Live ATS Feeds</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Total Active Vacancies</div>
          <div className="text-2xl font-black text-blue-400">120+ Requisitions</div>
          <div className="text-[11px] text-blue-400">Direct Apply Links</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-400">New Jobs This Week</div>
          <div className="text-2xl font-black text-amber-400">+38 New Vacancies</div>
          <div className="text-[11px] text-amber-400">High Velocity</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Dead Link Revalidation</div>
          <div className="text-2xl font-black text-emerald-400">Every 2–6 Hours</div>
          <div className="text-[11px] text-emerald-400">Zero Ghost Postings</div>
        </div>
      </div>

      {/* Grid of Companies */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </div>
  );
}
