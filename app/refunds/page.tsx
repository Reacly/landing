import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Metadata } from 'next';
import { SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Refund and cancellation policy for Reacly subscriptions and the founding lifetime deal.',
};

export default function Refunds() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="prose prose-emerald prose-lg text-gray-600">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 tracking-tight">Refund Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: October 24, 2026</p>

          <p>
            We want you to be happy with Reacly. If it isn&apos;t right for you, you can get your money back within 14 days of your first payment, no questions asked.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-12 mb-4">1. Monthly and yearly plans</h2>
          <ul className="list-disc pl-6 mb-4">
            <li>You can ask for a full refund within 14 days of your first payment on a paid plan.</li>
            <li>After 14 days, we don&apos;t refund the current billing period, but you can cancel at any time and keep access until the period ends.</li>
            <li>Renewal payments are not refunded. Cancel from your billing page before the renewal date to avoid being charged.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-12 mb-4">2. Founding lifetime deal</h2>
          <p>
            The founding lifetime deal is a one-time payment. You can ask for a full refund within 14 days of purchase. After a refund, your account moves back to the Free plan. After 14 days, lifetime purchases are not refundable.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-12 mb-4">3. How to request a refund</h2>
          <p>
            Email <strong>{SUPPORT_EMAIL}</strong> from the address on your account and tell us which plan you bought. We reply within 2 business days. Payments are processed by our payment partner, Dodo Payments, so approved refunds go back to your original payment method, and your bank may take 5 to 10 business days to show it.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-12 mb-4">4. Cancelling</h2>
          <p>
            You can cancel a subscription at any time from the billing page in your dashboard. Your plan stays active until the end of the period you&apos;ve paid for, then your account moves to the Free plan.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-12 mb-4">5. Contact us</h2>
          <p>
            If you have any questions about this policy, contact us at <strong>{SUPPORT_EMAIL}</strong>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
