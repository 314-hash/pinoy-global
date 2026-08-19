"use client";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { SALARY_BENCHMARKS } from "@/lib/mockData";

export const SalaryBenchmarkChart: React.FC = () => {
  const chartData = SALARY_BENCHMARKS.map((b) => ({
    role: b.jobRole.split("(")[0].replace("Senior ", "").trim(),
    "Global Min ($k)": Math.round(b.globalAnnualMin / 1000),
    "Global Max ($k)": Math.round(b.globalAnnualMax / 1000),
    "PH Competitive ($k)": Math.round(b.phCompetitiveMax / 1000),
    "Global Hourly ($)": b.globalHourlyMax,
  }));

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">2026 Global Compensation Benchmark Index</h3>
          <p className="text-xs text-slate-400">
            Comparing Global Enterprise vs. International Remote vs. Philippine Market
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block w-3 h-3 rounded bg-blue-500"></span>
          <span className="text-slate-300">Global Enterprise</span>
          <span className="inline-block w-3 h-3 rounded bg-amber-400 ml-2"></span>
          <span className="text-slate-300">PH Top Tier</span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="role" stroke="#64748b" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" />
            <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                borderColor: "#334155",
                borderRadius: "12px",
                color: "#f8fafc",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="Global Max ($k)" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Global Max (Annual $k)" />
            <Bar dataKey="PH Competitive ($k)" fill="#f59e0b" radius={[6, 6, 0, 0]} name="PH High Tier (Annual $k)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
