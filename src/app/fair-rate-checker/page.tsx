import React from "react";
import { FairRateCalculator } from "@/components/salary/FairRateCalculator";
import { Calculator, ShieldCheck, Sparkles, Scale, CheckCircle2 } from "lucide-react";

export default function FairRateCheckerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-300">
          <span>🇵🇭 Anti-Lowball Market Calculator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Find Your True Global Market Value
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Never accept automatically discounted rates. Enter your skills, seniority, and employer location to calculate non-discounted international benchmarks with empirical negotiation proof.
        </p>
      </div>

      {/* Interactive Calculator */}
      <FairRateCalculator />

      {/* Negotiation Playbook */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex items-center gap-2.5">
          <Scale className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white">The Filipino Professional Negotiation Playbook</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="font-bold text-blue-400 text-sm">1. Lead with Output, Not Geography</div>
            <p className="leading-relaxed text-slate-300">
              Anchor your proposal on business outcomes (e.g. system reliability, conversion speed, architecture scalability) rather than Philippine living costs.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="font-bold text-emerald-400 text-sm">2. Cite Verified Market Benchmarks</div>
            <p className="leading-relaxed text-slate-300">
              When asked for salary expectations, present the Global Remote bracket ($35–$65/hr) as documented in our open wage index.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="font-bold text-amber-400 text-sm">3. Propose Direct Contractor Payout</div>
            <p className="leading-relaxed text-slate-300">
              Utilize international B2B contracts (Deel, Wise, Remote) so employers incur zero overhead or intermediary placement commissions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
