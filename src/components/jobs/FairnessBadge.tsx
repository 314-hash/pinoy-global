import React from "react";
import { FairnessTier } from "@/types";
import { Scale, CheckCircle2, TrendingUp, AlertTriangle, AlertCircle } from "lucide-react";

interface FairnessBadgeProps {
  score: number;
  status: FairnessTier;
  showScore?: boolean;
}

export const FairnessBadge: React.FC<FairnessBadgeProps> = ({ score, status, showScore = true }) => {
  let badgeStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
  let icon = <CheckCircle2 className="w-3.5 h-3.5" />;
  let label = "Fair Market Pay";

  if (status === "EXCELLENT" || score >= 90) {
    badgeStyle = "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-950";
    icon = <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />;
    label = "Enterprise Global Tier";
  } else if (status === "FAIR" || score >= 80) {
    badgeStyle = "bg-blue-500/15 text-blue-300 border-blue-500/40";
    icon = <Scale className="w-3.5 h-3.5 text-blue-400" />;
    label = "Fair Remote Rate";
  } else if (status === "AVERAGE" || score >= 60) {
    badgeStyle = "bg-amber-500/15 text-amber-300 border-amber-500/40";
    icon = <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />;
    label = "Competitive PH Tier";
  } else {
    badgeStyle = "bg-rose-500/15 text-rose-300 border-rose-500/40";
    icon = <AlertCircle className="w-3.5 h-3.5 text-rose-400" />;
    label = "Below Estimated Market";
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badgeStyle}`}>
      {icon}
      <span>{label}</span>
      {showScore && (
        <span className="ml-1 px-1.5 py-0.2 rounded-full bg-black/40 text-[11px] font-semibold">
          {score}/100
        </span>
      )}
    </div>
  );
};
