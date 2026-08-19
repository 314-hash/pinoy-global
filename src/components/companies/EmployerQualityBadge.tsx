import React from "react";
import { QualityLabel } from "@/types";
import { Award, CheckCircle, Clock, AlertTriangle, ShieldAlert } from "lucide-react";

interface EmployerQualityBadgeProps {
  label: QualityLabel;
  score: number;
}

export const EmployerQualityBadge: React.FC<EmployerQualityBadgeProps> = ({ label, score }) => {
  if (label === "VERIFIED_EMPLOYER") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
        <Award className="w-3 h-3 text-emerald-400" />
        <span>Verified Employer ({score}/100)</span>
      </span>
    );
  }

  if (label === "TRUSTED_EMPLOYER") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/15 border border-blue-500/30 text-blue-300">
        <CheckCircle className="w-3 h-3 text-blue-400" />
        <span>Trusted Employer ({score}/100)</span>
      </span>
    );
  }

  if (label === "NEW_EMPLOYER") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300">
        <Clock className="w-3 h-3 text-slate-400" />
        <span>New Employer</span>
      </span>
    );
  }

  if (label === "NEEDS_REVIEW") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 border border-amber-500/30 text-amber-300">
        <AlertTriangle className="w-3 h-3 text-amber-400" />
        <span>Needs Community Review</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/15 border border-rose-500/30 text-rose-300">
      <ShieldAlert className="w-3 h-3 text-rose-400" />
      <span>High Risk Employer</span>
    </span>
  );
};
