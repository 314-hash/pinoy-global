import React from "react";
import { ResumeAnalyzer } from "@/components/ai/ResumeAnalyzer";
import { FileSearch, Sparkles, ShieldCheck } from "lucide-react";

export default function ResumeIntelligencePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-bold text-blue-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Resume & ATS Optimization Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Resume Intelligence & Skill Gap Auditor
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Audit your resume against international ATS parsers (Greenhouse, Lever, Ashby, Workday). Identify missing high-impact technical keywords, determine your global fair compensation potential, and discover instant matched vacancies.
        </p>
      </div>

      <ResumeAnalyzer />
    </div>
  );
}
