/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true';
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const basePath =
  rawBasePath && rawBasePath !== '/' ? rawBasePath.replace(/\/$/, '') : '';

const nextConfig = {
  reactStrictMode: true,
  ...(isGithubPages
    ? {
        output: 'export',
        trailingSlash: true,
        ...(basePath ? { basePath, assetPrefix: basePath } : {}),
      }
    : {}),
  images: {
    // All imagery is first-party: generated SVG placeholders or brand-approved
    // photos placed in /public. SVG is allowed because we control every file.
    // Optimization is disabled so the build needs no native image toolchain.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
