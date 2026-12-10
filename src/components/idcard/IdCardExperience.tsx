'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, ChevronRight, Loader2, MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { IdCardVisual } from '@/components/idcard/IdCardVisual';
import { CardCarousel } from '@/components/idcard/CardCarousel';
import {
  getDemoQuote,
  getLanyard,
  getModel,
  getNotch,
  idCardModels as models,
  lanyards,
  notches,
  slabs,
  type IdCardModel,
} from '@/config/idcard-experience';
import { DELIVERY_CHARGE_NOTICE } from '@/config/copy';
import { getWhatsAppHref } from '@/config/site';
import { formatPrice, formatPriceShort, isMockMode, shopApi, pricingApi, type LanyardAddon, type NotchAddon } from '@/lib/api';

const isRealBackend = !isMockMode;

const VARIANT_ID_MAP: Record<string, string | number> = {
  'resin': 1,
  'metal': 3,
  'pvc': 5,
  'milky': 6,
  'silicon': 5,
  'plate': 5,
  'parthu': 5,
  'white-double': 6,
  'black-double': 6,
  'hut-single': 6,
  'hut-double': 6,
  'box': 6,
  'hut-4-corner': 6,
  'china-b1': 6,
};
const DEFAULT_LANYARD_ID = 2;
const DEFAULT_NOTCH_ID = 1;

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

// Scroll reveal section wrapper component
function ScrollRevealSection({
  children,
  id,
  stepIndex,
}: {
  children: React.ReactNode;
  id: string;
  stepIndex: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const reduce = useReducedMotion();

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.35, 1], [0, 0.5, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.15, 0.35, 1], [40, 20, 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.15, 0.35, 1], [0.96, 0.98, 1, 1]);

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }}
      animate={reduce ? { opacity: 1, y: 0, scale: 1 } : undefined}
      style={{
        backgroundColor: 'var(--exp-bg-soft)',
        ...(reduce ? {} : { opacity, y, scale }),
      }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-white/10 px-4 py-20"
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
    >
      {children}
    </motion.section>
  );
}

const DEFAULT_VARS = {
  '--exp-bg': '#0b1008',
  '--exp-bg-soft': '#151c10',
  '--exp-accent': '#C6F172',
  '--exp-accent-rgb': '198,241,114',
  '--exp-on-accent': '#0b1008',
  '--exp-glow': 'rgba(198,241,114,0.35)',
} as Record<string, string>;

const STEPS = [
  { id: 'exp-cards', label: 'Card' },
  { id: 'exp-lanyard', label: 'Lanyard' },
  { id: 'exp-notch', label: 'Notch' },
  { id: 'exp-quantity', label: 'Quantity' },
  { id: 'exp-pay', label: 'Enquiry' },
];

type Tier = 'All' | IdCardModel['tier'];

// Scroll progress indicator component
function ScrollProgressIndicator({ unlocked, currentStep: controlledCurrentStep }: { unlocked: number; currentStep?: number }) {
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Track which step is currently in view
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            const index = STEPS.findIndex(s => s.id === entry.target.id);
            if (index !== -1) {
              setCurrentStep(index);
            }
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.3, 0.5, 0.8, 1] }
    );

    STEPS.forEach(step => {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-50 h-1 w-full pointer-events-none"
      style={{ backgroundColor: 'var(--exp-bg)' }}
      aria-hidden="true"
    >
      <motion.div
        style={{
          width: progress,
          height: '100%',
          background: 'linear-gradient(90deg, var(--exp-accent), var(--exp-glow))',
          boxShadow: '0 0 12px var(--exp-glow)',
        }}
        className="origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
      {/* Step markers */}
      <div className="absolute top-full left-0 right-0 h-2 flex items-center justify-between px-4 pointer-events-none">
        {STEPS.map((step, index) => {
          const stepProgress = (index + 1) / STEPS.length * 100;
          const isUnlocked = index <= unlocked;
          const isActive = index === (controlledCurrentStep !== undefined ? controlledCurrentStep : currentStep);
          return (
            <div
              key={step.id}
              className="relative flex flex-col items-center"
              style={{ left: `${stepProgress}%`, transform: 'translateX(-50%)' }}
            >
              <div
                className={`h-2 w-2 rounded-full transition-all ${
                  isActive
                    ? 'bg-[var(--exp-accent)] ring-2 ring-[var(--exp-accent)] ring-offset-2 ring-offset-[var(--exp-bg)]'
                    : isUnlocked
                    ? 'bg-white/60'
                    : 'bg-white/20'
                }`}
              />
              <span className="mt-1 text-[9px] font-medium uppercase tracking-wide text-white/40 hidden sm:block">
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function IdCardExperience() {
  const [cardId, setCardId] = useState<string | null>(null);
  const [lanyardId, setLanyardId] = useState(isRealBackend ? String(DEFAULT_LANYARD_ID) : lanyards[1].id);
  const [notchId, setNotchId] = useState(isRealBackend ? String(DEFAULT_NOTCH_ID) : notches[0].id);
  const [quantity, setQuantity] = useState(100);
  const [tier, setTier] = useState<Tier>('All');
  const [unlocked, setUnlocked] = useState(0);
  const [customer, setCustomer] = useState({
    customerName: '',
    contactPerson: '',
    phone: '',
    email: '',
    confirmEmail: '',
    city: '',
    pincode: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [departing, setDeparting] = useState<'lanyard' | 'notch' | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [remoteLanyards, setRemoteLanyards] = useState<LanyardAddon[]>([]);
  const [remoteNotches, setRemoteNotches] = useState<NotchAddon[]>([]);
  const [remoteQuote, setRemoteQuote] = useState<any>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);

  const model = cardId ? getModel(cardId) : null;
  const lanyard = ((remoteLanyards.length ? (remoteLanyards.find((l) => l.id === lanyardId) ?? remoteLanyards.find((l) => l.isDefault) ?? remoteLanyards[0]) : null) as any) || getLanyard(lanyardId);
  const notch = ((remoteNotches.length ? (remoteNotches.find((n) => n.id === notchId) ?? remoteNotches.find((n) => n.isDefault) ?? remoteNotches[0]) : null) as any) || getNotch(notchId);

  useEffect(() => {
    if (!isRealBackend || !model) return;
    let cancelled = false;
    setQuoteLoading(true);
    (async () => {
      try {
        const variantId = VARIANT_ID_MAP[model.id] ?? 1;
        const res = await pricingApi.getPriceQuote({
          variantId,
          quantity,
          lanyardId: lanyardId && !Number.isNaN(Number(lanyardId)) ? Number(lanyardId) : undefined,
          notchId: notchId && !Number.isNaN(Number(notchId)) ? Number(notchId) : undefined,
        } as any);
        const data = (res as any)?.data?.data ?? (res as any)?.data;
        if (!cancelled) setRemoteQuote(data ?? null);
      } catch (e) {
        console.warn('Quote fetch failed, falling back to demo quote.', e);
        if (!cancelled) setRemoteQuote(null);
      } finally {
        if (!cancelled) setQuoteLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [model?.id, quantity, lanyardId, notchId]);

  const quote = useMemo(() => {
    if (isRealBackend && remoteQuote && !remoteQuote.isEnquiry) {
      const total = Number(remoteQuote.grandTotal ?? remoteQuote.totalAmount ?? 0);
      const advance = Number(remoteQuote.advanceAmount ?? 0);
      return {
        unitPrice: Number(remoteQuote.unitPrice ?? 0),
        basePrice: Number(remoteQuote.unitPrice ?? 0),
        lanyardAdjustment: Number(remoteQuote.lanyard?.adjustment ?? remoteQuote.lanyardAdjustment ?? 0),
        notchAdjustment: Number(remoteQuote.notch?.adjustment ?? remoteQuote.notchAdjustment ?? 0),
        totalAmount: total,
        advanceAmount: advance,
        balanceAmount: Math.max(0, total - advance),
        isEnquiryRequired: false,
      };
    }
    if (isRealBackend && remoteQuote?.isEnquiry) {
      return { isEnquiryRequired: true, unitPrice: 0, basePrice: 0, lanyardAdjustment: 0, notchAdjustment: 0, totalAmount: 0, advanceAmount: 0, balanceAmount: 0 };
    }
    return model ? getDemoQuote(model, quantity, lanyard, notch) : null;
  }, [model, quantity, lanyard, notch, remoteQuote]);


  // Page-wide theme follows the selected card.
  useEffect(() => {
    const root = document.documentElement;
    if (model) {
      root.style.setProperty('--exp-bg', model.palette.bg);
      root.style.setProperty('--exp-bg-soft', model.palette.bgSoft);
      root.style.setProperty('--exp-accent', model.palette.accent);
      root.style.setProperty('--exp-accent-rgb', model.palette.accentRgb);
      root.style.setProperty('--exp-on-accent', model.palette.textOnAccent);
      root.style.setProperty('--exp-glow', model.palette.glow);
    } else {
      Object.entries(DEFAULT_VARS).forEach(([key, value]) => root.style.setProperty(key, value));
    }
    return () => {
      Object.entries(DEFAULT_VARS).forEach(([key, value]) => root.style.setProperty(key, value));
    };
  }, [model]);

  // Load Razorpay script dynamically
  useEffect(() => {
    if (!isMockMode && !document.getElementById('razorpay-script')) {
      const script = document.createElement('script');
      script.id = 'razorpay-script';
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!isRealBackend) return;
    (async () => {
      try {
        const [lRes, nRes] = await Promise.all([pricingApi.getLanyards(), pricingApi.getNotches()]);
        const lData = (lRes as any)?.data?.data ?? (lRes as any)?.data ?? [];
        const nData = (nRes as any)?.data?.data ?? (nRes as any)?.data ?? [];
        if (Array.isArray(lData) && lData.length) {
          setRemoteLanyards(lData.map((l: any) => ({
            id: String(l.id),
            name: String(l.name ?? l.widthMm ?? l.id),
            sizeMm: Number(l.widthMm ?? l.sizeMm ?? 16),
            priceAdjust: Number(l.priceAdjust ?? 0),
            isDefault: Boolean(l.isDefault),
            isActive: true,
            sortOrder: Number(l.sortOrder ?? 0),
          })));
          const def = lData.find((l: any) => l.isDefault) || lData[0];
          if (def) setLanyardId(String(def.id));
        }
        if (Array.isArray(nData) && nData.length) {
          setRemoteNotches(nData.map((n: any) => ({
            id: String(n.id),
            name: String(n.name ?? n.id),
            priceAdjust: Number(n.priceAdjust ?? 0),
            isDefault: Boolean(n.isDefault),
            isActive: true,
            sortOrder: Number(n.sortOrder ?? 0),
          })));
          const defn = nData.find((n: any) => n.isDefault) || nData[0];
          if (defn) setNotchId(String(defn.id));
        }
      } catch (e) {
        console.warn('Could not load add-ons from backend, using local demo options.', e);
      }
    })();
  }, []);

  const goTo = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerOffset = 64; // Account for sticky header
    window.setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: reduce ? 'auto' : 'smooth',
        });

        // Focus the section for accessibility
        element.setAttribute('tabindex', '-1');
        element.focus({ preventScroll: true });
      }
    }, 80);
  };

  // Keyboard navigation for stepper
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (unlocked < STEPS.length - 1) {
        goTo(STEPS[unlocked + 1].id);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (unlocked > 0) {
        goTo(STEPS[unlocked - 1].id);
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(STEPS[0].id);
    } else if (e.key === 'End') {
      e.preventDefault();
      if (unlocked === STEPS.length - 1) {
        goTo(STEPS[unlocked].id);
      }
    }
  }, [unlocked]);

  // Handle scroll to update current step
  useEffect(() => {
    const sections = STEPS.map(s => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            const index = sections.indexOf(entry.target.id);
            if (index !== -1 && index <= unlocked) {
              // Could update a current step state here if needed
            }
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.3, 0.5, 0.8, 1] }
    );

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [unlocked]);

  const selectCard = (m: IdCardModel) => {
    setCardId(m.id);
    setUnlocked((u) => Math.max(u, 1));
    requestAnimationFrame(() => goTo('exp-lanyard'));
  };

  const selectLanyard = (id: string) => {
    setLanyardId(id);
    setUnlocked((u) => Math.max(u, 2));
    setDeparting('lanyard');
    window.setTimeout(() => {
      goTo('exp-notch');
      setDeparting(null);
    }, 420);
  };

  const selectNotch = (id: string) => {
    setNotchId(id);
    setUnlocked((u) => Math.max(u, 3));
    setDeparting('notch');
    window.setTimeout(() => {
      goTo('exp-quantity');
      setDeparting(null);
    }, 420);
  };

  const backToCard = () => {
    setCardId(null);
    setUnlocked(0);
    goTo('exp-cards');
  };

  const validateCustomer = () => {
    const next: Record<string, string> = {};
    if (customer.customerName.trim().length < 2) next.customerName = 'School or organisation name is required';
    if (customer.contactPerson.trim().length < 2) next.contactPerson = 'Contact person is required';
    if (!/^[+]?[\d\s-]{10,15}$/.test(customer.phone)) next.phone = 'Enter a valid phone number';
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) next.email = 'Enter a valid email address';
    if (customer.email !== customer.confirmEmail) next.confirmEmail = 'Emails do not match';
    if (customer.pincode && !/^\d{6}$/.test(customer.pincode)) next.pincode = 'Pincode must be 6 digits';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const canSubmit = Boolean(model && quantity >= 1);

  const submitEnquiry = async () => {
    if (!model || !quote || !validateCustomer()) return;
    setPaymentError(null);
    setPaying(true);

    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const localRef = `ENQ-${yy}${mm}-${String(Math.floor(100000 + Math.random() * 900000))}`;

    if (isMockMode) {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setOrderNumber(localRef);
      setPaying(false);
      goTo('exp-confirmation');
      return;
    }

    try {
      const variantId = VARIANT_ID_MAP[model.id] ?? 1;
      const shippingAddress = [customer.customerName, customer.contactPerson, customer.city, customer.pincode].filter(Boolean).join(', ');
      const notes = `Card: ${model.name}. Lanyard: ${lanyard?.name || lanyardId}. Notch: ${notch?.name || notchId}. Qty: ${quantity}. Contact: ${customer.contactPerson}. Phone: ${customer.phone}. Pincode: ${customer.pincode || '-'}.`;

      // Generic enquiry path for ALL quantities (shows in Admin Enquiries).
      const enquiryRes = await (await import('@/lib/api')).enquiryApi.submit({
        variantId: String(variantId),
        quantity,
        customerName: customer.customerName,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        shippingAddress,
        artworkNotes: notes,
        idCardModel: model.name,
        lanyardId: lanyardId && !Number.isNaN(Number(lanyardId)) ? Number(lanyardId) : undefined,
        notchId: notchId && !Number.isNaN(Number(notchId)) ? Number(notchId) : undefined,
      } as any);
      const enq = enquiryRes as any;
      setOrderNumber(enq?.enquiryNumber || localRef);
      setPaying(false);
      goTo('exp-confirmation');
    } catch (err) {
      console.error(err);
      setPaymentError('Could not send your enquiry. Please try again or WhatsApp us.');
      setPaying(false);
    }
  };

  return (
    <>
      <SiteHeader />

      <main id="main-content" style={{ backgroundColor: 'var(--exp-bg)', color: 'var(--exp-text)' }}>
        {/* Confirmation */}
        {orderNumber && (
          <section id="exp-confirmation" className="scroll-mt-36 mx-auto max-w-3xl px-4 py-20 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: 'var(--exp-accent)', color: 'var(--exp-on-accent)' }}
              >
                <Check className="h-8 w-8" aria-hidden="true" />
              </div>
              <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Your enquiry is received.</h1>
              <p className="mt-3 text-white/60">
                We got your request for {model?.name || 'ID cards'} ({quantity} pcs). Our team will contact you on {customer.phone || 'your phone'} / {customer.email || 'your email'} to confirm pricing and delivery.
              </p>
              <p className="mt-4 text-sm text-white/45">Reference: {orderNumber}</p>
              <p className="mt-3 text-sm text-emerald-200/90">No payment was taken.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/shop"
                  className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 hover:bg-white/10"
                >
                  Back to shop
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOrderNumber(null);
                    setCardId(null);
                    setUnlocked(0);
                    goTo('exp-cards');
                  }}
                  className="rounded-xl px-5 py-3 text-sm font-semibold"
                  style={{ backgroundColor: 'var(--exp-accent)', color: 'var(--exp-on-accent)' }}
                >
                  Build another card
                </button>
              </div>
              <div className="mt-10 rounded-2xl border border-white/10 p-5 text-left text-sm text-white/55" style={{ backgroundColor: 'var(--exp-bg-soft)' }}>
                <p className="font-semibold text-white">What happens next</p>
                <ol className="mt-3 list-decimal space-y-1 pl-5">
                  <li>Our team reviews your requirement and confirms the final quote.</li>
                  <li>We confirm delivery timeline and artwork details.</li>
                  <li>After your confirmation, we proceed with the order.</li>
                </ol>
                <a href={getWhatsAppHref(`Hello Femorae, I sent an enquiry (${orderNumber}) for ${quantity} ${model?.name || 'ID card'} cards. Please share the quote.`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white/85 hover:bg-white/10">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Follow up on WhatsApp
                </a>
              </div>
            </motion.div>
          </section>
        )}

        {!orderNumber && (
          <ScrollStory
            models={models}
            cardId={cardId}
            setCardId={(id: string) => { setCardId(id); }}
            model={model}
            lanyard={lanyard}
            notch={notch}
            lanyardId={lanyardId}
            notchId={notchId}
            lanyards={(remoteLanyards.length ? remoteLanyards : lanyards) as any}
            notches={(remoteNotches.length ? remoteNotches : notches) as any}
            quantity={quantity}
            setQuantity={setQuantity}
            quote={quote}
            onSelectLanyard={(id: string) => { setLanyardId(id); setUnlocked((u) => Math.max(u, 2)); }}
            onSelectNotch={(id: string) => { setNotchId(id); setUnlocked((u) => Math.max(u, 3)); }}
            onSubmit={submitEnquiry}
            onBack={backToCard}
            customer={customer}
            setCustomer={setCustomer}
            errors={errors}
            paying={paying}
            paymentError={paymentError}
            canSubmit={canSubmit}
          />
        )}
      </main>

      <SiteFooter />
    </>
  );
}

/* ---------- subcomponents ---------- */

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--exp-accent)]">{text}</p>
  );
}

function SummaryRow({ label, value, strong, accent }: { label: string; value: string; strong?: boolean; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5 text-sm">
      <span className="text-white/50">{label}</span>
      <span className={`font-semibold ${accent ? 'text-[var(--exp-accent)]' : 'text-white'} ${strong ? 'text-lg' : ''}`}>{value}</span>
    </div>
  );
}

function OptionButton({
  active,
  title,
  subtitle,
  price,
  onClick,
}: {
  active: boolean;
  title: string;
  subtitle: string;
  price: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
        active ? 'border-[var(--exp-accent)] bg-[var(--exp-accent)]/10' : 'border-white/15 hover:border-white/40 hover:bg-white/5'
      }`}
    >
      <span>
        <span className={`block font-semibold ${active ? 'text-[var(--exp-accent)]' : 'text-white'}`}>{title}</span>
        <span className="mt-0.5 block text-xs text-white/40">{subtitle}</span>
      </span>
      <span className="flex-shrink-0 text-sm font-semibold text-white/80">{price}</span>
    </button>
  );
}

function Field({
  label,
  value,
  error,
  onChange,
  className = '',
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-xs font-medium text-white/50">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[var(--exp-accent)] ${error ? 'border-red-400/70' : 'border-white/15'}`}
        placeholder={label}
      />
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </label>
  );
}


function ScrollStory({
  models, cardId, setCardId, lanyard, notch, lanyardId, notchId, lanyards, notches,
  quantity, setQuantity, quote, onSelectLanyard, onSelectNotch, onSubmit, onBack,
  customer, setCustomer, errors, paying, paymentError, canSubmit, model,
}: any) {
  const ref = useRef<HTMLDivElement>(null);
  const v1 = useRef<HTMLVideoElement>(null);
  const v2 = useRef<HTMLVideoElement>(null);
  const v3 = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [p, setP] = useState(0);
  const pRef = useRef(0);
  const lastScrollAt = useRef(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      const vv = Math.min(0.999, Math.max(0, v));
      pRef.current = vv;
      lastScrollAt.current = performance.now();
      setP(vv);
    });
    return () => unsub();
  }, [scrollYProgress]);

  // 3 videos across the whole scroll (smooth playback-like scrub)
  const activeVid = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
  useEffect(() => {
    const map: any = { 0: v1, 1: v2, 2: v3 };
    let raf = 0;
    const tick = () => {
      const vv = pRef.current;
      const active = vv < 0.33 ? 0 : vv < 0.66 ? 1 : 2;
      const bounds = active === 0 ? [0, 0.33] : active === 1 ? [0.33, 0.66] : [0.66, 1];
      const local = Math.min(1, Math.max(0, (vv - bounds[0]) / (bounds[1] - bounds[0] || 1)));

      ([0, 1, 2] as const).forEach((i) => {
        const vid = map[i]?.current;
        if (!vid || !Number.isFinite(vid.duration) || vid.duration <= 0) return;
        if (i !== active) { try { if (!vid.paused) vid.pause(); } catch {} return; }
        const target = local * vid.duration;
        const diff = target - vid.currentTime;
        const scrolling = performance.now() - lastScrollAt.current < 140;

        if (Math.abs(diff) < 0.02) {
          try { if (!vid.paused) vid.pause(); } catch {}
          return;
        }

        // Forward scroll: play naturally for a video-like feel.
        if (scrolling && diff > 0 && diff < 1.2) {
          try {
            vid.playbackRate = Math.min(2.4, Math.max(0.6, diff * 2.6));
            const pPlay = vid.play();
            if (pPlay && typeof (pPlay as any).catch === 'function') (pPlay as any).catch(() => {});
          } catch {}
          return;
        }

        // Reverse scroll / jumps: responsive seek (less sticky).
        try { if (!vid.paused) vid.pause(); } catch {}
        const abs = Math.abs(diff);
        const ease = diff < 0 ? (abs > 1.0 ? 0.35 : 0.28) : (abs > 1.0 ? 0.25 : 0.18);
        const next = vid.currentTime + diff * ease;
        try {
          const anyVid = vid as any;
          if (abs > 2.0 && typeof anyVid.fastSeek === 'function') anyVid.fastSeek(next);
          else vid.currentTime = next;
        } catch {}
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const selectedModel = models.find((m:any)=>m.id===cardId) || null;
  const clamp01 = (v:number) => Math.min(1, Math.max(0, v));
  const seg = (start:number, end:number) => clamp01((p - start) / (end - start || 1));

  // phase by scroll only (never gated by selection) - video scrubs continuously; only content is delayed
  const phase = p < 0.26 ? 'model' : p < 0.52 ? 'lanyard' : p < 0.76 ? 'notch' : p < 0.92 ? 'quantity' : 'enquiry';

  // MODEL choreography
  const mIntroIn = seg(0.02, 0.09);
  const mIntroOut = seg(0.13, 0.17);
  const mItems = seg(0.17, 0.24);
  const visibleModels = Math.max(0, Math.ceil(mItems * models.length));

  // LANYARD choreography (delay text one scroll after phase enters, delay sizes one more scroll; hold longer)
  const lIntroIn = seg(0.30, 0.35);
  const lIntroOut = seg(0.39, 0.43);
  const lItems = seg(0.43, 0.47);
  const visibleLanyards = Math.max(0, Math.ceil(lItems * lanyards.length));

  // NOTCH choreography (delay text one scroll after phase enters, delay sizes one more scroll; hold longer)
  const nIntroIn = seg(0.56, 0.61);
  const nIntroOut = seg(0.65, 0.68);
  const nItems = seg(0.68, 0.71);
  const visibleNotches = Math.max(0, Math.ceil(nItems * notches.length));

  // QUANTITY / ENQUIRY (hold longer)
  const qIn = seg(0.78, 0.82);
  const eIn = seg(0.93, 0.96);

  const blockStyle = (inV:number, outV:number) => ({
    opacity: inV * (1 - outV),
    transform: `translateY(${(1-inV)*80 - outV*60}px)`,
    transition: 'opacity 0.25s linear, transform 0.25s linear',
  });
  const itemStyle = (shown:boolean, delayIndex:number) => ({
    opacity: shown ? 1 : 0,
    transform: `translateY(${shown ? 0 : 44}px)`,
    transition: `opacity 0.45s ease ${Math.min(delayIndex*0.03,0.15)}s, transform 0.45s ease ${Math.min(delayIndex*0.03,0.15)}s`,
  });

  return (
    <section ref={ref} className="relative" style={{ minHeight: '1450vh', backgroundColor: 'var(--exp-bg)' }}>
      {/* sticky background video */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {[{r:v1,src:'/videos/Step1.mp4'},{r:v2,src:'/videos/Step2.mp4'},{r:v3,src:'/videos/Step3.mp4'}].map((v,i)=>(
          <video key={v.src} ref={v.r as any} src={v.src} muted playsInline preload="auto"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${activeVid===i?'opacity-100':'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

        {/* sticky selected model top-right */}
        <AnimatePresence>
          {selectedModel && (
            <motion.div initial={{opacity:0, y:-20, scale:0.8}} animate={{opacity:1, y:0, scale:0.7}} exit={{opacity:0}} className="absolute right-4 top-24 z-20 origin-top-right hidden sm:block">
              <div className="rounded-2xl border border-white/15 bg-black/30 p-2 backdrop-blur">
                <IdCardVisual model={selectedModel} lanyard={lanyard} notch={notch} selected />
                <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-wider text-white/60">{selectedModel.name}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* content - consistent position, alternating sides; fixed top line */}
        <div className={`relative z-10 mx-auto flex h-full max-w-7xl ${phase==='enquiry' ? 'items-center py-20' : 'items-start pt-44 pb-16 sm:pt-52'} px-6 sm:px-10 lg:px-16 ${['model','notch','enquiry'].includes(phase) ? 'justify-start' : 'justify-end'}`}>
          <div className={`w-full max-w-2xl ${['model','notch','enquiry'].includes(phase) ? 'mr-auto' : 'ml-auto'}`}>

            {/* MODEL PHASE */}
            <div className={`${phase==='model' ? 'block' : 'hidden'}`}>
              <div style={blockStyle(mIntroIn, mIntroOut)}>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--exp-accent)]">Femorae ID cards</p>
                <h1 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-6xl">
                  Build your <span style={{color:'var(--exp-accent)'}}>school ID</span> card
                </h1>
                <p className="mt-4 max-w-lg text-sm text-white/70">Scroll to begin. Choose your model, lanyard and notch — then send one enquiry.</p>
                <p className="mt-8 text-xs uppercase tracking-[0.2em] text-white/40">Scroll down</p>
              </div>

              <div className="-mt-[104px] grid grid-cols-2 gap-3 sm:grid-cols-3 sm:-mt-[136px]" style={{opacity: mItems > 0 ? 1 : 0}}>
                {models.map((m:any, idx:number) => {
                  const shown = idx < visibleModels;
                  return (
                    <button key={m.id} type="button" onClick={() => setCardId(m.id)}
                      style={itemStyle(shown, idx)}
                      className={`rounded-2xl border px-3 py-3 text-left backdrop-blur ${cardId===m.id ? 'border-[var(--exp-accent)] bg-[var(--exp-accent)]/15' : 'border-white/15 bg-black/25 hover:border-white/40'}`}>
                      <span className="block text-sm font-semibold text-white">{m.name}</span>
                      <span className="mt-1 block text-[11px] text-white/50">{m.tier}</span>
                    </button>
                  );
                })}
              </div>
              {selectedModel && p > 0.34 && (
                <p className="mt-5 text-sm text-emerald-200/90">Selected: <span className="font-semibold">{selectedModel.name}</span> — keep scrolling.</p>
              )}
            </div>

            {/* LANYARD PHASE */}
            <div className={`${phase==='lanyard' ? 'block' : 'hidden'}`}>
              <div style={blockStyle(lIntroIn, lIntroOut)}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Step 2</p>
                <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">Select lanyard <span style={{color:'var(--exp-accent)'}}>(tag)</span> size</h2>
                <p className="mt-4 max-w-lg text-sm text-white/70">Choose the strap width for your ID card.</p>
              </div>
              <div className="mt-2 space-y-3 max-w-xl" style={{opacity: lItems > 0 ? 1 : 0}}>
                {lanyards.map((option:any, idx:number) => (
                  <div key={option.id} style={itemStyle(idx < visibleLanyards, idx)}>
                    <OptionButton active={String(option.id)===String(lanyardId)} title={option.name}
                      subtitle={`${option.sizeMm || ''} mm flat strap`} price={option.priceAdjust===0?'Included':`${option.priceAdjust>0?'+':'−'}${formatPrice(Math.abs(option.priceAdjust))} / card`}
                      onClick={() => onSelectLanyard(String(option.id))} />
                  </div>
                ))}
              </div>
            </div>

            {/* NOTCH PHASE */}
            <div className={`${phase==='notch' ? 'block' : 'hidden'}`}>
              <div style={blockStyle(nIntroIn, nIntroOut)}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Step 3</p>
                <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">Choose the <span style={{color:'var(--exp-accent)'}}>notch</span></h2>
                <p className="mt-4 max-w-lg text-sm text-white/70">Pick the holder/notch style.</p>
              </div>
              <div className="mt-2 space-y-3 max-w-xl" style={{opacity: nItems > 0 ? 1 : 0}}>
                {notches.map((option:any, idx:number) => (
                  <div key={option.id} style={itemStyle(idx < visibleNotches, idx)}>
                    <OptionButton active={String(option.id)===String(notchId)} title={option.name}
                      subtitle={String(option.name).toLowerCase().includes('normal') ? 'Standard slot' : 'Metal hook attached'}
                      price={option.priceAdjust===0?'Included':`+${formatPrice(option.priceAdjust)} / card`}
                      onClick={() => onSelectNotch(String(option.id))} />
                  </div>
                ))}
              </div>
            </div>

            {/* QUANTITY PHASE */}
            <div className={`${phase==='quantity' ? 'block' : 'hidden'}`} style={{opacity:qIn, transform:`translateY(${(1-qIn)*60}px)`, transition:'opacity .25s linear, transform .25s linear'}}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Step 4</p>
              <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">How many <span style={{color:'var(--exp-accent)'}}>cards</span>?</h2>
              <div className="mt-8 flex items-center gap-4">
                <button type="button" onClick={()=>setQuantity((q:number)=>Math.max(1,q-1))} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-black/30 text-white/80 hover:bg-white/10" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                <input type="number" min={1} max={100000} value={quantity} onChange={(e)=>setQuantity(Math.max(1,Math.min(100000,Number(e.target.value)||1)))} className="w-32 rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-center text-2xl font-bold text-white outline-none focus:border-[var(--exp-accent)]" aria-label="Quantity" />
                <button type="button" onClick={()=>setQuantity((q:number)=>Math.min(100000,q+1))} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-black/30 text-white/80 hover:bg-white/10" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
              </div>
              {quote && !quote.isEnquiryRequired && (
                <div className="mt-6 max-w-xl rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur">
                  <SummaryRow label="Estimated unit price" value={formatPrice(quote.unitPrice)} />
                  <SummaryRow label="Estimated total" value={formatPrice(quote.totalAmount)} accent strong />
                </div>
              )}
              <p className="mt-5 text-xs text-white/40">Scroll down to send enquiry →</p>
            </div>

            {/* ENQUIRY PHASE */}
            <div className={`${phase==='enquiry' ? 'block' : 'hidden'}`} style={{opacity:eIn, transform:`translateY(${(1-eIn)*60}px)`, transition:'opacity .25s linear, transform .25s linear'}}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Step 5</p>
              <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">Request your <span style={{color:'var(--exp-accent)'}}>quote</span></h2>
              <p className="mt-4 max-w-lg text-sm text-white/70">No payment needed. We’ll confirm price and delivery.</p>
              <div className="mt-6 grid max-w-xl gap-4 sm:grid-cols-2 rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur">
                <Field label="School / organisation" value={customer.customerName} error={errors.customerName} onChange={(v:string)=>setCustomer({...customer,customerName:v})} className="sm:col-span-2" />
                <Field label="Contact person" value={customer.contactPerson} error={errors.contactPerson} onChange={(v:string)=>setCustomer({...customer,contactPerson:v})} />
                <Field label="Phone" value={customer.phone} error={errors.phone} onChange={(v:string)=>setCustomer({...customer,phone:v})} />
                <Field label="Email" value={customer.email} error={errors.email} onChange={(v:string)=>setCustomer({...customer,email:v})} />
                <Field label="Confirm email" value={customer.confirmEmail} error={errors.confirmEmail} onChange={(v:string)=>setCustomer({...customer,confirmEmail:v})} />
                <Field label="City" value={customer.city} onChange={(v:string)=>setCustomer({...customer,city:v})} />
                <Field label="Pincode" value={customer.pincode} error={errors.pincode} onChange={(v:string)=>setCustomer({...customer,pincode:v})} />
                {paymentError && <p className="sm:col-span-2 text-sm text-red-300">{paymentError}</p>}
                <button type="button" onClick={onSubmit} disabled={paying || !canSubmit} className="sm:col-span-2 mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold disabled:cursor-not-allowed disabled:opacity-50" style={{backgroundColor:'var(--exp-accent)',color:'var(--exp-on-accent)'}}>
                  {paying ? <><Loader2 className="h-5 w-5 animate-spin" /> Sending…</> : <>Send enquiry</>}
                </button>
                <p className="sm:col-span-2 text-center text-xs text-white/45">No online payment. We’ll reply with a quote and next steps.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StagePreview({
  model,
  lanyard,
  notch,
  caption,
  departing = false,
}: {
  model: IdCardModel;
  lanyard?: LanyardAddon | ReturnType<typeof getLanyard>;
  notch?: NotchAddon | ReturnType<typeof getNotch>;
  caption: string;
  departing?: boolean;
}) {
  const lanyardOption = lanyard as ReturnType<typeof getLanyard>;
  const notchOption = notch as ReturnType<typeof getNotch>;
  return (
    <motion.div
      className="relative flex flex-col items-center rounded-3xl border border-white/10 px-6 py-12 lg:sticky lg:top-28"
      style={{ backgroundColor: 'var(--exp-bg)' }}
      animate={{ y: departing ? 420 : 0, opacity: departing ? 0 : 1 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-10 rounded-full blur-[90px]"
        style={{ background: model.palette.glow, opacity: 0.6 }}
      />
      <div className="relative mt-10">
        <IdCardVisual model={model} lanyard={lanyardOption} notch={notchOption} floating selected />
      </div>
      <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">{caption}</p>
    </motion.div>
  );
}

/** Hero: full-bleed colour canvas with a centred fan of drifting cards. */
function HeroShowcase({
  models,
  selectedId,
  onSelect,
}: {
  models: IdCardModel[];
  selectedId: string | null;
  onSelect: (model: IdCardModel) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(Math.min(4, models.length - 1));
  const featured = models.find((m) => m.id === selectedId) ?? models[activeIndex];
  const featuredIndex = models.findIndex((m) => m.id === featured?.id);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const reduce = useReducedMotion();

  // Scroll-triggered animations
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], [0, 0.5, 1, 1]);
  const heroY = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], [30, 15, 0, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], [0.98, 0.99, 1, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.4, 0.8, 0.4]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 1], [0, 0.5, 1, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.15, 0.4, 1], [20, 10, 0, 0]);

  function selectCentred() {
    const model = models[activeIndex];
    if (model) onSelect(model);
  }

  return (
    <section ref={ref} id="exp-cards" className="relative scroll-mt-24 px-3 py-4 sm:px-6 sm:py-6" style={{ backgroundColor: 'var(--exp-bg)' }}>
      <motion.div
        initial={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.98 }}
        animate={reduce ? { opacity: 1, y: 0, scale: 1 } : undefined}
        style={{
          background: 'radial-gradient(ellipse 85% 75% at 50% 35%, var(--exp-bg-soft), var(--exp-bg))',
          ...(reduce ? {} : { opacity: heroOpacity, y: heroY, scale: heroScale }),
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 px-4 py-4 sm:px-8 sm:py-5"
      >
        {/* soft focus glows + faint texture */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={reduce ? { opacity: 0.4 } : { opacity: 0 }}
          style={reduce ? undefined : { opacity: glowOpacity }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <div className="absolute left-[12%] top-[22%] h-64 w-64 rounded-full blur-[100px]" style={{ background: 'var(--exp-glow)' }} />
          <div className="absolute right-[10%] top-[10%] h-72 w-72 rounded-full bg-[#FF6A14]/20 blur-[110px]" />
          <div className="absolute bottom-[8%] left-[45%] h-56 w-56 rounded-full blur-[90px]" style={{ background: 'var(--exp-glow)', opacity: 0.5 }} />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={reduce ? { opacity: 0.1 } : { opacity: 0 }}
          style={{
            backgroundImage: `radial-gradient(rgba(var(--exp-accent-rgb),0.28) 1px, transparent 1px)`,
            backgroundSize: '22px 22px',
            ...(reduce ? {} : { opacity: glowOpacity }),
          }}
          transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.2 }}
        />

        {/* floating accents */}
        <span className="pointer-events-none absolute left-[8%] top-[22%] h-3 w-3 rounded-full bg-[var(--exp-accent)]/70 blur-[1px]" />
        <span className="pointer-events-none absolute right-[16%] top-[30%] h-4 w-4 rounded-full bg-[#FF6A14]/60" />
        <span className="pointer-events-none absolute bottom-[26%] left-[22%] h-2.5 w-2.5 rounded-full bg-white/50" />

        {/* 14-card coverflow: small at the edges, large in the centre */}
        <CardCarousel
          models={models}
          active={activeIndex}
          onActive={setActiveIndex}
          selectedId={selectedId}
          onSelect={onSelect}
        />

        {/* bottom builder panel (H1) */}
        <motion.div
          className="relative z-10 mt-2 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end"
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          style={reduce ? undefined : { opacity: titleOpacity, y: titleY }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--exp-accent)]">Build your school ID card</p>
            <motion.h2
              key={featured?.id}
              initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              style={{ color: 'var(--exp-text)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl"
            >
              {featured?.name ?? 'ID cards'}
            </motion.h2>
            <p className="mt-3 max-w-xl text-sm text-white/65">
              Spin the ring, pick a card, then build it step by step — lanyard, notch, quantity — and send one enquiry. No payment needed.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/70">1. Pick card</span>
              <span className="text-white/25">→</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/70">2. Lanyard</span>
              <span className="text-white/25">→</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/70">3. Notch</span>
              <span className="text-white/25">→</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/70">4. Get quote</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={selectCentred} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg transition hover:brightness-110" style={{ backgroundColor: 'var(--exp-accent)', color: 'var(--exp-on-accent)' }}>
                Customize this card <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-3 text-sm text-white/75">
                <span className="font-semibold text-white">{featured?.name}</span>
                <span className="text-white/35">·</span>
                <span>{featured?.tier}</span>
                <span className="text-white/35">·</span>
                <span className="tabular-nums">{String((featuredIndex >= 0 ? featuredIndex : activeIndex) + 1).padStart(2, '0')}/{String(models.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Live preview</p>
            <p className="mt-2 text-sm text-white/80">Selected: <span className="font-semibold text-white">{featured?.name}</span></p>
            <p className="mt-1 text-xs text-white/45">Pick a card, then add lanyard & notch. We’ll quote the full set.</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-white/50">
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--exp-accent)' }} />
              <span>Interactive 3D picker · drag to rotate</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p className="mx-auto mt-4 max-w-7xl px-2 text-xs text-white/35">
        {models.length} card models · 3 lanyard sizes · 3 notch styles · one enquiry (no payment)
      </p>
    </section>
  );
}

