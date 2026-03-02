import { NextResponse } from "next/server";

const SUPABASE_URL = process.env.NEWS_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEWS_SUPABASE_ANON_KEY;

export const revalidate = 3600; // 1 hour cache

async function fetchArticleCount(filter?: string): Promise<number> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return 0;
  }

  const params = new URLSearchParams({ select: "id", limit: "1" });
  if (filter) {
    params.append("collected_at", filter);
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/articles?${params}`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Prefer: "count=exact",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return 0;
  }

  const contentRange = res.headers.get("content-range");
  if (!contentRange) return 0;

  // Format: "0-0/227" or "*/0"
  const match = contentRange.match(/\/(\d+)$/);
  return match ? parseInt(match[1], 10) : 0;
}

export async function GET() {
  try {
    const today = new Date().toISOString().split("T")[0];

    const [totalArticles, todayArticles] = await Promise.all([
      fetchArticleCount(),
      fetchArticleCount(`gte.${today}T00:00:00Z`),
    ]);

    return NextResponse.json({
      totalArticles,
      todayArticles,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch metrics" },
      { status: 500 }
    );
  }
}
