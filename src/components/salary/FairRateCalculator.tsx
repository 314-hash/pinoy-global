"use client";

import React, { useState } from "react";
import { calculateFairRate, FairRateResult } from "@/lib/fairRateEngine";
import { FairnessBadge } from "../jobs/FairnessBadge";
import { Calculator, TrendingUp, Sparkles, AlertCircle, Info, ShieldCheck, DollarSign } from "lucide-react";

export const FairRateCalculator: React.FC = () => {
  const [jobTitle, setJobTitle] = useState("Senior AI Solutions Engineer");
  const [seniority, setSeniority] = useState<"Junior" | "Mid-Level" | "Senior" | "Lead" | "Principal">("Senior");
  const [skillsInput, setSkillsInput] = useState("Python, LLM, FastAPI, Docker, TypeScript");
  const [employerCountry, setEmployerCountry] = useState("United States");
  const [offeredSalary, setOfferedSalary] = useState("45");
  const [salaryPeriod, setSalaryPeriod] = useState<"HOURLY" | "MONTHLY" | "ANNUAL">("HOURLY");

  const [result, setResult] = useState<FairRateResult>(() =>
    calculateFairRate({
      jobTitle: "Senior AI Solutions Engineer",
      seniorityLevel: "Senior",
      skills: ["Python", "LLM", "FastAPI", "Docker", "TypeScript"],
      employerCountry: "United States",
      employmentType: "FULL_TIME",
      offeredSalaryMin: 45,
      offeredSalaryPeriod: "HOURLY",
    })
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const calculated = calculateFairRate({
      jobTitle,
      seniorityLevel: seniority,
      skills,
      employerCountry,
      employmentType: "FULL_TIME",
      offeredSalaryMin: offeredSalary ? parseFloat(offeredSalary) : undefined,
      offeredSalaryPeriod: salaryPeriod,
    });
    setResult(calculated);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Form (5 cols) */}
      <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-slate-800">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Fair Rate Calculator</h3>
            <p className="text-xs text-slate-400">Calculate non-discounted market value</p>
          </div>
        </div>

        <form onSubmit={handleCalculate} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Job Title / Specialization</label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white text-sm"
              placeholder="e.g. AI Engineer, Full Stack, UI/UX"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Seniority Level</label>
              <select
                value={seniority}
                onChange={(e) => setSeniority(e.target.value as any)}
                className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white text-sm bg-slate-900"
              >
                <option value="Junior">Junior (1-2 yrs)</option>
                <option value="Mid-Level">Mid-Level (3-4 yrs)</option>
                <option value="Senior">Senior (5-7 yrs)</option>
                <option value="Lead">Lead / Staff (8+ yrs)</option>
                <option value="Principal">Principal / Architect</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Employer Country</label>
              <select
                value={employerCountry}
                onChange={(e) => setEmployerCountry(e.target.value)}
                className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white text-sm bg-slate-900"
              >
                <option value="United States">🇺🇸 United States</option>
                <option value="Australia">🇦🇺 Australia</option>
                <option value="Singapore">🇸🇬 Singapore</option>
                <option value="United Kingdom">🇬🇧 United Kingdom</option>
                <option value="Canada">🇨🇦 Canada</option>
                <option value="European Union">🇪🇺 European Union</option>
                <option value="Worldwide">🌎 Global Remote</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Skills (comma-separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full glass-input rounded-xl px-3.5 py-2.5 text-white text-sm"
              placeholder="Python, React, Docker, Kubernetes"
            />
          </div>

          <div className="pt-2 border-t border-slate-800">
            <label className="block text-slate-300 font-semibold mb-1">
              Current Offer / Proposed Rate to Evaluate (Optional)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-500 font-bold">$</span>
                <input
                  type="number"
                  value={offeredSalary}
                  onChange={(e) => setOfferedSalary(e.target.value)}
                  className="w-full glass-input rounded-xl pl-8 pr-3.5 py-2.5 text-white text-sm"
                  placeholder="45"
                />
              </div>
              <select
                value={salaryPeriod}
                onChange={(e) => setSalaryPeriod(e.target.value as any)}
                className="w-full glass-input rounded-xl px-3 py-2.5 text-white text-sm bg-slate-900"
              >
                <option value="HOURLY">USD / Hour</option>
                <option value="MONTHLY">USD / Month</option>
                <option value="ANNUAL">USD / Year</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-900/40 transition-all text-sm mt-2"
          >
            Calculate Fair Rate Benchmark
          </button>
        </form>
      </div>

      {/* Results Display (7 cols) */}
      <div className="lg:col-span-7 flex flex-col justify-between glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
        <div>
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
                Fair Rate Intelligence Assessment
              </span>
              <h2 className="text-2xl font-black text-white">{jobTitle}</h2>
              <span className="text-xs text-slate-400">
                {seniority} Tier • {employerCountry} Remote Employer
              </span>
            </div>
            <FairnessBadge score={result.fairnessScore} status={result.fairnessStatus} />
          </div>

          {/* Rate Tiers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {/* Global Enterprise */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Global Enterprise</div>
              <div className="text-xl font-black text-white mt-1">
                ${result.globalHourlyMin}–${result.globalHourlyMax}
                <span className="text-xs text-slate-400 font-normal">/hr</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                ${(result.annualEquivalentGlobal.min / 1000).toFixed(0)}k–
                ${(result.annualEquivalentGlobal.max / 1000).toFixed(0)}k/yr
              </div>
            </div>

            {/* Recommended Fair Rate */}
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/40 shadow-sm shadow-blue-950">
              <div className="text-xs text-blue-300 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-400" />
                <span>Recommended Fair Pay</span>
              </div>
              <div className="text-xl font-black text-blue-400 mt-1">
                ${result.recommendedHourlyMin}–${result.recommendedHourlyMax}
                <span className="text-xs text-slate-400 font-normal">/hr</span>
              </div>
              <div className="text-[11px] text-blue-300/80 mt-1">Target negotiation range</div>
            </div>

            {/* PH Competitive */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">PH Competitive Tier</div>
              <div className="text-xl font-black text-amber-400 mt-1">
                ${result.phCompetitiveHourlyMin}–${result.phCompetitiveHourlyMax}
                <span className="text-xs text-slate-400 font-normal">/hr</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Top 10% domestic tech</div>
            </div>
          </div>

          {/* Explanation Alert */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Info className="w-4 h-4 text-blue-400" />
              <span>Assessment Analysis & Negotiation Guidance</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.explanation}</p>
          </div>
        </div>

        {/* Footer Guarantee */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Anti-Lowball Confidence Index: {result.confidenceScore}%</span>
          </div>
          <span>Updated Q3 2026</span>
        </div>
      </div>
    </div>
  );
};
