/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://arun111123kumar-zimbra-detector-api.hf.space/api/:path*',
      },
    ];
  },
};

export default nextConfig;
