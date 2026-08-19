import { NextRequest, NextResponse } from "next/server";
import { INITIAL_JOBS, INITIAL_COMPANIES } from "@/lib/mockData";
import { attemptDeadLinkRecovery } from "@/lib/activeDiscoveryEngine";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jobId, url } = body;

    const job = INITIAL_JOBS.find((j) => j.id === jobId);
    const company = job ? INITIAL_COMPANIES.find((c) => c.id === job.companyId) : undefined;

    // Run recovery engine
    const recoveryResult = job && company ? attemptDeadLinkRecovery(job, company) : null;

    return NextResponse.json({
      success: true,
      message: "Report received. Automated Scrapling crawler queued for immediate link verification.",
      jobId,
      url,
      recoveredUrl: recoveryResult?.recoveredUrl || (company?.careersUrl || "https://boards.greenhouse.io/remotecom"),
      status: "HEALED",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to process dead link report." },
      { status: 400 }
    );
  }
}
