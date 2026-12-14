import type { Metadata } from 'next';
import HeroSection from '@/components/holiday-sale/HeroSection';
import FeaturesSection from '@/components/holiday-sale/FeaturesSection';
import EstimatorSection from '@/components/holiday-sale/EstimatorSection';
import ComparisonSection from '@/components/holiday-sale/ComparisonSection';
import PricingSection from '@/components/holiday-sale/PricingSection';
import ScheduleSection from '@/components/holiday-sale/ScheduleSection';
import ScopeFormSection from '@/components/holiday-sale/ScopeFormSection';
import NewsletterSection from '@/components/black-friday/NewsletterSection';
import { poppins } from '@/components/holiday-sale/shared';

export const metadata: Metadata = {
  title: 'New Year 2027 Managed Live Events — 25% Off Management Fees | Zoiko Stream',
  description:
    'Kick off 2027 with broadcast-grade managed live events from Zoiko Stream. New clients save 25% on Zoiko-owned event management fees when booking by 14 Feb 2027.',
};

export default function HolidaySaleLandingPage() {
  return (
    <main className={`${poppins.variable} flex w-full flex-col overflow-hidden bg-[#05060d] font-inter`}>
      <HeroSection />
      <FeaturesSection />
      <EstimatorSection />
      <ComparisonSection />
      <PricingSection />
      <ScheduleSection />
      <ScopeFormSection />
      <NewsletterSection />
    </main>
  );
}
