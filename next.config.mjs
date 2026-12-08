import { readFileSync } from 'node:fs';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');
const blogRedirects = JSON.parse(readFileSync(new URL('./content/blog/redirects.json', import.meta.url), 'utf8'));

/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.hashnode.com',
      },
      {
        protocol: 'https',
        hostname: 'www.olostep.com',
      },
      {
        protocol: 'https',
        hostname: 'ufsnmvbmgwvkhirfnptm.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'd1yei2z3i6k35z.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
      },
      {
        protocol: 'https',
        hostname: '1clickimpact.com',
      },
      {
        protocol: 'https',
        hostname: 'images.1clickimpact.com',
      },
      {
        protocol: 'https',
        hostname: 'commons.wikimedia.org',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/carbon-footprint-of-:slug',
        destination: '/carbon-footprint/:slug',
      },
    ];
  },
  async redirects() {
    return [
      ...blogRedirects.flatMap(redirect => [redirect, { ...redirect, source: `${redirect.source}/` }]),
      {
        source: '/use-idleforest-with-ecosia',
        destination: '/ecosia',
        statusCode: 301,
      },
      {
        source: '/use-idleforest-with-ecosia/',
        destination: '/ecosia',
        statusCode: 301,
      },
      {
        source: '/:locale(de|fr|es|pt)/use-idleforest-with-ecosia',
        destination: '/:locale/ecosia',
        statusCode: 301,
      },
      {
        source: '/:locale(de|fr|es|pt)/use-idleforest-with-ecosia/',
        destination: '/:locale/ecosia',
        statusCode: 301,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
