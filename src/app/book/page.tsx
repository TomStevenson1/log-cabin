import { Metadata } from 'next';
import { Section } from '@/components/layout/section';
import { AvailabilityCalendar } from '@/components/booking/availability-calendar';
import { PricingCards } from '@/components/booking/pricing-cards';
import { BookingInquiryForm } from '@/components/booking/booking-inquiry-form';

export const metadata: Metadata = {
  title: 'Book',
  description: 'Check dates and send a direct booking inquiry for Palisade Retreat.'
};

export default function BookPage() {
  return (
    <Section className="pt-28 space-y-8">
      <div>
        <h1 className="text-4xl">Check Availability & Book Direct</h1>
        <p className="mt-2 text-muted-foreground">No payment required here—just send your details and we’ll confirm within 24 hours.</p>
      </div>
      <AvailabilityCalendar />
      <PricingCards />
      <BookingInquiryForm />
    </Section>
  );
}
