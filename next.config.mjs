/** @type {import('next').NextConfig} */

const nextConfig = {
    // Optional separate build folder (e.g. NEXT_DIST_DIR=.next-prod) so a production
    // build can run while `npm run dev` is using .next. Defaults to .next.
    distDir: process.env.NEXT_DIST_DIR || '.next',
    // Let browsers reuse static files from /public instead of re-downloading them on
    // every visit (Next serves them with max-age=0 by default).
    async headers() {
        const week = 'public, max-age=604800, stale-while-revalidate=86400';
        return [
            { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: week }] },
            { source: '/tedx/:path*', headers: [{ key: 'Cache-Control', value: week }] },
            { source: '/brochures/:path*', headers: [{ key: 'Cache-Control', value: week }] },
        ];
    },
    images:{
        // Image optimization settings
        // WebP only: AVIF is slightly smaller but several times slower to encode,
        // which made the first view of every image noticeably slow.
        formats: ['image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        // Keep optimised images cached for 30 days (was 60 seconds, so images were
        // re-encoded every minute). Images in /public change rarely.
        minimumCacheTTL: 2592000,
        dangerouslyAllowSVG: true,
        contentDispositionType: 'attachment',
        contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
        remotePatterns: [
            {
              protocol: 'https',
              hostname: 'cdn.prod.website-files.com',
              
            },
            {
              protocol: 'https',
              hostname: 'utfs.io',
  
            },

            {
              protocol: 'https',
              hostname: 'assets.aceternity.com',
  
            },

            {
              protocol: 'https',
              hostname: 'media.licdn.com',
  
            },
           
            {
              protocol: 'https',
              hostname: 'www.upgrad.com',
  
            },
            {
              protocol: 'https',
              hostname: 'hkga9exljh.ufs.sh',
  
            },
            {
              protocol: 'https',
              hostname: 'res.cloudinary.com',
            },
          ],
    }
};

export default nextConfig;
