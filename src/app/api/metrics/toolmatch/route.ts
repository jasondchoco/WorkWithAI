import { NextResponse } from "next/server";

// TODO: Vercel Analytics API 연동 (Phase 2)
// ToolMatch는 현재 Vercel Analytics를 사용 중이나,
// Analytics API 연동 전까지 placeholder 데이터를 반환합니다.

export const revalidate = 3600;

export async function GET() {
  return NextResponse.json({
    visitors: "\u2014",
    recommendations: "\u2014",
    updatedAt: new Date().toISOString(),
  });
}
