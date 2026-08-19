import { NextResponse } from "next/server";
import { INITIAL_JOBS } from "@/lib/mockData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase();
  const filipinoFriendly = searchParams.get("filipinoFriendly") === "true";
  const minFairness = parseInt(searchParams.get("minFairness") || "0");

  let jobs = INITIAL_JOBS;

  if (q) {
    jobs = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.companyName.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (filipinoFriendly) {
    jobs = jobs.filter((j) => j.filipinoStatus === "VERIFIED");
  }

  if (minFairness > 0) {
    jobs = jobs.filter((j) => j.fairnessScore >= minFairness);
  }

  return NextResponse.json({
    total: jobs.length,
    jobs,
  });
}
