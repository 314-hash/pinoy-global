import { NextResponse } from "next/server";
import { processAICareerAssistantQuery } from "@/lib/aiService";

export async function POST(request: Request) {
  try {
    const { query } = await request.json();
    if (!query) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }
    const response = processAICareerAssistantQuery(query);
    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
