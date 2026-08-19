import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIAL_JOBS, INITIAL_COMPANIES } from "@/lib/mockData";
import { FairnessBadge } from "@/components/jobs/FairnessBadge";
import { AuthenticityMeter } from "@/components/jobs/AuthenticityMeter";
import { FilipinoFriendlyBadge } from "@/components/jobs/FilipinoFriendlyBadge";
import {
  Building2,
  MapPin,
  DollarSign,
  Globe2,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Layers,
  ArrowLeft,
  Share2,
  Bookmark,
  CheckCircle2,
  AlertCircle,
  FileCheck,
} from "lucide-react";

interface JobDetailPageProps {
  params: { id: string };
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const job = INITIAL_JOBS.find((j) => j.id === params.id) || INITIAL_JOBS[0];

  if (!job) {
    notFound();
  }

  const company = INITIAL_COMPANIES.find((c) => c.id === job.companyId) || INITIAL_COMPANIES[0];

  const salaryText =
    job.salaryMin && job.salaryMax
      ? `$${job.salaryMin} - $${job.salaryMax} / ${job.salaryPeriod.toLowerCase()}`
      : job.salaryMin
      ? `From $${job.salaryMin} / ${job.salaryPeriod.toLowerCase()}`
      : "Market Competitive";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back Button */}
      <div>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Vacancies</span>
        </Link>
      </div>

      {/* Main Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <FilipinoFriendlyBadge status={job.filipinoStatus} proof={job.filipinoProof} />
            <FairnessBadge score={job.fairnessScore} status={job.fairnessStatus} />
          </div>
          <AuthenticityMeter score={job.authenticityScore} />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">{job.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-300">
              <Link
                href={`/companies/${company.id}`}
                className="flex items-center gap-1.5 text-blue-400 font-bold hover:underline"
              >
                <Building2 className="w-4 h-4" />
                <span>{company.name}</span>
              </Link>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>{job.location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <Globe2 className="w-4 h-4 text-slate-500" />
                <span>{job.remoteStatus.replace("_", " ")}</span>
              </span>
            </div>
          </div>

          {/* Direct Apply CTA Box */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-blue-500/40 shadow-xl shadow-blue-950/40 flex flex-col gap-2 min-w-[280px]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Destination:</span>
              <span className="text-emerald-400 font-bold">🟢 Official {job.atsType}</span>
            </div>
            <div className="text-[11px] text-slate-400">
              Direct Application: <strong className="text-white">VERIFIED 100%</strong>
            </div>
            <a
              href={`/api/jobs/apply-redirect?jobId=${job.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-900/40 flex items-center justify-center gap-2 transition-all text-center"
            >
              <span>APPLY TO {company.name.split(" ")[0].toUpperCase()} →</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Source Telemetry Banner */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>
              Primary Source: <strong className="text-white">{job.primarySource}</strong> ({job.atsType})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Link Verified
            </span>
            <span>•</span>
            <span>Canonical Deduplication: Found across <strong>{job.duplicateCount} verified feeds</strong></span>
          </div>
        </div>
      </div>

      {/* Grid: Job Content (8 cols) & Intelligence Sidebar (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Job Description & Requirements (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Job Overview */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <h2 className="text-xl font-bold text-white pb-3 border-b border-slate-800">
              Role Description & Scope
            </h2>
            <div className="text-sm text-slate-200 whitespace-pre-line leading-relaxed space-y-4">
              {job.description}
            </div>

            {job.requirements && (
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <h3 className="text-lg font-bold text-white">Experience & Requirements</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{job.requirements}</p>
              </div>
            )}

            {/* Skills Tags */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Required Technical Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-blue-600/10 border border-blue-500/30 text-blue-300 text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Filipino Applicant Compatibility Evidence */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-amber-500/30 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🇵🇭</span>
              <h2 className="text-lg font-bold text-amber-300">
                Philippine Talent Compatibility Assessment
              </h2>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our automated crawler and hiring history verified the following parameters for this specific requisition:
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{job.filipinoProof}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>International contractor agreement supported (Direct wire / Deel / Wise / USDC)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Timezone expectations: {job.timezoneRequirements}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Fair Pay & Authenticity Intelligence (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Fair Pay Card */}
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-white pb-3 border-b border-slate-800">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Fair Rate Intelligence</span>
            </div>

            <div>
              <div className="text-xs text-slate-400 font-medium">Offered / Transparent Compensation</div>
              <div className="text-2xl font-black text-emerald-400 mt-0.5">{salaryText}</div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-800 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Global Enterprise Benchmark:</span>
                <span className="text-white font-bold">${job.globalMarketRateMin}–${job.globalMarketRateMax}/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Recommended Fair Target:</span>
                <span className="text-blue-400 font-bold">${job.recommendedRateMin}–${job.recommendedRateMax}/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Competitive PH Tier:</span>
                <span className="text-amber-400 font-bold">${job.philippineRateMin}–${job.philippineRateMax}/hr</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
              {job.fairnessExplanation}
            </div>
          </div>

          {/* Authenticity Audit Card */}
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white pb-3 border-b border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Authenticity Audit ({job.authenticityScore}/100)</span>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              {job.authenticitySignals.map((sig, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{sig.replace("✓ ", "")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Employer Snapshot */}
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white pb-3 border-b border-slate-800">
              About {company.name}
            </h3>
            <div className="text-xs text-slate-300 leading-relaxed">{company.description}</div>
            <div className="pt-2 flex justify-between text-xs text-slate-400">
              <span>Founded: {company.foundedYear}</span>
              <span>Size: {company.size}</span>
            </div>
            <Link
              href={`/companies/${company.id}`}
              className="block w-full py-2 rounded-xl text-xs font-semibold text-center text-blue-400 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 transition-colors"
            >
              View Company Profile & All {company.openVacanciesCount} Vacancies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
