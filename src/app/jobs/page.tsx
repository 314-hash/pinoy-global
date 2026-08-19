"use client";

import React, { useState, useMemo } from "react";
import { INITIAL_JOBS } from "@/lib/mockData";
import { JobCard } from "@/components/jobs/JobCard";
import { JobItem, FairnessTier } from "@/types";
import { Search, Filter, SlidersHorizontal, Sparkles, Building2, Globe2, DollarSign, CheckCircle2, ShieldCheck, UserCheck } from "lucide-react";

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("ALL");
  const [selectedLocation, setSelectedLocation] = useState("ALL");
  const [selectedFreshness, setSelectedFreshness] = useState<string>("ALL");
  const [onlyDirectClients, setOnlyDirectClients] = useState(false);
  const [onlyFilipinoFriendly, setOnlyFilipinoFriendly] = useState(false);
  const [minFairnessScore, setMinFairnessScore] = useState<number>(0);
  const [minHourlySalary, setMinHourlySalary] = useState<number>(0);

  const filteredJobs = useMemo(() => {
    return INITIAL_JOBS.filter((job) => {
      // 1. Text Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.companyName.toLowerCase().includes(q);
        const matchesSkill = job.skills.some((s) => s.toLowerCase().includes(q));
        const matchesDesc = job.description.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCompany && !matchesSkill && !matchesDesc) return false;
      }

      // 2. Role Category
      if (selectedRole !== "ALL") {
        if (selectedRole === "VA" && !job.skills.some((s) => s.toLowerCase().includes("assistant") || s.toLowerCase().includes("calendar") || s.toLowerCase().includes("email") || s.toLowerCase().includes("notion"))) return false;
        if (selectedRole === "SOCMED" && !job.skills.some((s) => s.toLowerCase().includes("social") || s.toLowerCase().includes("tiktok") || s.toLowerCase().includes("reels") || s.toLowerCase().includes("capcut"))) return false;
        if (selectedRole === "ECOM" && !job.skills.some((s) => s.toLowerCase().includes("shopify") || s.toLowerCase().includes("amazon") || s.toLowerCase().includes("e-commerce"))) return false;
        if (selectedRole === "HEALTH" && !job.skills.some((s) => s.toLowerCase().includes("medical") || s.toLowerCase().includes("hipaa") || s.toLowerCase().includes("telehealth"))) return false;
        if (selectedRole === "REALESTATE" && !job.skills.some((s) => s.toLowerCase().includes("real estate") || s.toLowerCase().includes("transaction") || s.toLowerCase().includes("crm"))) return false;
        if (selectedRole === "AI" && !job.skills.some((s) => s.toLowerCase().includes("ai") || s.toLowerCase().includes("python") || s.toLowerCase().includes("chatgpt"))) return false;
        if (selectedRole === "FULLSTACK" && !job.skills.some((s) => s.toLowerCase().includes("react") || s.toLowerCase().includes("typescript") || s.toLowerCase().includes("postgres"))) return false;
      }

      // 3. Freshness Filter
      if (selectedFreshness !== "ALL") {
        const hoursAgo = (Date.now() - new Date(job.datePosted).getTime()) / (1000 * 60 * 60);
        if (selectedFreshness === "24H" && hoursAgo > 24) return false;
        if (selectedFreshness === "3D" && hoursAgo > 72) return false;
        if (selectedFreshness === "7D" && hoursAgo > 168) return false;
      }

      // 4. Direct Client filter
      if (onlyDirectClients) {
        const isDirect = job.companyName.toLowerCase().includes("direct client") || job.primarySource.toLowerCase().includes("direct");
        if (!isDirect) return false;
      }

      // 5. Location filter
      if (selectedLocation !== "ALL") {
        if (selectedLocation === "WORLDWIDE" && job.remoteStatus !== "REMOTE_WORLDWIDE") return false;
        if (selectedLocation === "APAC" && job.remoteStatus !== "REMOTE_APAC" && !job.location.includes("Philippines")) return false;
      }

      // 6. Filipino Friendly toggle
      if (onlyFilipinoFriendly && job.filipinoStatus !== "VERIFIED") {
        return false;
      }

      // 7. Min Fairness Score
      if (job.fairnessScore < minFairnessScore) {
        return false;
      }

      // 8. Min Salary
      if (minHourlySalary > 0) {
        const rate = job.salaryMin || job.recommendedRateMin;
        if (rate < minHourlySalary) return false;
      }

      return true;
    });
  }, [searchQuery, selectedRole, selectedLocation, selectedFreshness, onlyDirectClients, onlyFilipinoFriendly, minFairnessScore, minHourlySalary]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 mb-1">
            <Globe2 className="w-4 h-4" />
            <span>GLOBAL REVALIDATED DIRECT VACANCIES</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Discover Direct International Jobs
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Virtual Assistants, Social Media Managers, E-Commerce, Tech, and Healthcare roles directly with employers — zero middleman commissions.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            Showing <strong className="text-blue-400">{filteredJobs.length}</strong> live vacancies
          </span>
          <a
            href="/api/export/active-jobs"
            download="active_jobs.csv"
            className="px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1 font-semibold transition-colors"
          >
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar (4 cols) & Job Cards (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <SlidersHorizontal className="w-4 h-4 text-blue-400" />
                <span>Search & Facets</span>
              </div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRole("ALL");
                  setSelectedLocation("ALL");
                  setOnlyDirectClients(false);
                  setOnlyFilipinoFriendly(false);
                  setMinFairnessScore(0);
                  setMinHourlySalary(0);
                }}
                className="text-[11px] text-blue-400 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Keyword / Skill / Direct Client
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Virtual Assistant, TikTok, Shopify, Notion..."
                  className="w-full glass-input rounded-xl pl-9 pr-3.5 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Specialization Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Role Specialization
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs text-white bg-slate-900"
              >
                <option value="ALL">All Roles</option>
                <option value="VA">💼 Virtual Assistant & Executive Ops</option>
                <option value="SOCMED">📱 Social Media & Short-Form Video</option>
                <option value="ECOM">🛍️ E-Commerce & Shopify Support</option>
                <option value="HEALTH">🩺 Telehealth & Medical VA</option>
                <option value="REALESTATE">🏡 Real Estate & Transaction Coordinator</option>
                <option value="AI">🤖 AI & Workflow Automation</option>
                <option value="FULLSTACK">💻 Software & Cloud Engineering</option>
              </select>
            </div>

            {/* Posting Freshness */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Vacancy Freshness
              </label>
              <select
                value={selectedFreshness}
                onChange={(e) => setSelectedFreshness(e.target.value)}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs text-white bg-slate-900"
              >
                <option value="ALL">All Active Vacancies</option>
                <option value="24H">🔥 Posted in Last 24 Hours (New Today)</option>
                <option value="3D">🟢 Posted in Last 3 Days</option>
                <option value="7D">🟡 Posted in Last 7 Days</option>
              </select>
            </div>

            {/* Direct Client Toggle */}
            <div className="pt-2 border-t border-slate-800">
              <label className="flex items-center gap-2.5 cursor-pointer p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <input
                  type="checkbox"
                  checked={onlyDirectClients}
                  onChange={(e) => setOnlyDirectClients(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-slate-900 border-slate-700"
                />
                <span className="text-xs font-bold text-blue-300">
                  🎯 Direct Clients Only (No Platforms/Agencies)
                </span>
              </label>
            </div>

            {/* Filipino Friendly Toggle */}
            <div>
              <label className="flex items-center gap-2.5 cursor-pointer p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <input
                  type="checkbox"
                  checked={onlyFilipinoFriendly}
                  onChange={(e) => setOnlyFilipinoFriendly(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-slate-900 border-slate-700"
                />
                <span className="text-xs font-bold text-amber-300">
                  🇵🇭 Verified Filipino-Friendly Only
                </span>
              </label>
            </div>

            {/* Location & Remote Policy */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Remote Work Policy
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs text-white bg-slate-900"
              >
                <option value="ALL">All Remote Policies</option>
                <option value="WORLDWIDE">100% Worldwide Remote</option>
                <option value="APAC">Asia-Pacific / Manila Friendly</option>
              </select>
            </div>

            {/* Minimum Hourly Salary Filter */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-1">
                <span>Minimum Direct Compensation</span>
                <span className="text-emerald-400 font-bold">{minHourlySalary > 0 ? `$${minHourlySalary}/hr` : "Any"}</span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={2}
                value={minHourlySalary}
                onChange={(e) => setMinHourlySalary(parseInt(e.target.value))}
                className="w-full accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>$0</span>
                <span>$15/hr (Fair VA)</span>
                <span>$30+/hr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Job Listings Column (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
          ) : (
            <div className="glass-panel rounded-2xl p-12 text-center border border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-900 text-slate-500 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">No Vacancies Matched Your Filters</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try widening your search terms or resetting the filter thresholds.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRole("ALL");
                  setSelectedLocation("ALL");
                  setOnlyDirectClients(false);
                  setOnlyFilipinoFriendly(false);
                  setMinFairnessScore(0);
                  setMinHourlySalary(0);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
