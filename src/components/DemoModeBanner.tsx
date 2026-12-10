import { isMockMode } from '@/lib/api';

/**
 * Visible warning while the site runs on mock data.
 *
 * A production build is already blocked by the guard in next.config.js; this
 * banner covers development and any explicitly allowed preview build, so no one
 * mistakes placeholder prices or contacts for live ones.
 */
export function DemoModeBanner() {
  if (!isMockMode) return null;

  return (
    <div
      role="alert"
      className="border-b border-primary-300 bg-primary-100 px-4 py-2 text-center text-sm font-medium text-brand-green"
    >
      Demo mode — products, prices and contact details on this site are
      placeholders, not live data.
    </div>
  );
}
