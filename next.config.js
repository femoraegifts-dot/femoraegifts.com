const fs = require('fs');
const path = require('path');

/**
 * Fail-closed production guard.
 *
 * A production build must not ship mock catalog data or placeholder contact
 * details. `ALLOW_DEMO_BUILD=true` is the explicit, documented escape hatch for
 * internal preview builds only; a plain `next build` always runs this check.
 */
function assertProductionReady() {
  if (process.env.NODE_ENV !== 'production') return;
  if (process.env.ALLOW_DEMO_BUILD === 'true') return;

  const read = (relativePath) => fs.readFileSync(path.join(__dirname, relativePath), 'utf8');
  const problems = [];

  if (process.env.NEXT_PUBLIC_USE_MOCK_DATA !== 'false') {
    problems.push('mock mode is on (set NEXT_PUBLIC_USE_MOCK_DATA=false)');
  }
  if (/isDemo:\s*true/.test(read('src/lib/catalog.ts'))) {
    problems.push('src/lib/catalog.ts still contains isDemo items');
  }
  if (/PLACEHOLDER_CONTACTS_UNSET\s*=\s*true/.test(read('src/config/site.ts'))) {
    problems.push('src/config/site.ts still has placeholder contact details');
  }
  if (/status:\s*'UNCONFIRMED_CLAIM'/.test(read('src/config/copy.ts'))) {
    problems.push(
      "src/config/copy.ts still has unconfirmed business claims (status: 'UNCONFIRMED_CLAIM')"
    );
  }

  if (problems.length > 0) {
    throw new Error(
      `\n\nProduction build blocked:\n  - ${problems.join(
        '\n  - '
      )}\n\nReplace the demo data and placeholders, or use ALLOW_DEMO_BUILD=true for an internal preview build.\n`
    );
  }
}

assertProductionReady();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '3001', pathname: '/**' },
    ],
  },
  async rewrites() {
    return [
      { source: '/api/:path*', destination: 'http://localhost:3001/api/:path*' },
    ];
  },
};

module.exports = nextConfig;
