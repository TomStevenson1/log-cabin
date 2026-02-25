import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { AvailabilityCalendar } from "@/components/booking/availability-calendar";
import { PricingCards } from "@/components/booking/pricing-cards";
import { BookingInquiryForm } from "@/components/booking/booking-inquiry-form";

export const metadata: Metadata = {
  title: "Book",
  description: "Check sample availability and send a booking inquiry for Palisade Retreat."
};

export default function BookPage() {
  return (
    <Section className="pt-32 space-y-8">
      <div>
        <h1 className="font-serif text-4xl">Book Your Stay</h1>
        <p className="mt-2 text-muted-foreground">Select dates, review rates, and send your inquiry in a minute.</p>
      </div>
      <AvailabilityCalendar />
      <PricingCards />
      <BookingInquiryForm />
    </Section>
  );
}
