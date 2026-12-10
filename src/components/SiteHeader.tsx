import Link from 'next/link';
import { Menu } from 'lucide-react';

const links = [
  { href: '/id-cards', label: 'ID Cards' },
  { href: '/shop', label: 'Shop' },
  { href: '/templates', label: 'Templates' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/enquiry', label: 'Get a Quote' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--exp-bg)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:py-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Femorae home">
          <img
            src="/brand/logo-mono-white.png"
            alt="Femorae"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-[var(--exp-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/enquiry"
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:text-white sm:inline-flex"
          >
            Get a quote
          </Link>
          <Link
            href="/id-cards"
            className="hidden rounded-lg bg-[var(--exp-accent)] px-4 py-2 text-sm font-semibold text-brand-green transition-colors hover:brightness-110 sm:inline-flex"
          >
            Configure cards
          </Link>

          {/* No-JS menu: <details> opens on tap and on Enter/Space. */}
          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/15 text-white/80 hover:border-[var(--exp-accent)]/60 hover:text-[var(--exp-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--exp-accent)] [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </summary>
            <nav
              aria-label="Main mobile"
              className="absolute right-0 top-12 z-50 w-56 rounded-2xl border border-white/10 bg-[var(--exp-bg-soft)] p-2 shadow-2xl"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-[var(--exp-accent)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/id-cards"
                className="mt-1 block rounded-lg bg-[var(--exp-accent)] px-3 py-2 text-sm font-semibold text-brand-green hover:brightness-110"
              >
                Configure cards
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
