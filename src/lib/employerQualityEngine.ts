import { QualityLabel } from "@/types";

export interface EmployerQualityParams {
  domainAgeYears?: number;
  hasOfficialCareersPage: boolean;
  activeVacanciesCount: number;
  salaryTransparencyRatio: number; // 0 to 1
  averageGlassdoorRating?: number; // 1 to 5
  isDomainVerified: boolean;
  hasReportedScams: boolean;
}

export function evaluateEmployerQuality(params: EmployerQualityParams): {
  score: number;
  label: QualityLabel;
  highlights: string[];
} {
  let score = 70;
  const highlights: string[] = [];

  if (params.isDomainVerified) {
    score += 15;
    highlights.push("Verified domain and enterprise organization");
  }

  if (params.hasOfficialCareersPage) {
    score += 10;
    highlights.push("Direct official ATS pipeline");
  }

  if (params.salaryTransparencyRatio > 0.7) {
    score += 10;
    highlights.push("High salary transparency (lists upfront compensation)");
  }

  if (params.activeVacanciesCount >= 5) {
    score += 5;
    highlights.push("Active hiring velocity across multiple teams");
  }

  if (params.hasReportedScams) {
    score -= 40;
    highlights.push("Flagged for candidate review");
  }

  const finalScore = Math.max(15, Math.min(100, score));

  let label: QualityLabel = "TRUSTED_EMPLOYER";
  if (finalScore >= 90) {
    label = "VERIFIED_EMPLOYER";
  } else if (finalScore >= 75) {
    label = "TRUSTED_EMPLOYER";
  } else if (finalScore >= 60) {
    label = "NEW_EMPLOYER";
  } else if (finalScore >= 40) {
    label = "NEEDS_REVIEW";
  } else {
    label = "HIGH_RISK";
  }

  return {
    score: finalScore,
    label,
    highlights,
  };
}
