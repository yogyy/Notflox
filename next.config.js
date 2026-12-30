/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    agentUpgrade: "latest",
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "image.tmdb.org" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "gogocdn.net" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    deviceSizes: [1080, 1920],
  },
  // allowedDevOrigins: ["192.168.1.5"],
  async rewrites() {
    return [
      {
        source: "/script.analytics.js",
        destination: "https://cloud.umami.is/script.js",
      },
    ];
  },
};

export default nextConfig;
