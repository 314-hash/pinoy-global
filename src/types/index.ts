export type OpportunityType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "FREELANCE"
  | "PROJECT"
  | "INTERNSHIP"
  | "APPRENTICESHIP"
  | "STARTUP"
  | "WEB3"
  | "AI_BOUNTY"
  | "RESEARCH_GRANT";

export type JobStatus = "OPEN" | "RECENT" | "EXPIRING" | "CLOSED" | "FILLED" | "UNKNOWN";

export type RemoteStatus = "REMOTE_WORLDWIDE" | "REMOTE_APAC" | "HYBRID" | "ONSITE";

export type FilipinoStatus = "VERIFIED" | "LIKELY" | "UNKNOWN" | "NOT_ELIGIBLE";

export type FairnessTier = "EXCELLENT" | "FAIR" | "AVERAGE" | "BELOW_MARKET" | "UNDER_MARKET";

export type QualityLabel = "VERIFIED_EMPLOYER" | "TRUSTED_EMPLOYER" | "NEW_EMPLOYER" | "NEEDS_REVIEW" | "HIGH_RISK";

export interface JobItem {
  id: string;
  title: string;
  slug: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  companyCountry: string;
  companyIndustry: string;
  description: string;
  requirements?: string;
  employmentType: string;
  location: string;
  country: string;
  remoteStatus: RemoteStatus;
  timezoneRequirements: string;
  
  // Salary
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  salaryPeriod: "HOURLY" | "MONTHLY" | "ANNUAL";
  salaryIsTransparent: boolean;
  
  // Rates & Intelligence
  globalMarketRateMin: number;
  globalMarketRateMax: number;
  philippineRateMin: number;
  philippineRateMax: number;
  recommendedRateMin: number;
  recommendedRateMax: number;
  fairnessScore: number;
  fairnessStatus: FairnessTier;
  fairnessExplanation: string;
  
  // Authenticity & Employer
  authenticityScore: number;
  authenticitySignals: string[];
  employerQualityScore: number;
  qualityLabel: QualityLabel;
  filipinoStatus: FilipinoStatus;
  filipinoProof: string;
  
  // Sources
  applicationUrl: string;
  primarySource: string;
  atsType: string;
  externalJobId?: string;
  duplicateCount: number;
  sources: string[];
  
  // Metadata
  jobStatus: JobStatus;
  datePosted: string;
  dateUpdated: string;
  skills: string[];
  experienceLevel: string;
}

export interface UniversalOpportunity {
  id: string;
  title: string;
  type: OpportunityType;
  organizationName: string;
  companyId?: string;
  description: string;
  location: string;
  compensation: string;
  rateType: string;
  estimatedUsdHourly: number;
  fairnessScore: number;
  filipinoStatus: FilipinoStatus;
  applicationUrl: string;
  skills: string[];
  status: string;
  deadline?: string;
  datePosted: string;
}

export interface CompanyItem {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  websiteUrl: string;
  careersUrl?: string;
  country: string;
  city?: string;
  industry: string;
  size: string;
  foundedYear: number;
  remotePolicy: RemoteStatus;
  filipinoHiringStatus: FilipinoStatus;
  filipinoHiringProof: string;
  averageSalaryHourly: number;
  fairPayScore: number;
  employerQualityScore: number;
  qualityLabel: QualityLabel;
  isVerified: boolean;
  atsProvider: string;
  description: string;
  openVacanciesCount: number;
  remoteOpportunitiesCount: number;
  skillsCommonlyRequested: string[];
}

export interface ApplicationTrackerItem {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  salaryText?: string;
  status:
    | "SAVED"
    | "APPLIED"
    | "VIEWED"
    | "SCREENING"
    | "INTERVIEW"
    | "TECHNICAL_TEST"
    | "FINAL_INTERVIEW"
    | "OFFER"
    | "HIRED"
    | "REJECTED"
    | "WITHDRAWN";
  notes?: string;
  resumeVersion?: string;
  coverLetter?: string;
  targetSalary?: number;
  offeredSalary?: number;
  interviewDate?: string;
  followUpDate?: string;
  recruiterName?: string;
  recruiterEmail?: string;
  applicationUrl: string;
  updatedAt: string;
}

export interface SalaryBenchmarkItem {
  id: string;
  jobRole: string;
  category: string;
  seniorityLevel: string;
  globalAnnualMin: number;
  globalAnnualMax: number;
  apacAnnualMin: number;
  apacAnnualMax: number;
  phCompetitiveMin: number;
  phCompetitiveMax: number;
  globalHourlyMin: number;
  globalHourlyMax: number;
  phHourlyMin: number;
  phHourlyMax: number;
  dataPointsCount: number;
  confidenceScore: number;
}
