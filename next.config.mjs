/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include MDX files
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "stackoverflow.com",
        port: "",
        pathname: "/users/flair/**",
      },
      { protocol: "https", hostname: "wakatime.com" },
    ],
  },

  async headers() {
    const demo = new URL(process.env.KAPTCHA_ME_ORIGIN || "https://kaptcha-me.vercel.app").origin;
    const framePolicy = (sameOrigin) => [
      { key: "X-Frame-Options", value: sameOrigin ? "SAMEORIGIN" : "DENY" },
      {
        key: "Content-Security-Policy",
        value: [
          `frame-ancestors ${sameOrigin ? "'self'" : "'none'"}`,
          `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.googletagmanager.com ${demo}`,
          "base-uri 'self'",
          "object-src 'none'",
          "script-src-attr 'none'",
        ].join("; "),
      },
    ];
    return [
      {
        source: "/(.*)",
        headers: [
          ...framePolicy(false),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // The project page embeds this local copy if the hosted demo is unavailable.
      { source: "/kaptcha-demo/index.html", headers: framePolicy(true) },
    ];
  },
  poweredByHeader: false,
};

export default nextConfig;
