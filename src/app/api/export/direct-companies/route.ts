import { NextResponse } from "next/server";
import { INITIAL_COMPANIES } from "@/lib/mockData";
import { generateDirectCompaniesCsv } from "@/lib/directEmployerEngine";

export const dynamic = "force-dynamic";

export async function GET() {
  const csvContent = generateDirectCompaniesCsv(INITIAL_COMPANIES);
  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="direct_companies.csv"`,
    },
  });
}
