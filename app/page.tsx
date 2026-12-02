import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BeforeAfter from '@/components/BeforeAfter';
import HowItWorks from '@/components/HowItWorks';
import AiDigest from '@/components/AiDigest';
import FixCheck from '@/components/FixCheck';
import Features from '@/components/Features';
import Comparison from '@/components/Comparison';
import WorksEverywhere from '@/components/WorksEverywhere';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import Waitlist from '@/components/Waitlist';
import Footer from '@/components/Footer';

// Order follows the visitor's questions: what is it -> what do I get -> how does it work ->
// what arrives each week -> how do I know it helped -> what else -> vs. what I use -> cost -> doubts.
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BeforeAfter />
        <HowItWorks />
        <AiDigest />
        <FixCheck />
        <Features />
        <Comparison />
        <WorksEverywhere />
        <Pricing />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
