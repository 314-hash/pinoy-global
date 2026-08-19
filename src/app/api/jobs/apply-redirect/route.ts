import { NextRequest, NextResponse } from "next/server";
import { INITIAL_JOBS, INITIAL_COMPANIES } from "@/lib/mockData";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const jobId = searchParams.get("jobId");
  const fallback = searchParams.get("fallback");

  if (!jobId) {
    return NextResponse.redirect(new URL("/jobs", request.url));
  }

  const job = INITIAL_JOBS.find((j) => j.id === jobId);
  if (!job) {
    return NextResponse.redirect(new URL(fallback || "/jobs", request.url));
  }

  const company = INITIAL_COMPANIES.find((c) => c.id === job.companyId);
  const targetUrl = job.applicationUrl;

  try {
    if (targetUrl && (targetUrl.startsWith("http://") || targetUrl.startsWith("https://"))) {
      return NextResponse.redirect(targetUrl);
    }
    const safeFallback = company?.careersUrl || company?.websiteUrl || "/jobs";
    return NextResponse.redirect(new URL(safeFallback, request.url));
  } catch {
    const safeFallback = company?.careersUrl || company?.websiteUrl || "/jobs";
    return NextResponse.redirect(new URL(safeFallback, request.url));
  }
}
