import { NextResponse } from "next/server";
import { getActivePackages } from "@/lib/packages";

export async function GET() {
  const { packages, source } = await getActivePackages();
  return NextResponse.json(
    { packages, source },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    }
  );
}
