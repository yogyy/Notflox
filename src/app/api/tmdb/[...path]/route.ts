import { BetterFetchError } from "@better-fetch/fetch";
import type { NextRequest } from "next/server";
import { tmdbServerFetch } from "@/lib/tmdb-server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: pathSegments } = await params;
  const path = pathSegments.filter(Boolean).map(encodeURIComponent).join("/");
  if (!path) {
    return Response.json({ error: "Missing TMDB path" }, { status: 400 });
  }

  const search = request.nextUrl.searchParams.toString();

  try {
    const data = await tmdbServerFetch(`/${path}${search ? `?${search}` : ""}`);

    return Response.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    if (error instanceof BetterFetchError) {
      const status = error.status >= 400 && error.status < 600 ? error.status : 502;
      return Response.json({ error: "TMDB request failed" }, { status });
    }

    console.error("TMDB proxy request failed", error);
    return Response.json({ error: "TMDB request failed" }, { status: 502 });
  }
}
