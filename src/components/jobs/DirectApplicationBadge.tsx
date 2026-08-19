import React from "react";
import { ApplicationDestinationType } from "@/lib/directEmployerEngine";
import { ShieldCheck, CheckCircle2, Building2, ExternalLink } from "lucide-react";

interface DirectApplicationBadgeProps {
  destinationType?: ApplicationDestinationType | string;
  directScore?: number;
  atsName?: string;
  compact?: boolean;
}

export const DirectApplicationBadge: React.FC<DirectApplicationBadgeProps> = ({
  destinationType = "COMPANY_CAREERS",
  directScore = 100,
  atsName = "Official ATS",
  compact = false,
}) => {
  const isOfficialAts = [
    "GREENHOUSE",
    "LEVER",
    "ASHBY",
    "WORKDAY",
    "SMARTRECRUITERS",
    "WORKABLE",
    "BAMBOOHR",
    "PERSONIO",
    "RECRUITEE",
    "BREEZY",
    "RIPPLING",
    "ICIMS",
  ].includes(destinationType);

  const isCompanyCareers = destinationType === "COMPANY_CAREERS" || destinationType === "DIRECT_COMPANY_FORM";

  if (isOfficialAts || directScore >= 95) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        <span>{isOfficialAts ? `🟢 OFFICIAL ATS (${atsName})` : "🟢 DIRECT EMPLOYER"}</span>
        {!compact && (
          <span className="ml-1 px-1.5 py-0.2 rounded bg-black/40 text-[10px] text-emerald-400 font-bold">
            100% Direct
          </span>
        )}
      </div>
    );
  }

  if (isCompanyCareers || directScore >= 85) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/15 border border-blue-500/40 text-blue-300">
        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
        <span>🟢 COMPANY CAREERS</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300">
      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
      <span>🟡 VERIFIED EXTERNAL</span>
    </div>
  );
};
