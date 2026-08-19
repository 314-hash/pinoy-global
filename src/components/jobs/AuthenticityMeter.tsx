import React from "react";
import { ShieldCheck, ShieldAlert, CheckCircle2 } from "lucide-react";

interface AuthenticityMeterProps {
  score: number;
  signals?: string[];
  showDetails?: boolean;
}

export const AuthenticityMeter: React.FC<AuthenticityMeterProps> = ({ score, signals, showDetails = false }) => {
  const isHigh = score >= 90;
  const isMedium = score >= 70 && score < 90;

  return (
    <div className="flex flex-col gap-1">
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-slate-900/60 border-slate-700/60 text-slate-200">
        {isHigh ? (
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        ) : isMedium ? (
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
        ) : (
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
        )}
        <span className="text-slate-300">Authenticity:</span>
        <span className={`font-semibold ${isHigh ? "text-emerald-400" : isMedium ? "text-blue-400" : "text-amber-400"}`}>
          {score}%
        </span>
      </div>

      {showDetails && signals && signals.length > 0 && (
        <div className="mt-2 space-y-1 text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          {signals.map((sig, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
              <span>{sig.replace("✓ ", "")}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
