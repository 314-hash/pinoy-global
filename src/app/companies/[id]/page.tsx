import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIAL_COMPANIES, INITIAL_JOBS } from "@/lib/mockData";
import { EmployerQualityBadge } from "@/components/companies/EmployerQualityBadge";
import { FilipinoFriendlyBadge } from "@/components/jobs/FilipinoFriendlyBadge";
import { JobCard } from "@/components/jobs/JobCard";
import {
  Building2,
  Globe2,
  ExternalLink,
  MapPin,
  Users,
  Calendar,
  Sparkles,
  ShieldCheck,
  ArrowLeft,
  Briefcase,
} from "lucide-react";

interface CompanyDetailPageProps {
  params: { id: string };
}

export default function CompanyDetailPage({ params }: CompanyDetailPageProps) {
  const company =
    INITIAL_COMPANIES.find((c) => c.id === params.id || c.slug === params.id) ||
    INITIAL_COMPANIES[0];

  if (!company) {
    notFound();
  }

  const openJobs = INITIAL_JOBS.filter((j) => j.companyId === company.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back Button */}
      <div>
        <Link
          href="/companies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Companies</span>
        </Link>
      </div>

      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <EmployerQualityBadge label={company.qualityLabel} score={company.employerQualityScore} />
            <FilipinoFriendlyBadge status={company.filipinoHiringStatus} proof={company.filipinoHiringProof} />
          </div>

          {company.careersUrl && (
            <a
              href={company.careersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-1.5 shadow-md shadow-blue-950"
            >
              <span>Official ATS Portal ({company.atsProvider})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white">{company.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-300">
              <span className="font-semibold text-blue-400">{company.industry}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{company.city ? `${company.city}, ` : ""}{company.country}</span>
              </span>
              <span>•</span>
              <span>{company.size} employees</span>
              <span>•</span>
              <span>Founded {company.foundedYear}</span>
            </div>
          </div>
        </div>

        {/* Verified Philippine Hiring Evidence Banner */}
        {company.filipinoHiringProof && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
            <strong className="text-amber-400 font-bold">🇵🇭 Verified Philippine Hiring Telemetry: </strong>
            {company.filipinoHiringProof}
          </div>
        )}
      </div>

      {/* Grid: Open Jobs & Company Intelligence */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-400" />
            <span>Open Verified Vacancies at {company.name}</span>
          </h2>
          <span className="text-xs text-slate-400">{openJobs.length} Active Positions</span>
        </div>

        {openJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {openJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-2xl p-8 text-center border border-slate-800 text-xs text-slate-400">
            No specific positions open in this immediate batch. Check back soon or visit their direct ATS portal.
          </div>
        )}
      </div>
    </div>
  );
}
