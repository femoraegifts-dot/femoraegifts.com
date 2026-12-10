'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Clock, Loader2, ShieldCheck } from 'lucide-react';
import { enquiryApi, isMockMode, type EnquiryResponse } from '@/lib/api';
import {
  getAllProducts,
  getProduct,
  idCardModels,
} from '@/lib/catalog';
import { getSiteConfig } from '@/config/site';
import { claim } from '@/config/copy';

const enquirySchema = z.object({
  productSlug: z.string().min(1, 'Choose what you need a quote for'),
  idCardModel: z.string().max(100).optional(),
  quantity: z
    .number({ invalid_type_error: 'Enter a quantity' })
    .int('Use a whole number')
    .min(1, 'Quantity must be at least 1')
    .max(1000000, 'That quantity is too large — talk to us directly'),
  organisation: z.string().max(200).optional(),
  customerName: z.string().min(2, 'Tell us who to contact').max(100),
  customerEmail: z.string().email('Enter a valid email address'),
  customerPhone: z
    .string()
    .regex(/^[+]?[\d\s-]{10,15}$/, 'Enter a valid phone number'),
  city: z.string().max(100).optional(),
  pincode: z
    .string()
    .regex(/^\d{6}$/, 'Enter a 6-digit pincode')
    .optional()
    .or(z.literal('')),
  notes: z.string().max(2000, 'Keep notes under 2000 characters').optional(),
  /** Honeypot — hidden from people, tempting to bots. Must stay empty. */
  website: z.string().max(200).optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

const MULTIPLE = 'multiple';

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const [result, setResult] = useState<EnquiryResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const products = useMemo(() => getAllProducts(), []);

  const initialProduct = useMemo(() => {
    const slug = searchParams.get('product');
    return slug && getProduct(slug) ? slug : 'custom-id-card';
  }, [searchParams]);

  const initialQuantity = useMemo(() => {
    const raw = Number(searchParams.get('quantity'));
    if (!Number.isFinite(raw) || raw < 1) return 1000;
    return Math.floor(raw);
  }, [searchParams]);

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      productSlug: initialProduct,
      idCardModel: searchParams.get('model') ?? '',
      quantity: initialQuantity,
      organisation: '',
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      city: '',
      pincode: '',
      notes: '',
      website: '',
    },
    mode: 'onBlur',
  });

  const selectedSlug = form.watch('productSlug');
  const quantity = form.watch('quantity');
  const isIdCard = selectedSlug === 'custom-id-card';
  const selectedProduct = selectedSlug === MULTIPLE ? undefined : getProduct(selectedSlug);

  // Keep the model field in step with the product choice.
  useEffect(() => {
    if (!isIdCard && form.getValues('idCardModel')) {
      form.setValue('idCardModel', '');
    }
  }, [isIdCard, form]);

  const isLargeIdCardOrder = isIdCard && Number(quantity) >= 1000;

  async function onSubmit(values: EnquiryFormValues) {
    setSubmitError(null);

    // Bots fill the hidden field. Pretend to succeed and never send.
    if (values.website && values.website.trim().length > 0) {
      setResult({
        enquiryNumber: '',
        message: claim('replyWindow'),
      });
      return;
    }

    const productName =
      values.productSlug === MULTIPLE
        ? 'Multiple products / not sure'
        : getProduct(values.productSlug)?.name ?? values.productSlug;

    const shippingAddress =
      [values.city, values.pincode].filter((part) => part && part.length > 0).join(', ') ||
      undefined;

    const modelNote = values.idCardModel ? `Model: ${values.idCardModel}. ` : '';

    setIsSubmitting(true);
    try {
      const response = await enquiryApi.submit({
        productSlug: values.productSlug === MULTIPLE ? undefined : values.productSlug,
        productName,
        idCardModel: values.idCardModel || undefined,
        quantity: values.quantity,
        customerName: values.organisation
          ? `${values.organisation} (${values.customerName})`
          : values.customerName,
        customerEmail: values.customerEmail,
        customerPhone: values.customerPhone,
        shippingAddress,
        artworkNotes: `${modelNote}${values.notes ?? ''}`.trim() || undefined,
        // Honeypot is intentionally not forwarded to the API.
      });
      setResult(response);
    } catch (error: any) {
      setSubmitError(
        error?.response?.data?.error ??
          'We could not submit your enquiry. Please try again, or WhatsApp us.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-3xl border border-green-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-10 w-10 flex-shrink-0 text-green-600" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-bold text-brand-green">Enquiry received</h2>
            <p className="mt-2 text-gray-600">{result.message}</p>

            {result.enquiryNumber && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-sm">
                <span className="text-gray-500">Your enquiry number</span>
                <span className="font-mono font-semibold text-brand-green">
                  {result.enquiryNumber}
                </span>
              </p>
            )}

            <div className="mt-6 rounded-2xl bg-gray-50 p-5">
              <h3 className="text-sm font-semibold text-brand-green">What happens next</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-gray-600">
                <li>The team reviews the quantity, model and artwork notes.</li>
                <li>{claim('replyWindow')} You receive the quote by email or phone.</li>
                <li>
                  Once you approve, the order is created. {claim('advanceTerms')}
                </li>
              </ol>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  form.reset();
                }}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-primary-300 hover:text-primary-700"
              >
                Send another enquiry
              </button>
              <Link
                href="/shop"
                className="rounded-xl bg-primary-600 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Back to the shop
              </Link>
            </div>

            {isMockMode && (
              <p className="mt-6 text-xs text-gray-400">
                Demo mode: this enquiry was not sent to the backend.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
    >
      <fieldset className="space-y-5" disabled={isSubmitting}>
        <legend className="sr-only">Quote request</legend>

        {/* What */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            1. What do you need?
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Product" error={form.formState.errors.productSlug?.message} htmlFor="productSlug">
              <select
                id="productSlug"
                className="input-field w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                {...form.register('productSlug')}
              >
                {products.map((product) => (
                  <option key={product.id} value={product.slug}>
                    {product.name}
                  </option>
                ))}
                <option value={MULTIPLE}>Multiple products / not sure</option>
              </select>
            </Field>

            <Field label="Quantity" error={form.formState.errors.quantity?.message} htmlFor="quantity">
              <input
                id="quantity"
                type="number"
                min={1}
                inputMode="numeric"
                aria-describedby="quantity-help"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                {...form.register('quantity', { valueAsNumber: true })}
              />
              <p id="quantity-help" className="mt-1 text-xs text-gray-500">
                Cards for one model, or pieces for other products.
              </p>
            </Field>
          </div>

          {isIdCard && (
            <div className="mt-4">
              <Field label="ID card model (optional)" error={form.formState.errors.idCardModel?.message} htmlFor="idCardModel">
                <select
                  id="idCardModel"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                  {...form.register('idCardModel')}
                >
                  <option value="">All models / help me choose</option>
                  {(['Premium', 'Medium', 'Normal'] as const).map((tier) => (
                    <optgroup key={tier} label={tier}>
                      {idCardModels
                        .filter((model) => model.tier === tier)
                        .map((model) => (
                          <option key={model.name} value={model.name}>
                            {model.name}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </Field>
            </div>
          )}

          {selectedProduct && (
            <p className="mt-3 rounded-xl bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-500">
              {selectedProduct.priceNote}
            </p>
          )}

          {isLargeIdCardOrder && (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-primary-50 px-4 py-3 text-xs leading-relaxed text-primary-800">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              ID card orders of 1000 or more are always quoted by the team — online
              checkout only covers 1 to 999.
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="border-t border-gray-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            2. Who should we reply to?
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="School / organisation" htmlFor="organisation">
              <input
                id="organisation"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="ABC School"
                {...form.register('organisation')}
              />
            </Field>
            <Field label="Contact person" required error={form.formState.errors.customerName?.message} htmlFor="customerName">
              <input
                id="customerName"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="Your name"
                {...form.register('customerName')}
              />
            </Field>
            <Field label="Email" required error={form.formState.errors.customerEmail?.message} htmlFor="customerEmail">
              <input
                id="customerEmail"
                type="email"
                autoComplete="email"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="you@school.edu"
                {...form.register('customerEmail')}
              />
            </Field>
            <Field label="Phone" required error={form.formState.errors.customerPhone?.message} htmlFor="customerPhone">
              <input
                id="customerPhone"
                type="tel"
                autoComplete="tel"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="+91 98765 43210"
                {...form.register('customerPhone')}
              />
            </Field>
          </div>
        </div>

        {/* Delivery */}
        <div className="border-t border-gray-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            3. Where is it going? <span className="normal-case font-normal">(optional)</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="City" htmlFor="city">
              <input
                id="city"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="Kochi"
                {...form.register('city')}
              />
            </Field>
            <Field label="Pincode" error={form.formState.errors.pincode?.message} htmlFor="pincode">
              <input
                id="pincode"
                inputMode="numeric"
                maxLength={6}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="682001"
                {...form.register('pincode')}
              />
            </Field>
          </div>
          <p className="mt-2 text-xs text-gray-500">{claim('deliveryCharge')}</p>
        </div>

        {/* Notes */}
        <div className="border-t border-gray-100 pt-6">
          <Field label="Anything else we should know?" htmlFor="notes">
            <textarea
              id="notes"
              rows={4}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="Artwork, colours, deadline, lanyard or notch preferences…"
              {...form.register('notes')}
            />
          </Field>
        </div>

        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...form.register('website')} />
        </div>

        {submitError && (
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
            {submitError}
          </p>
        )}

        <div className="border-t border-gray-100 pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              'Request a quote'
            )}
          </button>
          <p className="mt-3 text-xs text-gray-500">
            {claim('replyWindow')} No payment is taken from this form.
          </p>
          {isMockMode && (
            <p className="mt-2 text-xs text-gray-400">
              Demo mode: submitting will not reach the backend.
            </p>
          )}
        </div>
      </fieldset>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-primary-600">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquirySidebar() {
  const { contact, usesPlaceholderValues } = getSiteConfig();

  return (
    <aside className="space-y-4">
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-brand-green">How quoting works</h2>
        <ul className="mt-3 space-y-3 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
            {claim('replyWindow')}
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
            A written quote before any payment.
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden="true" />
            No account or cart needed.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-brand-green">Prefer to talk?</h2>
        <p className="mt-2 text-sm text-gray-600">
          Call or message the team directly.
          {usesPlaceholderValues
            ? ' These contact details are placeholders until the owner confirms them.'
            : ''}
        </p>
        <dl className="mt-3 space-y-1 text-sm text-gray-600">
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500">Phone</dt>
            <dd className="font-medium text-brand-green">{contact.phone}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500">Email</dt>
            <dd className="font-medium text-brand-green">{contact.email}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500">Hours</dt>
            <dd className="font-medium text-brand-green">{contact.hours}</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}
