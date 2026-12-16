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
  title: 'Live Event Management Offer: Save 25% | ZoikoStream',
  description:
    'Save 25% on the qualifying event management fee with ZoikoStream Live Events. Explore live event management solutions and discover the promotional offer.',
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
