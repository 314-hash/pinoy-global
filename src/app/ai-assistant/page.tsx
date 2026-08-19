import React from "react";
import { AICareerCopilot } from "@/components/ai/AICareerCopilot";
import { Sparkles, Bot, ShieldCheck, Database } from "lucide-react";

export default function AIAssistantPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-bold text-blue-300">
          <Bot className="w-3.5 h-3.5" />
          <span>Grounded Database Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          AI Career & Fair Pay Copilot
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Ask questions grounded directly in our live database of indexed global vacancies, verified companies, and fair rate benchmarks. Zero hallucinated jobs.
        </p>
      </div>

      <AICareerCopilot />
    </div>
  );
}
