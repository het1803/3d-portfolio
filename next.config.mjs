/** @type {import('next').NextConfig} */
const nextConfig = {
  // Instruct production servers and CDNs to store 3D models aggressively
  async headers() {
    return [
      {
        source: "/models/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
