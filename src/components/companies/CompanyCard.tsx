import React from "react";
import Link from "next/link";
import { CompanyItem } from "@/types";
import { EmployerQualityBadge } from "./EmployerQualityBadge";
import { FilipinoFriendlyBadge } from "../jobs/FilipinoFriendlyBadge";
import { Building2, Globe2, Briefcase, ExternalLink, Sparkles } from "lucide-react";

interface CompanyCardProps {
  company: CompanyItem;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300">
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <EmployerQualityBadge label={company.qualityLabel} score={company.employerQualityScore} />
          <FilipinoFriendlyBadge status={company.filipinoHiringStatus} proof={company.filipinoHiringProof} compact={true} />
        </div>

        {/* Company Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <Link href={`/companies/${company.id}`} className="hover:text-blue-400 transition-colors">
              <h3 className="text-xl font-bold text-white tracking-tight">{company.name}</h3>
            </Link>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
              <span>{company.industry}</span>
              <span>•</span>
              <span>{company.country}</span>
              <span>•</span>
              <span>{company.size} employees</span>
            </div>
          </div>
        </div>

        {/* Hiring Proof Quote */}
        {company.filipinoHiringProof && (
          <div className="my-3.5 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
            <span className="font-semibold text-amber-400">🇵🇭 Verified Evidence: </span>
            {company.filipinoHiringProof}
          </div>
        )}

        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {company.description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 my-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
          <div>
            <div className="text-[11px] text-slate-400">Open Vacancies</div>
            <div className="text-sm font-bold text-white flex items-center justify-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-blue-400" />
              <span>{company.openVacanciesCount} Active</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Fair Pay Score</div>
            <div className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{company.fairPayScore}/100</span>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1 mb-4">
          {company.skillsCommonlyRequested.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 text-[11px] font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-400 flex items-center gap-1">
          <Globe2 className="w-3.5 h-3.5 text-slate-500" />
          <span>ATS: {company.atsProvider}</span>
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={`/companies/${company.id}`}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Profile & Jobs
          </Link>
          {company.careersUrl && (
            <a
              href={company.careersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 transition-colors"
              title="Direct Careers Portal"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
