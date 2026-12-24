import Google from "next-auth/providers/google";
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";
import refreshAccessToken from "@/actions/refreshAccessToken";

import type { Account } from "next-auth";
import type { ProviderType } from "next-auth/providers";

interface CalendlyProfileResource {
  avatar_url?: string;
  created_at?: string | Date;
  current_organization?: string;
  email?: string;
  name?: string;
  resource_type?: string | "User";
  scheduling_url?: string;
  slug?: string;
  timezone?: string;
  updated_at?: string | Date;
  uri?: string;
}

declare module "next-auth" {
  /**
   * The shape of the user object returned in the OAuth providers' `profile` callback,
   * or the second parameter of the `session` callback, when using a database.
   */
  interface User {
    sub: string;
    email?: string | null;
  }
  /**
   * The shape of the account object returned in the OAuth providers' `account` callback,
   * Usually contains information about the provider being used, like OAuth tokens (`access_token`, etc).
   */
  interface Account {
    access_token?: string;
    token_type?: string; // | "bearer";
    expires_in: number;
    refresh_token?: string;
    scope?: string; // "default";
    created_at: number;
    owner?: string; // 'https://api.calendly.com/users/{userID}',
    organization?: string; // 'https://api.calendly.com/organizations/{orgID}',
    expires_at?: number | undefined; // 1713573885,
    provider: string | "calendly";
    type: ProviderType; // | "oauth";
    providerAccountId: string;
  }

  /**
   * Returned by `useSession`, `auth`, contains information about the active session.
   */
  interface Session extends JWT, Profile {
    accessToken?: string;
  }

  interface Profile {
    calendlyAccount?: CalendlyProfileResource;
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `auth`, when using JWT sessions */
  interface JWT extends Account {
    /** OpenID ID Token */
    idToken?: string;
    sub?: string | null;
  }
}

export const AuthConfig = NextAuth({
  providers: [
    {
      id: "calendly", // signIn("my-provider") and will be part of the callback URL
      name: "Calendly", // optional, used on the default login page as the button text.
      type: "oauth", // or "oauth" for OAuth 2 providers
      issuer: "https://auth.calendly.com/oauth", // to infer the .well-known/openid-configuration URL
      // clientId: process.env.CALENDLY_CLIENT_ID, // from the provider's dashboard
      // clientSecret: process.env.CALENDLY_CLIENT_SECRET, // from the provider's dashboard
      authorization: {
        url: "https://auth.calendly.com/oauth/authorize",
        params: { scope: "" },
      },
      token: "https://auth.calendly.com/oauth/token",
      userinfo: "https://api.calendly.com/users/me",
    },
    {
      id: "google",
      name: "Google",
      type: "oauth",
      issuer: "https://accounts.google.com",
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      authorization: {
        url: "https://accounts.google.com/o/oauth2/auth",
        params: {
          scope: [
            "openid",
            "email",
            "profile",
            "https://www.googleapis.com/auth/youtube",
            "https://www.googleapis.com/auth/youtube.readonly",
          ].join(" "),
          access_type: "offline",
          prompt: "consent",
        },
      },
      token: "https://oauth2.googleapis.com/token",
      userinfo: "https://www.googleapis.com/oauth2/v3/userinfo",
    },
  ],
  callbacks: {
    // async signIn({ account, profile }) {
    async signIn() {
      return true;
    },
    async jwt({ token, user, account, profile }) {
      let jot = token;
      if (user) {
        jot.user = { ...jot, ...user };
      }

      if (account) {
        jot = { ...jot, ...account };
        token.access_token = account.access_token;
        token.refresh_token = account.refresh_token;
        token.expires_at = account.expires_at;
      }

      if (profile) {
        const renamedResourcePropProfile = {
          calendlyAccount: profile.resource,
        };
        jot = { ...jot, ...renamedResourcePropProfile };
      }

      return jot;
    },
    async session({ session, token }) {
      session.access_token = token.access_token as string;

      return { ...session, ...token };
    },
  },
});

export const { handlers, signIn, signOut, auth } = AuthConfig;

export default AuthConfig;
