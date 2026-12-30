/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  images: { formats: ['image/avif', 'image/webp'] },
  /* Addresses from the first version of the site keep working */
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(about|treatments|results|contact|privacy|terms).html', destination: '/:page', permanent: true },
    ];
  },
};
