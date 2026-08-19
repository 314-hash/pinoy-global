"use client";

import React, { useState } from "react";
import { SALARY_BENCHMARKS } from "@/lib/mockData";
import { SalaryBenchmarkChart } from "@/components/salary/SalaryBenchmarkChart";
import { Compass, TrendingUp, DollarSign, Sparkles, ShieldCheck, Search } from "lucide-react";

export default function SalaryExplorerPage() {
  const [filterQuery, setFilterQuery] = useState("");

  const filteredBenchmarks = SALARY_BENCHMARKS.filter((b) => {
    if (!filterQuery.trim()) return true;
    const q = filterQuery.toLowerCase();
    return b.jobRole.toLowerCase().includes(q) || b.category.toLowerCase().includes(q);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 mb-1">
            <Compass className="w-4 h-4" />
            <span>GLOBAL WAGE & COMPENSATION INTELLIGENCE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Global Salary Explorer
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-world compensation distributions: Global Tier vs. International Remote vs. Philippine Domestic.
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search role or category..."
            className="glass-input rounded-xl pl-9 pr-4 py-2 text-xs text-white"
          />
        </div>
      </div>

      {/* Visual Chart */}
      <SalaryBenchmarkChart />

      {/* Benchmarks Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-base font-bold text-white">2026 Verified Benchmark Roles</h2>
          <span className="text-xs text-slate-400">Indexed from 2,500+ global tech offers</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Specialization / Role</th>
                <th className="px-6 py-4 font-semibold">Seniority</th>
                <th className="px-6 py-4 font-semibold text-blue-400">Global Enterprise Annual</th>
                <th className="px-6 py-4 font-semibold text-emerald-400">Global Hourly Range</th>
                <th className="px-6 py-4 font-semibold text-amber-400">PH Top Tier Annual</th>
                <th className="px-6 py-4 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredBenchmarks.map((b) => (
                <tr key={b.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-white">{b.jobRole}</td>
                  <td className="px-6 py-4 text-slate-400">{b.seniorityLevel}</td>
                  <td className="px-6 py-4 font-semibold text-blue-300">
                    ${(b.globalAnnualMin / 1000).toFixed(0)}k – ${(b.globalAnnualMax / 1000).toFixed(0)}k
                  </td>
                  <td className="px-6 py-4 font-black text-emerald-400">
                    ${b.globalHourlyMin} – ${b.globalHourlyMax}/hr
                  </td>
                  <td className="px-6 py-4 font-semibold text-amber-300">
                    ${(b.phCompetitiveMin / 1000).toFixed(0)}k – ${(b.phCompetitiveMax / 1000).toFixed(0)}k
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold text-[10px]">
                      {b.confidenceScore}% Validated
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
