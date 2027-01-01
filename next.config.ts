/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90, 95, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: '/experience', destination: '/about', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      // Temporary: the CV is hidden until a new version is ready. Browsers may have cached /resume -> /resume.pdf.
      { source: '/resume', destination: '/about', permanent: false },
      { source: '/resume.pdf', destination: '/about', permanent: false },
      // Older projects that are no longer on the site.
      { source: '/projects/:slug(evently|streamify|nilai|agency-app)', destination: '/projects', permanent: false },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;