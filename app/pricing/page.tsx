import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Pricing from '@/components/Pricing';
import { Metadata } from 'next';
import PricingFaq from './PricingFaq';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Reacly pricing: a free plan with a real AI audit, Starter at $9/month for every fix every week, or $49 once for the first 50 founders.',
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <Pricing />
        <PricingFaq />
      </main>
      <Footer />
    </>
  );
}
