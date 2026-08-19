import React from "react";
import { FilipinoStatus } from "@/types";
import { Globe2, Sparkles, HelpCircle, Lock } from "lucide-react";

interface FilipinoFriendlyBadgeProps {
  status: FilipinoStatus;
  proof?: string;
  compact?: boolean;
}

export const FilipinoFriendlyBadge: React.FC<FilipinoFriendlyBadgeProps> = ({ status, proof, compact = false }) => {
  if (status === "VERIFIED") {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-500/15 via-blue-500/15 to-rose-500/15 border border-amber-500/40 text-amber-300 shadow-sm">
        <span className="text-sm">🇵🇭</span>
        <span>Verified Filipino-Friendly</span>
        {!compact && proof && <Sparkles className="w-3 h-3 text-amber-400" />}
      </div>
    );
  }

  if (status === "LIKELY") {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/30 text-blue-300">
        <Globe2 className="w-3.5 h-3.5 text-blue-400" />
        <span>Worldwide Remote Compatible</span>
      </div>
    );
  }

  if (status === "NOT_ELIGIBLE") {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 border border-rose-500/30 text-rose-300">
        <Lock className="w-3.5 h-3.5 text-rose-400" />
        <span>Restricted Residency Required</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-400">
      <HelpCircle className="w-3.5 h-3.5" />
      <span>International Eligibility Unknown</span>
    </div>
  );
};
