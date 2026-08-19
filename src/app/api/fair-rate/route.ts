import { NextResponse } from "next/server";
import { calculateFairRate } from "@/lib/fairRateEngine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = calculateFairRate(body);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
