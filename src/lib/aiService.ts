import { INITIAL_JOBS, SALARY_BENCHMARKS } from "./mockData";
import { calculateFairRate } from "./fairRateEngine";

export interface ResumeAnalysisResult {
  candidateName: string;
  extractedSkills: string[];
  detectedYearsExperience: number;
  atsCompatibilityScore: number;
  keywordMatchPercentage: number;
  missingHighImpactKeywords: string[];
  estimatedMarketRateRange: { min: number; max: number };
  improvementSuggestions: string[];
  topMatchingJobs: {
    jobId: string;
    title: string;
    company: string;
    matchScore: number;
    matchReasons: string[];
    gapAlerts?: string[];
  }[];
}

export function analyzeCandidateResume(resumeText: string): ResumeAnalysisResult {
  const textLower = resumeText.toLowerCase();
  
  // High demand keywords dictionary
  const skillKeywords = [
    "react",
    "next.js",
    "typescript",
    "javascript",
    "python",
    "node.js",
    "postgresql",
    "mongodb",
    "docker",
    "kubernetes",
    "aws",
    "gcp",
    "fastapi",
    "langchain",
    "llm",
    "solidity",
    "rust",
    "go",
    "tailwind css",
    "graphql",
    "ci/cd",
    "figma",
    "ui/ux",
    "agile",
    "git",
  ];

  const extractedSkills = skillKeywords.filter((skill) => textLower.includes(skill.toLowerCase()));
  
  // High-impact missing skills to recommend
  const highImpactKeywords = ["docker", "kubernetes", "postgresql", "fastapi", "langchain", "ci/cd", "rust", "typescript"];
  const missingHighImpactKeywords = highImpactKeywords.filter((k) => !extractedSkills.includes(k)).slice(0, 4);

  // Experience heuristic
  let detectedYearsExperience = 3;
  if (textLower.includes("5+ years") || textLower.includes("6 years") || textLower.includes("senior")) {
    detectedYearsExperience = 5;
  } else if (textLower.includes("8+ years") || textLower.includes("lead") || textLower.includes("principal")) {
    detectedYearsExperience = 8;
  } else if (textLower.includes("1 year") || textLower.includes("junior")) {
    detectedYearsExperience = 1;
  }

  // Calculate ATS match score
  const atsCompatibilityScore = Math.min(96, Math.max(68, 65 + extractedSkills.length * 3));
  const keywordMatchPercentage = Math.min(94, Math.max(60, 50 + extractedSkills.length * 4));

  // Compute fair rate estimate
  const rateEstimate = calculateFairRate({
    jobTitle: extractedSkills.includes("python") || extractedSkills.includes("llm") ? "AI Engineer" : "Full Stack Software Engineer",
    skills: extractedSkills,
    seniorityLevel: detectedYearsExperience >= 5 ? "Senior" : "Mid-Level",
    employerCountry: "United States",
    employmentType: "FULL_TIME",
  });

  // Calculate job match rankings
  const topMatchingJobs = INITIAL_JOBS.map((job) => {
    const jobSkills = job.skills.map((s) => s.toLowerCase());
    const matched = extractedSkills.filter((s) => jobSkills.includes(s));
    const score = Math.min(98, Math.max(50, Math.round((matched.length / Math.max(1, jobSkills.length)) * 100) + 20));

    const matchReasons = matched.map((s) => `✓ Matches required skill: ${s.toUpperCase()}`);
    if (job.remoteStatus === "REMOTE_WORLDWIDE") {
      matchReasons.push("✓ 100% Worldwide remote without regional restrictions");
    }

    const missingInJob = jobSkills.filter((s) => !extractedSkills.includes(s));
    const gapAlerts = missingInJob.length > 0 ? [`Missing preferred keyword: ${missingInJob[0]}`] : undefined;

    return {
      jobId: job.id,
      title: job.title,
      company: job.companyName,
      matchScore: score,
      matchReasons,
      gapAlerts,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  return {
    candidateName: "Filipino Professional Candidate",
    extractedSkills: extractedSkills.map((s) => s.toUpperCase()),
    detectedYearsExperience,
    atsCompatibilityScore,
    keywordMatchPercentage,
    missingHighImpactKeywords: missingHighImpactKeywords.map((k) => k.toUpperCase()),
    estimatedMarketRateRange: {
      min: rateEstimate.recommendedHourlyMin,
      max: rateEstimate.recommendedHourlyMax,
    },
    improvementSuggestions: [
      `Quantify impact with measurable business outcomes (e.g. "Reduced API latency by 45% using Redis caching").`,
      `Add modern architecture keywords (${missingHighImpactKeywords.slice(0, 2).join(", ")}) to improve automated ATS parsing match rates.`,
      `Highlight international collaboration experience and asynchronous team communication practices.`,
    ],
    topMatchingJobs,
  };
}

export interface AIChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  suggestedAction?: {
    type: "VIEW_JOB" | "VIEW_COMPANY" | "EXPLORE_SALARY";
    targetId?: string;
    url?: string;
    label: string;
  };
  referencedJobs?: typeof INITIAL_JOBS;
}

export function processAICareerAssistantQuery(query: string): AIChatMessage {
  const q = query.toLowerCase();

  if (q.includes("virtual assistant") || q.includes("va") || q.includes("executive assistant") || q.includes("operations")) {
    const vaJobs = INITIAL_JOBS.filter((j) => j.skills.some((s) => s.toLowerCase().includes("assistant") || s.toLowerCase().includes("calendar") || s.toLowerCase().includes("notion")));
    return {
      role: "assistant",
      content: `I found **${vaJobs.length} verified Direct Client Virtual Assistant vacancies** paying direct contractor rates ($14–$25/hr) with zero agency deductions:

- **${vaJobs[0]?.title}** at **${vaJobs[0]?.companyName}** ($${vaJobs[0]?.salaryMin}–$${vaJobs[0]?.salaryMax}/hr)
- Direct Application: Direct to founder career portal (No Upwork/Fiverr cuts).
- Payment: Direct Wise / Deel B2B contractor transfer.`,
      suggestedAction: {
        type: "VIEW_JOB",
        targetId: vaJobs[0]?.id,
        url: `/jobs/${vaJobs[0]?.id}`,
        label: `View ${vaJobs[0]?.title}`,
      },
      referencedJobs: vaJobs,
    };
  }

  if (q.includes("social media") || q.includes("tiktok") || q.includes("reels") || q.includes("smm") || q.includes("content")) {
    const smmJobs = INITIAL_JOBS.filter((j) => j.skills.some((s) => s.toLowerCase().includes("social") || s.toLowerCase().includes("tiktok") || s.toLowerCase().includes("capcut")));
    return {
      role: "assistant",
      content: `Found **${smmJobs.length} verified Direct Social Media & Content Management roles**:

- **${smmJobs[0]?.title}** at **${smmJobs[0]?.companyName}**
- **Rate**: $${smmJobs[0]?.salaryMin}–$${smmJobs[0]?.salaryMax}/hr
- **Skills**: CapCut, TikTok, Instagram Reels, Metricool, Canva Pro.
- **Application**: Direct employer portal with immediate portfolio review.`,
      suggestedAction: {
        type: "VIEW_JOB",
        targetId: smmJobs[0]?.id,
        url: `/jobs/${smmJobs[0]?.id}`,
        label: "Inspect Social Media Role",
      },
      referencedJobs: smmJobs,
    };
  }

  if (q.includes("direct client") || q.includes("no agency") || q.includes("direct employer")) {
    const directJobs = INITIAL_JOBS.filter((j) => j.companyName.toLowerCase().includes("direct client"));
    return {
      role: "assistant",
      content: `Here are **${directJobs.length} verified Direct Client opportunities** where you work directly with US/UK founders and brands without platform cuts:

- 100% Direct Application to official company portals
- Direct contractor payroll (Wise, Deel, Bank Wire)
- Transparent hourly wages ($14–$28/hr)`,
      suggestedAction: {
        type: "VIEW_JOB",
        url: "/jobs",
        label: "Browse Direct Client Vacancies",
      },
      referencedJobs: directJobs,
    };
  }

  if (q.includes("remote ai") || q.includes("ai job") || q.includes("machine learning") || q.includes("llm")) {
    const aiJobs = INITIAL_JOBS.filter((j) => j.skills.some((s) => ["python", "rag", "langchain", "vector db"].includes(s.toLowerCase())));
    return {
      role: "assistant",
      content: `I found **${aiJobs.length} active verified AI vacancies** accepting remote applications from the Philippines with competitive global compensation.
      
Leading highlight:
- **${aiJobs[0].title}** at **${aiJobs[0].companyName}**
- **Compensation**: $${aiJobs[0].salaryMin}–$${aiJobs[0].salaryMax}/hr ($72k–114k/yr)
- **Fairness Score**: ${aiJobs[0].fairnessScore}/100 (Enterprise Tier)
- **Filipino Status**: 🇵🇭 Verified Filipino-Friendly (Deel international payroll)`,
      suggestedAction: {
        type: "VIEW_JOB",
        targetId: aiJobs[0].id,
        url: `/jobs/${aiJobs[0].id}`,
        label: `View ${aiJobs[0].title}`,
      },
      referencedJobs: aiJobs,
    };
  }

  if (q.includes("underpaid") || q.includes("fair rate") || q.includes("how much") || q.includes("salary")) {
    return {
      role: "assistant",
      content: `Based on our **Q3 Global Wage Intelligence Index**, Filipino knowledge workers in tech typically command:
      
- **Global Enterprise Market**: $35–$65/hr ($72k–$135k/year)
- **International Remote Rate**: $28–$48/hr ($58k–$100k/year)
- **Philippine Competitive Tier**: $18–$35/hr ($37k–$72k/year)

⚠️ **Anti-Lowball Check**: If an international client offers under $12/hr for mid-level engineering or under $8/hr for skilled design/operations, it is classified as **Significantly Below Market**. Use our interactive calculator to generate benchmark proofs for negotiations.`,
      suggestedAction: {
        type: "EXPLORE_SALARY",
        url: "/fair-rate-checker",
        label: "Calculate My Fair Market Rate",
      },
    };
  }

  if (q.includes("blockchain") || q.includes("web3") || q.includes("solidity") || q.includes("crypto")) {
    const web3Jobs = INITIAL_JOBS.filter((j) => j.skills.some((s) => ["solidity", "web3", "rust"].includes(s.toLowerCase())));
    return {
      role: "assistant",
      content: `Found **${web3Jobs.length} verified Web3 opportunities**:
      
- **${web3Jobs[0].title}** at **${web3Jobs[0].companyName}**
- **Rate**: $${web3Jobs[0].salaryMin}–$${web3Jobs[0].salaryMax}/hr with crypto/fiat payment flexibility.
- **ATS Application**: Direct Greenhouse pipeline.`,
      suggestedAction: {
        type: "VIEW_JOB",
        targetId: web3Jobs[0].id,
        url: `/jobs/${web3Jobs[0].id}`,
        label: "Inspect Web3 Vacancy",
      },
      referencedJobs: web3Jobs,
    };
  }

  // Default query response with matched database listings
  return {
    role: "assistant",
    content: `I searched our indexed database of verified global opportunities. Here are positions matching your career interests with transparent compensation and direct ATS application links.`,
    suggestedAction: {
      type: "VIEW_JOB",
      url: "/jobs",
      label: "Browse All Verified Vacancies",
    },
    referencedJobs: INITIAL_JOBS.slice(0, 3),
  };
}
