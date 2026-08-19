"use client";

import React, { useState } from "react";
import Link from "next/link";
import { analyzeCandidateResume, ResumeAnalysisResult } from "@/lib/aiService";
import { FileSearch, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, DollarSign } from "lucide-react";

export const ResumeAnalyzer: React.FC = () => {
  const [resumeText, setResumeText] = useState(`SENIOR FULL STACK & AI ENGINEER (MANILA, PHILIPPINES)
Summary: 4+ years building high-throughput web applications with Next.js, React, TypeScript, Node.js, and Python.
Experience:
- Architected enterprise SaaS platforms using Next.js 14 App Router, Tailwind CSS, and PostgreSQL.
- Built custom LLM pipeline using OpenAI API and FastAPI for automated document processing.
- Maintained CI/CD deployment pipelines on Vercel and AWS EC2.
- Integrated payment gateways (Stripe, Xendit) and asynchronous worker queues.
Skills: TypeScript, JavaScript, React, Next.js, Python, FastAPI, PostgreSQL, Tailwind CSS, Git, REST APIs.`);

  const [result, setResult] = useState<ResumeAnalysisResult | null>(() =>
    analyzeCandidateResume(resumeText)
  );

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    const analysis = analyzeCandidateResume(resumeText);
    setResult(analysis);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Resume Input (5 cols) */}
      <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-slate-800">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <FileSearch className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Resume & ATS Scanner</h3>
            <p className="text-xs text-slate-400">Extract skills, market rate & keyword gaps</p>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">
              Paste Resume Text or LinkedIn Summary
            </label>
            <textarea
              rows={12}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="w-full glass-input rounded-xl p-3.5 text-slate-200 text-xs font-mono leading-relaxed"
              placeholder="Paste your resume content here..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-900/40 transition-all text-sm"
          >
            Run Intelligence ATS Audit
          </button>
        </form>
      </div>

      {/* Analysis Results (7 cols) */}
      <div className="lg:col-span-7 space-y-6">
        {result && (
          <>
            {/* Top Score Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel rounded-2xl p-4 border border-slate-800 text-center">
                <div className="text-xs text-slate-400">ATS Match Rating</div>
                <div className="text-3xl font-black text-emerald-400 mt-1">
                  {result.atsCompatibilityScore}%
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">High compatibility</div>
              </div>

              <div className="glass-panel rounded-2xl p-4 border border-slate-800 text-center">
                <div className="text-xs text-slate-400">Keyword Density</div>
                <div className="text-3xl font-black text-blue-400 mt-1">
                  {result.keywordMatchPercentage}%
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{result.extractedSkills.length} skills found</div>
              </div>

              <div className="glass-panel rounded-2xl p-4 border border-blue-500/30 text-center bg-blue-950/20">
                <div className="text-xs text-blue-300 font-semibold">Fair Market Potential</div>
                <div className="text-2xl font-black text-white mt-1">
                  ${result.estimatedMarketRateRange.min}–${result.estimatedMarketRateRange.max}/hr
                </div>
                <div className="text-[11px] text-blue-400/80 mt-0.5">Target global rate</div>
              </div>
            </div>

            {/* Extracted Skills & Missing Keywords */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Recognized Technical Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {result.extractedSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-300 text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {result.missingHighImpactKeywords.length > 0 && (
                <div className="pt-3 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Recommended Keywords to Add</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingHighImpactKeywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium"
                      >
                        +{kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Top Matched Jobs */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Live Matching Opportunities For Your Profile</span>
              </h4>

              <div className="space-y-3">
                {result.topMatchingJobs.slice(0, 3).map((job) => (
                  <div
                    key={job.jobId}
                    className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{job.title}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                          {job.matchScore}% Match
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1">{job.company}</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {job.matchReasons.slice(0, 2).join(" • ")}
                      </div>
                    </div>

                    <Link
                      href={`/jobs/${job.jobId}`}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-1"
                    >
                      <span>Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
