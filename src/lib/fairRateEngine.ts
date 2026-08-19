import { FairnessTier } from "@/types";

export interface FairRateCalculationParams {
  jobTitle: string;
  skills: string[];
  seniorityLevel: "Junior" | "Mid-Level" | "Senior" | "Lead" | "Principal";
  employerCountry: string;
  employmentType: string;
  offeredSalaryMin?: number;
  offeredSalaryMax?: number;
  offeredSalaryPeriod?: "HOURLY" | "MONTHLY" | "ANNUAL";
}

export interface FairRateResult {
  globalHourlyMin: number;
  globalHourlyMax: number;
  apacHourlyMin: number;
  apacHourlyMax: number;
  phCompetitiveHourlyMin: number;
  phCompetitiveHourlyMax: number;
  recommendedHourlyMin: number;
  recommendedHourlyMax: number;
  annualEquivalentGlobal: { min: number; max: number };
  annualEquivalentPhCompetitive: { min: number; max: number };
  fairnessScore: number;
  fairnessStatus: FairnessTier;
  explanation: string;
  confidenceScore: number;
}

// Base hourly rates by role category for Mid-Level US/Global
const ROLE_BASE_RATES: Record<string, { min: number; max: number }> = {
  ai: { min: 35, max: 70 },
  machine_learning: { min: 35, max: 75 },
  data_scientist: { min: 30, max: 60 },
  blockchain: { min: 35, max: 80 },
  web3: { min: 35, max: 75 },
  full_stack: { min: 25, max: 55 },
  frontend: { min: 22, max: 48 },
  backend: { min: 26, max: 58 },
  devops: { min: 30, max: 65 },
  cloud: { min: 30, max: 65 },
  mobile: { min: 25, max: 52 },
  qa: { min: 18, max: 38 },
  ui_ux: { min: 22, max: 48 },
  product_manager: { min: 30, max: 65 },
  scrum_master: { min: 22, max: 45 },
  cybersecurity: { min: 32, max: 70 },
  customer_support: { min: 12, max: 22 },
  virtual_assistant: { min: 10, max: 20 },
  graphic_designer: { min: 15, max: 32 },
  copywriter: { min: 15, max: 35 },
  marketing: { min: 18, max: 40 },
  accountant: { min: 18, max: 38 },
  general_tech: { min: 22, max: 45 },
};

export function calculateFairRate(params: FairRateCalculationParams): FairRateResult {
  const titleLower = params.jobTitle.toLowerCase();
  
  // 1. Detect role category
  let matchedKey = "general_tech";
  for (const key of Object.keys(ROLE_BASE_RATES)) {
    const formatted = key.replace("_", " ");
    if (titleLower.includes(formatted) || titleLower.includes(key)) {
      matchedKey = key;
      break;
    }
  }

  // Check specific keywords
  if (titleLower.includes("ai ") || titleLower.includes("prompt") || titleLower.includes("llm") || titleLower.includes("gpt")) {
    matchedKey = "ai";
  } else if (titleLower.includes("solidity") || titleLower.includes("smart contract") || titleLower.includes("crypto")) {
    matchedKey = "blockchain";
  } else if (titleLower.includes("react") || titleLower.includes("node") || titleLower.includes("next.js") || titleLower.includes("software")) {
    matchedKey = "full_stack";
  }

  const base = ROLE_BASE_RATES[matchedKey] || ROLE_BASE_RATES.general_tech;

  // 2. Apply Seniority Multipliers
  const seniorityMultipliers: Record<string, number> = {
    Junior: 0.65,
    "Mid-Level": 1.0,
    Senior: 1.45,
    Lead: 1.8,
    Principal: 2.2,
  };
  const seniorityMult = seniorityMultipliers[params.seniorityLevel] || 1.0;

  // 3. Country of employer multiplier
  const countryLower = (params.employerCountry || "").toLowerCase();
  let employerMult = 1.0;
  if (countryLower.includes("united states") || countryLower.includes("usa") || countryLower.includes("us")) {
    employerMult = 1.05;
  } else if (countryLower.includes("switzerland") || countryLower.includes("singapore") || countryLower.includes("australia") || countryLower.includes("united kingdom") || countryLower.includes("uk")) {
    employerMult = 0.98;
  } else if (countryLower.includes("canada") || countryLower.includes("germany") || countryLower.includes("netherlands")) {
    employerMult = 0.92;
  }

  // Skill complexity boost
  const highDemandSkills = ["rust", "solidity", "kubernetes", "llm", "pytorch", "langchain", "terraform", "go", "elixir"];
  const matchesCount = params.skills.filter((s) => highDemandSkills.some((h) => s.toLowerCase().includes(h))).length;
  const skillBoost = 1 + Math.min(matchesCount * 0.05, 0.25);

  const globalMin = Math.round(base.min * seniorityMult * employerMult * skillBoost);
  const globalMax = Math.round(base.max * seniorityMult * employerMult * skillBoost);

  // Regional International & PH Competitive Tiers
  const apacMin = Math.round(globalMin * 0.75);
  const apacMax = Math.round(globalMax * 0.78);

  const phCompetitiveMin = Math.round(globalMin * 0.55);
  const phCompetitiveMax = Math.round(globalMax * 0.62);

  const recommendedMin = Math.round(globalMin * 0.65);
  const recommendedMax = Math.round(globalMax * 0.85);

  // Normalize offered salary to hourly
  let offeredHourly: number | undefined = undefined;
  if (params.offeredSalaryMin || params.offeredSalaryMax) {
    const rawVal = params.offeredSalaryMax || params.offeredSalaryMin || 0;
    if (params.offeredSalaryPeriod === "ANNUAL") {
      offeredHourly = rawVal / 2080;
    } else if (params.offeredSalaryPeriod === "MONTHLY") {
      offeredHourly = rawVal / 160;
    } else {
      offeredHourly = rawVal;
    }
  }

  // Calculate Fairness Score (0-100)
  let fairnessScore = 85;
  let fairnessStatus: FairnessTier = "FAIR";
  let explanation = "Fair market compensation relative to international standards for this skill level.";

  if (offeredHourly !== undefined) {
    if (offeredHourly >= globalMin) {
      fairnessScore = Math.min(100, 92 + Math.round((offeredHourly - globalMin) / 5));
      fairnessStatus = "EXCELLENT";
      explanation = `Rate ($${offeredHourly.toFixed(0)}/hr) meets or exceeds global enterprise benchmarks.`;
    } else if (offeredHourly >= recommendedMin) {
      fairnessScore = 82 + Math.round(((offeredHourly - recommendedMin) / (globalMin - recommendedMin)) * 9);
      fairnessStatus = "FAIR";
      explanation = `Rate is highly competitive for international remote workers and well above local Philippine rates.`;
    } else if (offeredHourly >= phCompetitiveMin) {
      fairnessScore = 65 + Math.round(((offeredHourly - phCompetitiveMin) / (recommendedMin - phCompetitiveMin)) * 16);
      fairnessStatus = "AVERAGE";
      explanation = `Rate is aligned with competitive local rates, though below global tier. Suitable for gaining international experience.`;
    } else if (offeredHourly >= phCompetitiveMin * 0.7) {
      fairnessScore = 45 + Math.round(((offeredHourly - phCompetitiveMin * 0.7) / (phCompetitiveMin * 0.3)) * 19);
      fairnessStatus = "BELOW_MARKET";
      explanation = `Rate is below the estimated market range for this specialization. Consider negotiating closer to $${recommendedMin}/hr.`;
    } else {
      fairnessScore = Math.max(15, Math.round((offeredHourly / (phCompetitiveMin * 0.7)) * 40));
      fairnessStatus = "UNDER_MARKET";
      explanation = `Significant discount detected relative to global skill value. We encourage requesting fair compensation.`;
    }
  }

  return {
    globalHourlyMin: globalMin,
    globalHourlyMax: globalMax,
    apacHourlyMin: apacMin,
    apacHourlyMax: apacMax,
    phCompetitiveHourlyMin: phCompetitiveMin,
    phCompetitiveHourlyMax: phCompetitiveMax,
    recommendedHourlyMin: recommendedMin,
    recommendedHourlyMax: recommendedMax,
    annualEquivalentGlobal: {
      min: globalMin * 2080,
      max: globalMax * 2080,
    },
    annualEquivalentPhCompetitive: {
      min: phCompetitiveMin * 2080,
      max: phCompetitiveMax * 2080,
    },
    fairnessScore,
    fairnessStatus,
    explanation,
    confidenceScore: 92,
  };
}
