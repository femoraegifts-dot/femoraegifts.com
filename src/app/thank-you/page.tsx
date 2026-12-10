'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Smartphone, Mail, Download, Loader2, AlertCircle } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

function ThankYouPageContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const paymentId = searchParams.get('payment');
  const [status, setStatus] = useState<'success' | 'pending' | 'error'>('success');

  useEffect(() => {
    if (!paymentId) {
      setStatus('pending');
    }
  }, [paymentId]);

  const storeLinks = {
    playStore: 'https://play.google.com/store/apps/details?id=com.femorae',
    appStore: 'https://apps.apple.com/app/idXXXXXXXXX',
    apk: 'https://femorae.com/app.apk',
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className={`inline-flex w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
            status === 'success' ? 'bg-green-100' : status === 'pending' ? 'bg-yellow-100' : 'bg-red-100'
          }`}>
            {status === 'success' && <CheckCircle className="w-10 h-10 text-green-600" />}
            {status === 'pending' && <Loader2 className="w-10 h-10 text-yellow-600 animate-spin" />}
            {status === 'error' && <AlertCircle className="w-10 h-10 text-red-600" />}
          </div>
          <h1 className="text-3xl font-bold text-brand-green mb-2">
            {status === 'success' ? 'Order Confirmed!' : status === 'pending' ? 'Payment Pending' : 'Payment Failed'}
          </h1>
          <p className="text-gray-600">
            {status === 'success'
              ? 'Your advance payment has been received. Check your email for app credentials and next steps.'
              : status === 'pending'
              ? 'Your order is saved but payment is not yet complete. You can retry from the order page.'
              : 'Something went wrong with the payment. Please try again or contact support.'}
          </p>
        </div>

        {status === 'success' && (
          <>
            {/* Next Steps */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-green mb-6 flex items-center gap-2">
                <Smartphone className="w-6 h-6 text-primary-600" />
                What Happens Next
              </h2>
              <ol className="space-y-4">
                <Step number={1} title="Check Your Email" description="You'll receive an email with your unique username and temporary password within a few minutes." />
                <Step number={2} title="Download the App" description="Get the Femorae ID App from the links below to start managing your order." />
                <Step number={3} title="Add Students & Photos" description="Log in and add student details, upload photos, and choose ID card templates." />
                <Step number={4} title="Parent Approval & Balance Payment" description="Parents approve designs, you pay the balance, and we start production." />
                <Step number={5} title="Delivery" description="Your ID cards are produced and delivered to your address." />
              </ol>
            </div>

            {/* App Download Links */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-green mb-4">Download the Femorae ID App</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href={storeLinks.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
                >
                  <svg className="w-10 h-10 mx-auto text-green-600 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12.54 1.47c-.46-.04-.91.18-1.2.55-5.23 7.59-2.87 18.16 5.27 22.17 1.29.62 2.86.4 3.86-1.07l.17-.23c.64-.88.2-2.16-1.02-2.73-2.09-.95-2.47-4.12-1.2-5.62C16.99 12.8 19.78 9 24 7.32 23.47 3.88 20.2 1.48 17.43.88c-.7-.14-1.39.06-1.93.48C13.52 2.27 12.97 1.67 12.54 1.47zm4.4 5.76c-.73 1.19-2.09 2.34-3.63 2.94 2.25.5 4.52 1.24 6.54 2.23.9-.74 1.49-1.98 1.41-3.25-.07-1.13-.6-2.18-1.47-2.87-1.58-1.26-3.8-1.9-5.85-1.05zm-7.53 1.4c.56 1.32 1.15 2.72 1.58 4.08 1.57.12 3.06.31 4.5.54-.13 1.94-.62 3.73-1.41 5.22-2.89-1.11-6.6-1.2-9.35-.12-1.14.37-2.1.88-2.89 1.53-1.98 1.6-2.22 4.8-.64 6.64 1.84 2.14 4.52 3.1 7.05 2.97 1.78-.08 3.75-.43 5.28-1.42.76-.5.9-1.7.31-2.53-1.38-1.93-4.6-3.07-6.94-1.9-1.34.68-1.75 2.76-.82 3.71.98 1.01 2.73 1.46 4.1.88.67-.28 1.08-.93.9-1.59-.55-2.02-3.2-3.79-5.6-3.26C7.08 13.52 4 17.37 2.93 20.9c-.18.62.1 1.28.7 1.61 4.13 2.27 8.49-.51 10.74-5.52.56-1.24.66-2.74.37-4.08-.61-2.87-3.84-5.06-6.73-4.19zm-.36 11.29c-.8 1.7-2.85 3.3-5.75 2.5-3.52-.96-4.6-4.88-3.04-6.34.6-1.37 2.34-2.36 3.69-2.58 3.13-.52 6.8 1.56 6.8 1.56s2.81 3.52.56 4.86z"/></svg>
                  <div className="font-medium text-brand-green">Google Play</div>
                  <div className="text-sm text-gray-500">Android</div>
                </a>
                <a
                  href={storeLinks.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
                >
                  <svg className="w-10 h-10 mx-auto text-blue-600 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 17.29c-.26-.65-.82-.96-1.33-.65-.5.3-1.27.78-1.63 1.44-.71 1.3-2.3 2.18-3.3 1.71-.95-.46-1.42-1.62-1.2-2.6.3-.92 1.28-1.62 2.23-1.82.25-.05 1.41-.36 1.52-.66.02-.06.18-.43.21-.7.04-.33-.12-.77-.41-.83-.2-.04-.8.27-.83.82-.1 1.73-1.1 3.18-2.44 3.86-1.22.59-2.8.2-3.14-1.34-.2-.9.49-1.9 1.19-2.29 2.2-.97 3.87-3.42 3.97-5.47.02-.4-.26-.78-.69-.77-.4.02-1.2.39-1.53.55-.82.4-1.31 1.26-1.38 2.29-.03.37.1.71.35 1.02.94 1.13 2.4 1.46 3.26 1.01.86-.45 1.32-1.42 1.1-2.34-.31-1.36-1.9-2.19-3.03-2.22-1.5-.04-3.64 1.68-3.65 2.57 0 .45.22.88.54 1.15.85.72 2.4 1.04 3.44.7.83-.27 1.35-.94 1.53-1.73.19-.85-.06-1.87-.73-2.38-.9-.67-2.2-.86-3.16-.45-.65.27-1.17.77-1.52 1.44-.97 1.9-3.3 2.86-4.46 1.9-.68-.55-.86-1.57-.49-2.38.3-.64 1.06-1.07 1.77-1.1.63-.03 2.43.4 2.82 1.65.12.41.04.92-.23 1.22-.38.4-1.07.7-1.51.85-.74.26-1.34.2-1.96-.36-.37-.33-.52-.83-.46-1.34.07-.73.63-1.3 1.17-1.49.64-.22 1.3-.3 1.84-.22.43.06.97.4 1.18.86.48.98.12 2.34-.75 3.02-.95.72-2.28.54-3.3-.05-.51-.29-.84-.9-.93-1.43-.03-.18-.07-.36-.12-.53-.34-1.07-.32-2.34.06-3.36.23-.63.67-1.06 1.15-1.34.86-.49 1.95-.5 2.57.07.64.58.73 1.61.3 2.33-.2.35-.65.53-1.04.61-.83.16-1.72-.02-2.41-.51-.82-.57-1.12-1.58-.8-2.54.37-1.1 1.36-2.14 2.48-2.32.47-.08.87.12 1.18.54.4.55.38 1.4-.06 1.92-.22.25-.59.31-.87.19-.94-.41-1.5-1.36-1.76-2.4-.25-.27-.5-.49-.81-.67-.43-.25-.71-.71-.64-1.2.08-.56.66-.96 1.18-.9.58.06 1.4.5 1.44 1.05.02.24-.17.5-.4.6-.31.12-.66.07-.97-.1-.34-.18-.48-.5-.5-1.01-.15-2.73-2.41-4.88-4.97-5.47-.7-.17-1.33-.3-1.96-.1-.4.14-.82.5-.94.9-.18.58.1 1.36.72 1.65.56.26 1.26.12 1.76-.35.16-.15.3-.41.4-.66.14-.35.08-.77-.13-1.06-.35-.48-.96-.73-1.44-.67-.45.06-1.01.48-.94 1.04.04.32.33.75.64.73.33 0 .93-.42.89-.99zm1.82-5.62c.09-1.83 1.48-2.95 2.12-3.6.17-.16.36-.16.53.02.61.65.9 1.89.68 3.35-.12.8-.49 1.42-.92 1.94-.33.38-.83.48-1.2.27-.83-.46-1.02-1.5-.65-2.38.18-.4.48-.75.82-1.01.42-.32.99-.36 1.36-.15.31.18.52.5.54.84.02.58-.44 1.07-.9 1.39-.38.26-.82.34-1.2.2-.4-.14-.66-.5-.7-.9-.05-.46.26-.9.67-1.16.36-.22.87-.14 1.19.2.24.26.23.7-.03.97-.61.6-1.67.78-2.5.4-.72-.32-1.26-1.01-1.35-1.74-.07-.64.4-1.25.86-1.51.24-.13.6-.07.85.17.2.19.25.56.14.83-.18.48-.7.76-1.21.83-.7.09-1.29-.37-1.5-1.01-.14-.44.1-.9.54-1.13.4-.2.89-.14 1.22.17.37.35.44.91.2 1.34-.21.42-.7.74-1.14.9-.52.18-1.18-.02-1.4-.58-.24-.64-.08-1.4.38-1.92.34-.37.86-.5 1.32-.33.51.18.9.59.85 1.13-.05.57-.57.98-1.03 1.16-.5.19-1.08.06-1.54-.35-.4-.36-.56-.92-.43-1.4.13-.46.53-.8.92-.95.4-.16.83-.1 1.23.16.41.28.54.84.33 1.24-.13.25-.42.38-.69.4-.41.04-.81-.2-.98-.6-.13-.33.03-.68.37-.88.37-.21.85-.17 1.2.12.28.23.4.6.35.94-.03.24-.16.46-.4.6-.31.18-.74.16-1.01-.06-.28-.24-.4-.62-.4-.95-.05-.34.03-.65.24-.78.52-.18.96.37 1.25.79.24.37.28.92.1 1.3z"/></svg>
                  <div className="font-medium text-brand-green">App Store</div>
                  <div className="text-sm text-gray-500">iOS</div>
                </a>
                <a
                  href={storeLinks.apk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
                >
                  <Download className="w-10 h-10 mx-auto text-primary-600 mb-2" />
                  <div className="font-medium text-brand-green">APK Download</div>
                  <div className="text-sm text-gray-500">Direct</div>
                </a>
              </div>
            </div>

            {/* Email Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6">
              <div className="flex items-start gap-3">
                <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900">Credentials Sent to Your Email</h3>
                  <p className="text-sm text-blue-700 mt-1">Check your inbox (and spam folder) for an email from Femorae with your unique username and temporary password. If you don't see it within 10 minutes, contact support.</p>
                </div>
              </div>
            </div>
          </>
        )}

        {status === 'pending' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 text-center">
            <h3 className="font-semibold text-yellow-900 mb-2">Complete Your Payment</h3>
            <p className="text-yellow-700 mb-4">Your order has been saved but the advance payment is not yet confirmed.</p>
            <Link href={`/id-cards?order=${orderId}`} className="inline-flex px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors">
              Retry Payment
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
            <h3 className="font-semibold text-red-900 mb-2">Payment Failed</h3>
            <p className="text-red-700 mb-4">The payment could not be processed. Your order details are saved.</p>
            <Link href="/id-cards" className="inline-flex px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors">
              Try Again
            </Link>
          </div>
        )}

        <div className="text-center text-sm text-gray-500 mt-8">
          <p>Questions? <Link href="/contact" className="text-primary-600 hover:underline">Contact Support</Link></p>
          <p className="mt-2">Order ID: {orderId || 'N/A'}</p>
        </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-primary-600" /></div>}>
      <ThankYouPageContent />
    </Suspense>
  );
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <li className="flex gap-4">
      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-bold flex items-center justify-center text-sm">{number}</span>
      <div>
        <h4 className="font-medium text-brand-green">{title}</h4>
        <p className="text-sm text-gray-500 mt-0.5">{description}</p>
      </div>
    </li>
  );
}