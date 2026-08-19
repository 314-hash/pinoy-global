import React from "react";
import Link from "next/link";
import { Globe2, ShieldCheck, Heart, Sparkles, ExternalLink, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 text-sm mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Globe2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">PinoyGlobal</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Global Filipino Talent Marketplace & Fair-Rate Job Intelligence Platform. Discover legitimate international vacancies, identify verified companies, eliminate geographic lowballing, and apply directly to employer career ATS portals.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-950/80 border border-blue-800/60 text-blue-300">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>100% Direct ATS Links</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/80 border border-amber-800/60 text-amber-300">
                <span>🇵🇭 Anti-Lowball Standard</span>
              </div>
            </div>
          </div>

          {/* Col 2: Job Intelligence */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Job Intelligence</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/jobs" className="hover:text-blue-400 transition-colors">
                  Global Vacancies
                </Link>
              </li>
              <li>
                <Link href="/opportunities" className="hover:text-blue-400 transition-colors">
                  Universal Opportunities
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-blue-400 transition-colors">
                  Companies Hiring Filipinos
                </Link>
              </li>
              <li>
                <Link href="/salary-explorer" className="hover:text-blue-400 transition-colors">
                  Global Salary Explorer
                </Link>
              </li>
              <li>
                <Link href="/fair-rate-checker" className="hover:text-blue-400 transition-colors">
                  Fair Rate Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Candidate Tools */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Career Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/ai-assistant" className="hover:text-blue-400 transition-colors">
                  AI Career Copilot
                </Link>
              </li>
              <li>
                <Link href="/resume-intelligence" className="hover:text-blue-400 transition-colors">
                  Resume ATS Scanner
                </Link>
              </li>
              <li>
                <Link href="/tracker" className="hover:text-blue-400 transition-colors">
                  Application Tracker
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-blue-400 transition-colors">
                  Crawler Health & Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Open Source ATS Foundation */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Open Source Tech</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1">
                <span>Greenhouse API</span>
              </li>
              <li className="flex items-center gap-1">
                <span>Lever Jobs Ingestion</span>
              </li>
              <li className="flex items-center gap-1">
                <span>Ashby Webhooks</span>
              </li>
              <li className="flex items-center gap-1">
                <span>Workday Crawler</span>
              </li>
              <li className="flex items-center gap-1">
                <span>Wage Tracker Index</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 mt-10 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} PinoyGlobal Platform. Empowering Filipino talent with transparent global employment intelligence.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Next.js 14 • PostgreSQL • Vercel Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
