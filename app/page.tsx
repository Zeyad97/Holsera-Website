import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import UseCases from '@/components/UseCases';
import Trust from '@/components/Trust';
import HolyKorp from '@/components/HolyKorp';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <UseCases />
      <Trust />
      <HolyKorp />
      <CTA />
    </main>
  );
}
