import { NextResponse } from "next/server";
import { analyzeCandidateResume } from "@/lib/aiService";

export async function POST(request: Request) {
  try {
    const { resumeText } = await request.json();
    if (!resumeText) {
      return NextResponse.json({ error: "resumeText is required" }, { status: 400 });
    }
    const result = analyzeCandidateResume(resumeText);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
