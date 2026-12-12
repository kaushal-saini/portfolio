import { NextResponse } from "next/server";
import { fetchGitHubProfileData } from "@/lib/github";

export async function GET() {
  const data = await fetchGitHubProfileData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
