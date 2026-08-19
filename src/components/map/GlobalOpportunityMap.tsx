"use client";

import React, { useState } from "react";
import { Globe2, TrendingUp, Users, DollarSign, Sparkles, MapPin } from "lucide-react";

interface CountryIntel {
  country: string;
  code: string;
  flag: string;
  totalOpportunities: string;
  avgHourlySalary: string;
  filipinoFriendlyShare: string;
  topSkills: string[];
  topAts: string;
  growth: string;
}

const COUNTRIES_DATA: CountryIntel[] = [
  {
    country: "United States",
    code: "US",
    flag: "🇺🇸",
    totalOpportunities: "428,000+",
    avgHourlySalary: "$42 - $65/hr",
    filipinoFriendlyShare: "78%",
    topSkills: ["Python", "AI / LLMs", "React", "AWS", "FastAPI"],
    topAts: "Greenhouse / Lever",
    growth: "+24% YoY",
  },
  {
    country: "Australia",
    code: "AU",
    flag: "🇦🇺",
    totalOpportunities: "72,000+",
    avgHourlySalary: "$35 - $55/hr",
    filipinoFriendlyShare: "92%",
    topSkills: ["TypeScript", "Next.js", "Java", "Product Design", "Cloud"],
    topAts: "Lever / Workday",
    growth: "+31% YoY",
  },
  {
    country: "Singapore & ASEAN",
    code: "SG",
    flag: "🇸🇬",
    totalOpportunities: "34,000+",
    avgHourlySalary: "$32 - $50/hr",
    filipinoFriendlyShare: "95%",
    topSkills: ["PostgreSQL", "Go", "Web3", "Solidity", "Kubernetes"],
    topAts: "Ashby / Greenhouse",
    growth: "+42% YoY",
  },
  {
    country: "United Kingdom & Europe",
    code: "UK_EU",
    flag: "🇬🇧",
    totalOpportunities: "89,000+",
    avgHourlySalary: "$38 - $58/hr",
    filipinoFriendlyShare: "81%",
    topSkills: ["Full-Stack", "Rust", "DevOps", "Cybersecurity"],
    topAts: "Greenhouse / Ashby",
    growth: "+18% YoY",
  },
  {
    country: "Canada",
    code: "CA",
    flag: "🇨🇦",
    totalOpportunities: "61,000+",
    avgHourlySalary: "$36 - $52/hr",
    filipinoFriendlyShare: "84%",
    topSkills: ["React Native", "Node.js", "Data Engineering", "QA"],
    topAts: "Workable / Lever",
    growth: "+15% YoY",
  },
];

export const GlobalOpportunityMap: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryIntel>(COUNTRIES_DATA[0]);

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 mb-1">
            <Globe2 className="w-4 h-4" />
            <span>GLOBAL VACANCY & HIRING VELOCITY MAP</span>
          </div>
          <h3 className="text-xl font-bold text-white">Live Global Opportunity Map</h3>
          <p className="text-xs text-slate-400">
            Real-time hiring volumes, compensation benchmarks, and Filipino compatibility by jurisdiction
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Crawlers Active</span>
          </span>
        </div>
      </div>

      {/* Country Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {COUNTRIES_DATA.map((item) => {
          const isSelected = selectedCountry.code === item.code;
          return (
            <button
              key={item.code}
              onClick={() => setSelectedCountry(item)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                isSelected
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              <span className="text-base">{item.flag}</span>
              <span>{item.country}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Country Spotlight Box */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Indexed Vacancies</div>
          <div className="text-2xl font-black text-white">{selectedCountry.totalOpportunities}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>{selectedCountry.growth} Hiring Growth</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-slate-400">Avg Global Compensation</div>
          <div className="text-xl font-black text-blue-400">{selectedCountry.avgHourlySalary}</div>
          <div className="text-[11px] text-slate-500">Transparent hourly benchmark</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-slate-400">Filipino Compatibility</div>
          <div className="text-xl font-black text-amber-400">{selectedCountry.filipinoFriendlyShare}</div>
          <div className="text-[11px] text-slate-500">Remote / Contractor friendly</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-slate-400">Top In-Demand Skills</div>
          <div className="flex flex-wrap gap-1 mt-1">
            {selectedCountry.topSkills.map((s, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-medium">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
