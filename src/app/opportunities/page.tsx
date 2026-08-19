"use client";

import React, { useState } from "react";
import { INITIAL_OPPORTUNITIES } from "@/lib/mockData";
import { UniversalOpportunity, OpportunityType } from "@/types";
import { FilipinoFriendlyBadge } from "@/components/jobs/FilipinoFriendlyBadge";
import {
  Layers,
  Sparkles,
  ExternalLink,
  DollarSign,
  Calendar,
  Filter,
  CheckCircle2,
  Code2,
  Rocket,
  ShieldCheck,
} from "lucide-react";

export default function OpportunitiesPage() {
  const [selectedType, setSelectedType] = useState<string>("ALL");

  const filtered = INITIAL_OPPORTUNITIES.filter((opp) => {
    if (selectedType !== "ALL" && opp.type !== selectedType) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 mb-1">
            <Layers className="w-4 h-4" />
            <span>GLOBAL OPPORTUNITY ENGINE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Universal Opportunities & Bounties
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Beyond traditional full-time jobs: High-value freelance contracts, AI bounties, Web3 milestone grants, and startup co-founder openings.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {[
            { id: "ALL", label: "All Types" },
            { id: "AI_BOUNTY", label: "AI Bounties" },
            { id: "WEB3", label: "Web3 Grants" },
            { id: "FREELANCE", label: "Contracts" },
            { id: "STARTUP", label: "Startups" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedType === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((opp) => (
          <div
            key={opp.id}
            className="glass-card rounded-3xl p-7 flex flex-col justify-between border border-slate-800 hover:border-blue-500/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wide">
                  {opp.type.replace("_", " ")}
                </span>
                <FilipinoFriendlyBadge status={opp.filipinoStatus} compact={true} />
              </div>

              <h2 className="text-xl font-bold text-white mb-2">{opp.title}</h2>
              <div className="text-xs font-semibold text-blue-400 mb-3">{opp.organizationName}</div>

              {/* Compensation Box */}
              <div className="my-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400">Grant / Reward Payout</div>
                  <div className="text-base font-bold text-emerald-400">{opp.compensation}</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400">Fair Rate Score</div>
                  <div className="text-sm font-bold text-blue-400">{opp.fairnessScore}/100</div>
                </div>
              </div>

              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                {opp.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {opp.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Deadline: {opp.deadline || "Rolling Basis"}</span>
              </span>

              <a
                href={opp.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-950 flex items-center gap-1.5 transition-all"
              >
                <span>Direct Proposal Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
