import NextAuth from "next-auth";

export interface CalendlyProfileResource {
  avatar_url?: string;
  name?: string;
  scheduling_url?: string;
  uri?: string;
}

declare module "next-auth/jwt" {
  interface JWT {
    provider?: string;
    access_token?: string;
    calendlyAccount?: CalendlyProfileResource;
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
    // Keep provider data in the encrypted JWT. Auth.js exposes only the default session.
    jwt({ token, account, profile }) {
      if (account) {
        token.provider = account.provider;
        token.access_token = account.access_token;
        if (account.provider === "calendly") {
          const resource = profile?.resource as CalendlyProfileResource | undefined;
          if (resource) {
            const { uri, name, avatar_url, scheduling_url } = resource;
            token.calendlyAccount = { uri, name, avatar_url, scheduling_url };
          }
        }
      }
      return token;
    },
  },
});

export const { handlers, signIn, signOut, auth } = AuthConfig;

export default AuthConfig;
