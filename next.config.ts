import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 90 per le schermate di Alpwise book (components/book/Shots.tsx): testi piccoli, nitidi anche sui retina.
  images: { qualities: [75, 90] },
  // La pagina Case study non c'è più.
  redirects: async () => [{ source: '/case-study', destination: '/', permanent: true }],
};

export default nextConfig;
