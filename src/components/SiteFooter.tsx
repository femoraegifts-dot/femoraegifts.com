import Link from 'next/link';
import { getSiteConfig } from '@/config/site';
import { claim } from '@/config/copy';

export function SiteFooter() {
  const { contact, usesPlaceholderValues } = getSiteConfig();

  return (
    <footer className="border-t border-white/10 bg-[var(--exp-bg)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center" aria-label="Femorae home">
            <img src="/brand/logo-mono-white.png" alt="Femorae" className="h-9 w-auto" />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
            Premium ID cards, lanyards and school essentials, printed to order.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Order</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li><Link className="hover:text-[var(--exp-accent)]" href="/id-cards">Configure ID cards</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/shop">Shop all products</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/enquiry">Request a quote</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li><Link className="hover:text-[var(--exp-accent)]" href="/about">About us</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/how-it-works">How it works</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/templates">Templates</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li>{contact.email}</li>
            <li>{contact.phone}</li>
            <li>{contact.hours}</li>
            <li>{claim('deliveryCharge')}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Policies</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li><Link className="hover:text-[var(--exp-accent)]" href="/terms">Terms of service</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/privacy">Privacy policy</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/refund">Refund policy</Link></li>
            <li><Link className="hover:text-[var(--exp-accent)]" href="/shipping">Shipping policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/35">
        © {new Date().getFullYear()} Femorae.
        {usesPlaceholderValues
          ? ' Contact details are placeholders pending owner sign-off.'
          : ' All rights reserved.'}
      </div>
    </footer>
  );
}
