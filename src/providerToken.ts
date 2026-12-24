import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

// Read only the Auth.js session cookie, never a caller-supplied bearer header.
export const getProviderToken = cache(async (provider: "google" | "calendly") => {
  const requestHeaders = await headers();
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!secret) return null;
  const authUrl = process.env.AUTH_URL || process.env.NEXTAUTH_URL;
  const secureCookie = authUrl
    ? new URL(authUrl).protocol === "https:"
    : requestHeaders.get("x-forwarded-proto") === "https";
  const token = await getToken({
    req: { headers: { cookie: requestHeaders.get("cookie") ?? "" } },
    secret,
    secureCookie,
  });
  if (token?.provider !== provider || typeof token.access_token !== "string" || !token.access_token)
    return null;
  return { access_token: token.access_token, calendlyAccount: token.calendlyAccount };
});
