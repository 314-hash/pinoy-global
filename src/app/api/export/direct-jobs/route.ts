import { NextResponse } from "next/server";
import { INITIAL_JOBS } from "@/lib/mockData";
import { generateDirectJobsCsv } from "@/lib/directEmployerEngine";

export const dynamic = "force-dynamic";

export async function GET() {
  const csvContent = generateDirectJobsCsv(INITIAL_JOBS);
  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="direct_jobs.csv"`,
    },
  });
}
