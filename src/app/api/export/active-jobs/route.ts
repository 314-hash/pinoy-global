import { NextResponse } from "next/server";
import { INITIAL_JOBS } from "@/lib/mockData";
import { generateActiveJobsCsv } from "@/lib/activeDiscoveryEngine";

export const dynamic = "force-dynamic";

export async function GET() {
  const csv = generateActiveJobsCsv(INITIAL_JOBS);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="active_jobs.csv"`,
    },
  });
}
