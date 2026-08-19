"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Activity,
  Layers,
  RefreshCw,
  Server,
  AlertTriangle,
  CheckCircle2,
  Database,
  Building2,
  Globe2,
  FileCheck,
} from "lucide-react";

interface ScraperHealthItem {
  source: string;
  type: string;
  status: "HEALTHY" | "WARNING" | "DEGRADED";
  lastCrawled: string;
  jobsProcessedToday: number;
  duplicateRate: string;
  latencyMs: number;
}

const INITIAL_CRAWLERS: ScraperHealthItem[] = [
  {
    source: "Greenhouse API Feeds",
    type: "Public Board JSON API",
    status: "HEALTHY",
    lastCrawled: "2 mins ago",
    jobsProcessedToday: 1420,
    duplicateRate: "8.4%",
    latencyMs: 180,
  },
  {
    source: "Lever Postings Endpoint",
    type: "REST V0 Ingestion",
    status: "HEALTHY",
    lastCrawled: "5 mins ago",
    jobsProcessedToday: 890,
    duplicateRate: "6.1%",
    latencyMs: 220,
  },
  {
    source: "Ashby HQ Feeds",
    type: "Posting API Stream",
    status: "HEALTHY",
    lastCrawled: "8 mins ago",
    jobsProcessedToday: 640,
    duplicateRate: "5.2%",
    latencyMs: 195,
  },
  {
    source: "Workday Enterprise Crawler",
    type: "Canonical Career HTML Parser",
    status: "HEALTHY",
    lastCrawled: "14 mins ago",
    jobsProcessedToday: 2150,
    duplicateRate: "11.8%",
    latencyMs: 410,
  },
  {
    source: "Direct Company Career Sites",
    type: "Sitemap & Microdata Ingestion",
    status: "HEALTHY",
    lastCrawled: "18 mins ago",
    jobsProcessedToday: 3200,
    duplicateRate: "9.3%",
    latencyMs: 340,
  },
  {
    source: "Scrapling Adaptive Discovery & Link Recovery",
    type: "Adaptive DOM & Element Extractor",
    status: "HEALTHY",
    lastCrawled: "4 mins ago",
    jobsProcessedToday: 1840,
    duplicateRate: "2.1%",
    latencyMs: 145,
  },
];

export default function AdminPage() {
  const [crawlers, setCrawlers] = useState(INITIAL_CRAWLERS);
  const [isTriggering, setIsTriggering] = useState(false);

  const handleTriggerRevalidation = () => {
    setIsTriggering(true);
    setTimeout(() => {
      setIsTriggering(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>PLATFORM OPERATIONS & TELEMETRY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Admin & Crawler Health Operations
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor ATS ingestion adapters, canonical deduplication pipelines, salary extractors, and anti-scam audits.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/api/export/active-jobs"
            download="active_jobs.csv"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all flex items-center gap-1.5"
          >
            <Database className="w-3.5 h-3.5 text-blue-400" />
            <span>active_jobs.csv</span>
          </a>
          <a
            href="/api/export/active-companies"
            download="active_companies.csv"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>active_companies.csv</span>
          </a>
          <button
            onClick={handleTriggerRevalidation}
            disabled={isTriggering}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all flex items-center gap-2 shadow-md shadow-blue-950 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isTriggering ? "animate-spin" : ""}`} />
            <span>{isTriggering ? "Scrapling Crawler Active..." : "Run Dead-Link Recovery"}</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Total Canonical Vacancies</div>
          <div className="text-2xl font-black text-white">2,430,812</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>100% Active / Revalidated</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Verified Companies</div>
          <div className="text-2xl font-black text-blue-400">341,209</div>
          <div className="text-[11px] text-slate-500">Official domain verified</div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Duplicates Collapsed</div>
          <div className="text-2xl font-black text-amber-400">894,120</div>
          <div className="text-[11px] text-slate-500">Cross-source fuzzy fingerprint</div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Scam / Spam Blocked</div>
          <div className="text-2xl font-black text-emerald-400">4,812</div>
          <div className="text-[11px] text-emerald-400">Zero Telegram loops allowed</div>
        </div>
      </div>

      {/* ATS Crawler Status Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-400" />
            <span>Modular Source Ingestion Health</span>
          </h2>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
            6 of 6 Adapters Online (Scrapling Active)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Source Adapter</th>
                <th className="px-6 py-4 font-semibold">Pipeline Type</th>
                <th className="px-6 py-4 font-semibold">Health Status</th>
                <th className="px-6 py-4 font-semibold">Last Ingest</th>
                <th className="px-6 py-4 font-semibold">Jobs (24h)</th>
                <th className="px-6 py-4 font-semibold">Deduplication</th>
                <th className="px-6 py-4 font-semibold">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {crawlers.map((c, idx) => (
                <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-white">{c.source}</td>
                  <td className="px-6 py-4 text-slate-400">{c.type}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>{c.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-300">{c.lastCrawled}</td>
                  <td className="px-6 py-4 font-semibold text-blue-400">+{c.jobsProcessedToday}</td>
                  <td className="px-6 py-4 text-slate-400">{c.duplicateRate}</td>
                  <td className="px-6 py-4 font-mono text-slate-400">{c.latencyMs}ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
