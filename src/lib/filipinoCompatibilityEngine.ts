import { FilipinoStatus } from "@/types";

export interface FilipinoCompatibilityParams {
  jobLocation: string;
  remoteStatus: string;
  timezoneRequirements?: string;
  country: string;
  hasHistoricalFilipinoHires?: boolean;
  descriptionText: string;
}

export interface FilipinoCompatibilityResult {
  status: FilipinoStatus;
  badgeLabel: string;
  evidence: string[];
  recommendation: string;
}

export function evaluateFilipinoCompatibility(params: FilipinoCompatibilityParams): FilipinoCompatibilityResult {
  const evidence: string[] = [];
  const desc = (params.descriptionText || "").toLowerCase();
  const loc = (params.jobLocation || "").toLowerCase();
  const tz = (params.timezoneRequirements || "").toLowerCase();

  // Negative indicators
  const requiresUsResidency =
    desc.includes("us citizens only") ||
    desc.includes("must reside in us") ||
    desc.includes("must be located in the united states") ||
    desc.includes("w2 only") ||
    desc.includes("authorized to work in the us without sponsorship") ||
    loc.includes("us only") ||
    loc.includes("united states only");

  const requiresEuResidency =
    desc.includes("eu citizens only") ||
    desc.includes("must reside in eu") ||
    desc.includes("uk residents only") ||
    loc.includes("eu only");

  if (requiresUsResidency || requiresEuResidency) {
    return {
      status: "NOT_ELIGIBLE",
      badgeLabel: "Strict Regional Residency Required",
      evidence: [
        requiresUsResidency ? "Requires US legal residency / W2 employment" : "Requires EU/UK residency",
        "International contractor hiring not supported for this specific requisition",
      ],
      recommendation: "Skip unless you possess valid dual citizenship or permanent local work authorization in the hiring country.",
    };
  }

  // Positive indicators
  let positiveScore = 0;

  if (params.hasHistoricalFilipinoHires) {
    evidence.push("✓ Verified track record of hiring Filipino talent on platform/LinkedIn");
    positiveScore += 40;
  }

  if (
    params.remoteStatus === "REMOTE_WORLDWIDE" ||
    loc.includes("worldwide") ||
    loc.includes("global") ||
    loc.includes("anywhere") ||
    desc.includes("work from anywhere")
  ) {
    evidence.push("✓ Work from anywhere policy (Worldwide Remote)");
    positiveScore += 30;
  }

  if (
    loc.includes("apac") ||
    loc.includes("asia") ||
    loc.includes("philippines") ||
    tz.includes("asia") ||
    tz.includes("flexible") ||
    tz.includes("manila")
  ) {
    evidence.push("✓ Asia-Pacific / Manila timezone friendly (UTC+8 compatible)");
    positiveScore += 20;
  }

  if (
    desc.includes("contractor") ||
    desc.includes("b2b") ||
    desc.includes("international payroll") ||
    desc.includes("deel") ||
    desc.includes("oyster") ||
    desc.includes("remote.com")
  ) {
    evidence.push("✓ Global contractor / EOR payroll supported (Deel, Remote, or Direct B2B)");
    positiveScore += 20;
  }

  if (positiveScore >= 50) {
    return {
      status: "VERIFIED",
      badgeLabel: "🇵🇭 Verified Filipino-Friendly",
      evidence,
      recommendation: "High confidence match. Direct application enthusiastically welcomed for PH applicants.",
    };
  } else if (positiveScore >= 20) {
    return {
      status: "LIKELY",
      badgeLabel: "🌎 Likely Remote Compatible",
      evidence: evidence.length > 0 ? evidence : ["Global remote vacancy without explicit geographic lock"],
      recommendation: "Good fit. Verify timezone overlap expectations during initial contact.",
    };
  } else {
    return {
      status: "UNKNOWN",
      badgeLabel: "International Applicability Unknown",
      evidence: ["Standard remote posting without explicit contractor or regional details"],
      recommendation: "Apply directly and clarify remote international contractor terms in your cover note.",
    };
  }
}
