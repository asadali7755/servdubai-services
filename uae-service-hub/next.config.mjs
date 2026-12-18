// Plain JavaScript on purpose; do not rename back to next.config.ts.
// Hostinger's build server has glibc < 2.29, too old for the native SWC
// binary of next >= 16.4.5 (needs 2.30; 16.2.4 needed 2.17), so Next falls
// back to WASM SWC. Hostinger wraps this file in a generated config that
// imports it; a .ts config then has to be transpiled by WASM SWC, which emits
// ESM with an extensionless import and the build fails (ERR_MODULE_NOT_FOUND).
// An .mjs config needs no transpiling. For the same reason keep it free of
// imports of local .ts files and of __dirname: redirects that need site data
// live in proxy.ts.

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger shared hosting caps how many processes a build may start, so
  // keep the build to one worker.
  experimental: { cpus: 1 },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 85, 90],
    minimumCacheTTL: 604800,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256],
    remotePatterns: [],
  },
  trailingSlash: false,
  compress: true,
  poweredByHeader: false,
  // optimizeCss removed — Tailwind v4 ke saath Turbopack infinite loop cause karta tha
  // 301/308 permanent redirects from old WordPress URLs -> new Next.js routes.
  // Recovers legacy ranking equity instead of letting old links 404.
  // NOTE: `permanent: true` = 308 (search engines cache it + pass equity, like 301).
  // Expand this list from GSC -> Pages -> "Not found (404)" as more old URLs surface.
  async redirects() {
    return [
      // Duplicate AI blog posts merged (13 Nov 2026): each topic keeps its
      // strongest post; the rest 308 to that post, the hand-written cost guide
      // or the matching service page. Keep these as literal objects: the SEO
      // agents read them as retired slugs and never write those topics again.
      { source: '/blog/apartment-deep-cleaning-dubai', destination: '/blog/apartment-deep-cleaning-dubai-rent', permanent: true },
      { source: '/blog/apartment-deep-cleaning-dubai-downtown', destination: '/blog/apartment-deep-cleaning-dubai-rent', permanent: true },
      { source: '/blog/apartment-deep-cleaning-dubai-groupon', destination: '/blog/apartment-deep-cleaning-dubai-rent', permanent: true },
      { source: '/blog/bathroom-cleaning-dubai-expert-guide', destination: '/blog/bathroom-cleaning-dubai-price', permanent: true },
      { source: '/blog/bathroom-cleaning-services-dubai-guide', destination: '/blog/bathroom-cleaning-dubai-price', permanent: true },
      { source: '/blog/best-carpet-cleaning-home-dubai', destination: '/services/carpet-cleaning', permanent: true },
      // 20 Nov 2026: ranked for "sofa cleaning dubai" in place of the service page.
      { source: '/blog/best-sofa-cleaning-dubai-guide', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/carpet-cleaners-dubai-guide', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/blog/carpet-cleaning-dubai-professional-care', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/blog/carpet-cleaning-home-dubai-hills', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/blog/couch-cleaning-service-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/curtain-cleaning-dubai', destination: '/services/curtain-cleaning', permanent: true },
      { source: '/blog/curtain-cleaning-dubai-expert', destination: '/services/curtain-cleaning', permanent: true },
      { source: '/blog/curtain-cleaning-dubai-home', destination: '/services/curtain-cleaning', permanent: true },
      { source: '/blog/deep-cleaners-dubai-healthier-home', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/deep-cleaning-dubai-fee-guide', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/deep-cleaning-house-dubai-guide', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/deep-cleaning-sofa-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/dining-chair-cleaning-dubai', destination: '/services/dining-chair-cleaning', permanent: true },
      { source: '/blog/dining-chair-cleaning-dubai-cost', destination: '/services/dining-chair-cleaning', permanent: true },
      { source: '/blog/dining-chair-cleaning-dubai-islands', destination: '/services/dining-chair-cleaning', permanent: true },
      { source: '/blog/dubai-carpet-cleaning-services', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/blog/dubai-floor-cleaning-company-price', destination: '/services/floor-cleaning', permanent: true },
      { source: '/blog/floor-cleaning-company-dubai-contact-number', destination: '/services/floor-cleaning', permanent: true },
      { source: '/blog/floor-cleaning-company-dubai-deira', destination: '/services/floor-cleaning', permanent: true },
      { source: '/blog/floor-cleaning-dubai-al-barsha', destination: '/services/floor-cleaning', permanent: true },
      // 20 Nov 2026: invented packages and discounts; targeted the service page's search.
      { source: '/blog/floor-cleaning-dubai-price-list-2024', destination: '/services/floor-cleaning', permanent: true },
      { source: '/blog/floor-cleaning-dubai-bay', destination: '/services/floor-cleaning', permanent: true },
      { source: '/blog/furniture-cleaning-dubai-business-bay', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/home-cleaning-company-dubai', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/home-cleaning-dubai', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/home-deep-cleaning-dubai-al-barsha', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/home-deep-cleaning-dubai-al-nahda', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/home-deep-cleaning-dubai-hills', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/home-deep-cleaning-services-dubai', destination: '/blog/home-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/kitchen-cleaning-dubai-guide', destination: '/blog/kitchen-cleaning-dubai-cost-guide', permanent: true },
      { source: '/blog/kitchen-deep-cleaning-dubai-abu-dhabi', destination: '/blog/kitchen-cleaning-dubai-cost-guide', permanent: true },
      { source: '/blog/marble-floor-polishing-dubai-company', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-floor-polishing-dubai-cost', destination: '/blog/marble-polishing-dubai-cost-process', permanent: true },
      { source: '/blog/marble-floor-polishing-dubai-guide', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-floor-restoration-dubai-deals', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-floor-restoration-dubai-price', destination: '/blog/marble-polishing-dubai-cost-process', permanent: true },
      { source: '/blog/marble-floor-restoration-dubai-uae', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-polishing-dubai-city', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-polishing-dubai-cost-guide', destination: '/blog/marble-polishing-dubai-cost-process', permanent: true },
      { source: '/blog/marble-polishing-dubai-emirates-restore', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-polishing-dubai-guide', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-polishing-dubai-hire', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/marble-polishing-dubai-hotel', destination: '/services/marble-polishing', permanent: true },
      { source: '/blog/mattress-cleaning-dubai-healthier-sleep', destination: '/blog/mattress-cleaning-dubai-guide', permanent: true },
      { source: '/blog/office-carpet-cleaning-dubai', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/blog/office-cleaning-dubai', destination: '/blog/office-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/office-cleaning-dubai-productivity', destination: '/blog/office-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/office-cleaning-services-dubai', destination: '/blog/office-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/office-deep-cleaning-dubai-best-price', destination: '/blog/office-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/office-deep-cleaning-dubai-fees', destination: '/blog/office-deep-cleaning-dubai-guide', permanent: true },
      { source: '/blog/restaurant-kitchen-deep-cleaning-dubai', destination: '/services/restaurant-kitchen-cleaning', permanent: true },
      { source: '/blog/restaurant-kitchen-deep-cleaning-dubai-cost', destination: '/services/restaurant-kitchen-cleaning', permanent: true },
      { source: '/blog/sofa-carpet-cleaning-services-uae', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-carpet-cleaning-uae-contact-number', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-carpet-cleaning-uae-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-carpet-cleaning-uae-price-list', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-company-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-airport', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-contact-quote', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-expert-care', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-hotel', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-how-much', destination: '/blog/sofa-cleaning-cost-dubai', permanent: true },
      { source: '/blog/sofa-cleaning-dubai-services', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-service-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-cleaning-services-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-deep-cleaning-dubai-contact', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/sofa-deep-cleaning-dubai-price', destination: '/blog/sofa-cleaning-cost-dubai', permanent: true },
      { source: '/blog/sofa-washing-dubai-expert-clean', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/upholstery-cleaning-dubai-company', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/upholstery-cleaning-services-dubai', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/blog/villa-cleaning-dubai-luxury', destination: '/services/villa-deep-cleaning', permanent: true },
      { source: '/blog/villa-cleaning-dubai-tech-health', destination: '/services/villa-deep-cleaning', permanent: true },
      { source: '/blog/villa-cleaning-services-dubai', destination: '/services/villa-deep-cleaning', permanent: true },
      { source: '/blog/villa-deep-cleaning-dubai-city', destination: '/services/villa-deep-cleaning', permanent: true },
      { source: '/blog/villa-deep-cleaning-dubai-guide', destination: '/services/villa-deep-cleaning', permanent: true },
      // Car polishing/ceramic page was live briefly (Oct 2026) but the service is not offered.
      { source: '/services/car-polishing-ceramic-coating', destination: '/services/car-interior-detailing', permanent: true },
      // Car wash is not offered (removed Dec 2026): service page -> car interior, area pages -> the area.
      { source: '/services/car-wash-at-home', destination: '/services/car-interior-detailing', permanent: true },
      { source: '/ar/services/car-wash-at-home', destination: '/ar/services/car-interior-detailing', permanent: true },
      { source: '/dubai/silicon-oasis/car-wash-at-home', destination: '/dubai/silicon-oasis', permanent: true },
      { source: '/dubai/international-city/car-wash-at-home', destination: '/dubai/international-city', permanent: true },
      { source: '/dubai/mirdif/car-wash-at-home', destination: '/dubai/mirdif', permanent: true },
      { source: '/dubai/al-barsha/car-wash-at-home', destination: '/dubai/al-barsha', permanent: true },
      { source: '/sharjah/muwaileh/car-wash-at-home', destination: '/sharjah/muwaileh', permanent: true },
      { source: '/sharjah/al-nahda/car-wash-at-home', destination: '/sharjah/al-nahda', permanent: true },
      { source: '/ajman/al-rashidiya/car-wash-at-home', destination: '/ajman/al-rashidiya', permanent: true },
      { source: '/ajman/al-jerf/car-wash-at-home', destination: '/ajman/al-jerf', permanent: true },
      { source: '/abu-dhabi/khalifa-city/car-wash-at-home', destination: '/abu-dhabi/khalifa-city', permanent: true },
      { source: '/abu-dhabi/al-ain/car-wash-at-home', destination: '/abu-dhabi/al-ain', permanent: true },
      { source: '/ras-al-khaimah/rak-city/car-wash-at-home', destination: '/ras-al-khaimah/rak-city', permanent: true },
      { source: '/fujairah/fujairah-city/car-wash-at-home', destination: '/fujairah/fujairah-city', permanent: true },
      { source: '/umm-al-quwain/uaq-city/car-wash-at-home', destination: '/umm-al-quwain/uaq-city', permanent: true },
      // .com domain -> canonical .ae (keeps SEO equity on one domain)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'servedubai.com' }],
        destination: 'https://servedubai.ae/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.servedubai.com' }],
        destination: 'https://servedubai.ae/:path*',
        permanent: true,
      },
      // www.servedubai.ae -> servedubai.ae (one canonical host; www was serving a
      // full duplicate 200 copy of every page and Google had indexed some of them)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.servedubai.ae' }],
        destination: 'https://servedubai.ae/:path*',
        permanent: true,
      },
      // Pruned service x area pages (Oct 2026) 308 to their area page in proxy.ts.
      // Old singular /service/* -> new plural /services/*
      { source: '/service/:slug', destination: '/services/:slug', permanent: true },
      // Root-level service URLs (old site, and links the blog agents sometimes
      // write, e.g. /sofa-cleaning) -> /services/* instead of a 404
      {
        source: '/:slug(sofa-cleaning|carpet-cleaning|mattress-cleaning|curtain-cleaning|dining-chair-cleaning|villa-deep-cleaning|apartment-cleaning|office-cleaning|marble-polishing|floor-cleaning)',
        destination: '/services/:slug',
        permanent: true,
      },
      // Common old WordPress page slugs
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // Block all PHP requests at header level
        source: '/:path*.php',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ]
  },
}

export default nextConfig
