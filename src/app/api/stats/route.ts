import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { getProviderToken } from "@/providerToken";

export const GET = async (req: NextRequest) => {
  const token = await getProviderToken("google");
  const signInUrl = new URL("/api/auth/signin/google", req.url);
  signInUrl.searchParams.set("callbackUrl", req.url);
  if (!token) return NextResponse.redirect(signInUrl);

  try {
    const response = await fetch(
      "https://www.googleapis.com/youtube/v3/search?part=id,snippet&q=pkce",
      {
        headers: { Authorization: `Bearer ${token.access_token}` },
        cache: "no-store",
      },
    );
    if (response.status === 401) return NextResponse.redirect(signInUrl);
    if (response.ok) return NextResponse.json(await response.json());
  } catch {
    // Provider errors may contain request credentials.
  }
  return NextResponse.json({ error: "YouTube search unavailable" }, { status: 502 });
};

export const POST = async () => new NextResponse("POST");
