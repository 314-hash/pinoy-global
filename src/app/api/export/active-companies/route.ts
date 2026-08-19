import { NextResponse } from "next/server";
import { INITIAL_COMPANIES, INITIAL_JOBS } from "@/lib/mockData";
import { generateActiveCompaniesCsv, calculateActiveHiringScore, ActiveCompanyIntel } from "@/lib/activeDiscoveryEngine";

export const dynamic = "force-dynamic";

export async function GET() {
  const activeCompanies: ActiveCompanyIntel[] = INITIAL_COMPANIES.map((c) => {
    const jobs = INITIAL_JOBS.filter((j) => j.companyId === c.id);
    const scoreObj = calculateActiveHiringScore({
      openJobs: c.openVacanciesCount || jobs.length || 3,
      newJobs7d: Math.max(1, Math.round((c.openVacanciesCount || jobs.length) * 0.4)),
      careerPageAccessible: true,
      atsAccessible: true,
      lastVerifiedMinutes: 18,
    });

    return {
      companyId: c.id,
      companyName: c.name,
      domain: c.websiteUrl.replace(/https?:\/\//, "").split("/")[0],
      websiteUrl: c.websiteUrl,
      careersUrl: c.careersUrl || c.websiteUrl,
      atsPlatform: c.atsProvider || "Direct ATS",
      atsIdentifier: c.slug,
      country: c.country,
      industry: c.industry,
      companySize: c.size,
      openJobsCount: c.openVacanciesCount || jobs.length,
      remoteJobsCount: c.remoteOpportunitiesCount || jobs.length,
      newJobs24h: Math.max(1, Math.round(jobs.length * 0.25)),
      newJobs7d: Math.max(2, Math.round(jobs.length * 0.7)),
      activeHiringScore: scoreObj.score,
      hiringVelocity: scoreObj.velocity,
      hiringStatus: scoreObj.status,
      directApplicationAvailable: true,
      verificationStatus: "VERIFIED_OFFICIAL_ATS",
      lastVerifiedAt: new Date().toISOString(),
      lastVerifiedMinutesAgo: 18,
      topHiringDepartments: ["Operations", "AI", "Engineering", "Social Media"],
    };
  });

  const csv = generateActiveCompaniesCsv(activeCompanies);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="active_companies.csv"`,
    },
  });
}
