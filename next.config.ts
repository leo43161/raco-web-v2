import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  /* cambiar el basepath cuando este en produccion */
  /* basePath: process.env.NODE_ENV === 'production' ? '/v2' : '', */ // Importante para el subdirectorio
  images: { unoptimized: true },
  trailingSlash: true,
  // ponytail: react-compiler babel loader panics Turbopack on HMR (Next 16.1). Re-enable in dev when upstream fixes it.
  reactCompiler: process.env.NODE_ENV === 'production',
};

export default nextConfig;
