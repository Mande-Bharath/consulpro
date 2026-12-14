import { NextRequest, NextResponse } from "next/server";

const task2BaseUrl = process.env.TASK2_BASE_URL ?? "http://localhost:3000";

export async function GET() {
  try {
    const response = await fetch(`${task2BaseUrl}/api/emails`, { cache: "no-store" });
    const payload = await response.json().catch(() => ({ error: "Invalid response from Inbox Agent" }));
    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Inbox Agent unavailable", detail: error instanceof Error ? error.message : "Unknown error" },
      { status: 503 },
    );
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const action = request.nextUrl.searchParams.get("action") ?? "process";

  const upstreamPath = action === "outcome" ? "/api/outcome" : "/api/process";
  try {
    const response = await fetch(`${task2BaseUrl}${upstreamPath}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const payload = await response.json().catch(() => ({ error: "Invalid response from Inbox Agent" }));
    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Inbox Agent unavailable", detail: error instanceof Error ? error.message : "Unknown error" },
      { status: 503 },
    );
  }
}
