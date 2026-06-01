import PublicLayout from '@/components/layout/PublicLayout';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <PublicLayout>
      <Hero />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
    </PublicLayout>
  );
}