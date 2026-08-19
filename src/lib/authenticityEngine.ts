export interface AuthenticityAssessmentParams {
  companyDomain?: string;
  applicationUrl: string;
  jobDescription: string;
  salaryHourly?: number;
  atsType?: string;
  companyVerified?: boolean;
}

export interface AuthenticityAssessmentResult {
  score: number;
  signals: string[];
  isSuspicious: boolean;
  warnings: string[];
}

export function assessJobAuthenticity(params: AuthenticityAssessmentParams): AuthenticityAssessmentResult {
  let score = 100;
  const signals: string[] = [];
  const warnings: string[] = [];

  // 1. Check application URL legitimacy
  const appUrl = (params.applicationUrl || "").toLowerCase();
  const legitimateAtsDomains = [
    "greenhouse.io",
    "lever.co",
    "ashbyhq.com",
    "myworkdayjobs.com",
    "icims.com",
    "smartrecruiters.com",
    "bamboohr.com",
    "workable.com",
    "recruitee.com",
    "rippling.com",
    "breezy.hr",
    "pinpointhq.com",
  ];

  const hasOfficialAts = legitimateAtsDomains.some((d) => appUrl.includes(d));

  if (hasOfficialAts) {
    signals.push("✓ Official Verified ATS Endpoint");
  } else if (params.companyDomain && appUrl.includes(params.companyDomain.toLowerCase())) {
    signals.push("✓ Direct Company Domain Careers Page");
  } else {
    signals.push("• Custom / Third-Party Application Portal");
    score -= 10;
  }

  // 2. Scam Indicators in Job Description
  const desc = (params.jobDescription || "").toLowerCase();

  if (desc.includes("telegram") || desc.includes("whatsapp") || desc.includes("contact @")) {
    warnings.push("Contains Telegram or WhatsApp contact info (frequent scam pattern)");
    score -= 35;
  } else {
    signals.push("✓ No off-platform instant messaging contact loops");
  }

  if (desc.includes("crypto fee") || desc.includes("processing fee") || desc.includes("security deposit") || desc.includes("send payment")) {
    warnings.push("Mentions upfront fees or deposits (Never pay to apply!)");
    score -= 50;
  }

  if (desc.includes("no experience needed $100/hr") || desc.includes("make $5000 a week easily")) {
    warnings.push("Unrealistic compensation promises for zero requirements");
    score -= 30;
  }

  // 3. Domain TLS and verification
  if (params.companyVerified) {
    signals.push("✓ Registered & Verified Employer Entity");
  } else {
    score -= 5;
  }

  if (appUrl.startsWith("https://")) {
    signals.push("✓ Encrypted Application Pipeline (HTTPS)");
  } else {
    warnings.push("Unencrypted HTTP application link");
    score -= 20;
  }

  // 4. Abnormal salary check
  if (params.salaryHourly && params.salaryHourly > 350) {
    warnings.push("Unusually high hourly rate, manual verification recommended");
    score -= 10;
  }

  const finalScore = Math.max(10, Math.min(100, score));

  return {
    score: finalScore,
    signals,
    isSuspicious: finalScore < 60 || warnings.length > 0,
    warnings,
  };
}
