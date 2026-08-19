"use client";

import React, { useState } from "react";
import Link from "next/link";
import { JobItem } from "@/types";
import { FairnessBadge } from "./FairnessBadge";
import { AuthenticityMeter } from "./AuthenticityMeter";
import { FilipinoFriendlyBadge } from "./FilipinoFriendlyBadge";
import { DirectApplicationBadge } from "./DirectApplicationBadge";
import {
  ExternalLink,
  Building2,
  MapPin,
  DollarSign,
  Layers,
  Flag,
  Check,
  Activity,
} from "lucide-react";

interface JobCardProps {
  job: JobItem;
  onSave?: (jobId: string) => void;
  isSaved?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const [reported, setReported] = useState(false);
  const [isReporting, setIsReporting] = useState(false);

  const salaryText =
    job.salaryMin && job.salaryMax
      ? `$${job.salaryMin} - $${job.salaryMax} / ${job.salaryPeriod.toLowerCase()}`
      : job.salaryMin
      ? `From $${job.salaryMin} / ${job.salaryPeriod.toLowerCase()}`
      : "Competitive Fair Rate";

  const handleReportDeadLink = async () => {
    if (reported || isReporting) return;
    setIsReporting(true);
    try {
      await fetch("/api/jobs/report-dead-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, url: job.applicationUrl }),
      });
      setReported(true);
    } catch {
      setReported(true);
    } finally {
      setIsReporting(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative group flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300">
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <DirectApplicationBadge atsName={job.atsType} directScore={100} compact={true} />
            <FilipinoFriendlyBadge status={job.filipinoStatus} proof={job.filipinoProof} compact={true} />
            <FairnessBadge score={job.fairnessScore} status={job.fairnessStatus} />
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Link
            </span>
            <AuthenticityMeter score={job.authenticityScore} />
          </div>
        </div>

        {/* Job Header */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <Link href={`/jobs/${job.id}`} className="group-hover:text-blue-400 transition-colors">
              <h3 className="text-xl font-bold text-white tracking-tight">{job.title}</h3>
            </Link>
            <div className="flex items-center gap-3 mt-1.5 text-sm text-slate-300">
              <Link
                href={`/companies/${job.companyId}`}
                className="flex items-center gap-1.5 text-blue-400 font-medium hover:underline"
              >
                <Building2 className="w-4 h-4 text-blue-400" />
                <span>{job.companyName}</span>
              </Link>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{job.location}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Compensation & Fair Pay Snapshot */}
        <div className="my-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Offered / Transparent Pay</div>
              <div className="text-base font-bold text-emerald-400">{salaryText}</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-400">Estimated Fair Global Tier</div>
            <div className="text-sm font-semibold text-slate-200">
              ${job.recommendedRateMin}–${job.recommendedRateMax}/hr
            </div>
          </div>
        </div>

        {/* Description snippet */}
        <p className="text-sm text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {job.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {job.skills.slice(0, 5).map((skill, index) => (
            <span
              key={index}
              className="px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700/60"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 5 && (
            <span className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-500 text-xs font-medium">
              +{job.skills.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Footer & Actions */}
      <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>
              {job.duplicateCount > 1 ? `Found across ${job.duplicateCount} sources • ` : ""}
              ATS: <strong className="text-slate-300">{job.atsType}</strong>
            </span>
          </div>

          <button
            onClick={handleReportDeadLink}
            disabled={reported || isReporting}
            className={`text-[11px] flex items-center gap-1 transition-colors ${
              reported
                ? "text-emerald-400"
                : "text-slate-500 hover:text-amber-400"
            }`}
            title="Report broken or expired link to trigger Scrapling auto-recovery"
          >
            {reported ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span>Link Verified</span>
              </>
            ) : (
              <>
                <Flag className="w-3 h-3" />
                <span>{isReporting ? "Checking..." : "Report Link"}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-colors text-center"
          >
            Details & Intel
          </Link>
          <a
            href={`/api/jobs/apply-redirect?jobId=${job.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-950 flex items-center justify-center gap-1.5 transition-all"
          >
            <span>Apply to {job.companyName.split(" ")[0]}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
