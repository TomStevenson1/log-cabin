"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  dates: z.string().min(4, "Please add preferred dates."),
  guests: z.string().min(1, "Please add guest count."),
  message: z.string().min(8, "Please add a short message.")
});

type FormValues = z.infer<typeof schema>;

export function BookingInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
    toast.success("Inquiry sent", { description: `Thanks ${data.name}, we'll reply within 24 hours.` });
    reset();
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h3 className="font-serif text-2xl">Booking Inquiry</h3>
      <p className="mt-1 text-sm text-muted-foreground">No payment required—just send your details and we’ll confirm availability.</p>
      {submitted && <div className="mt-4 rounded-xl bg-green-100 p-3 text-sm text-green-900">Success! We’ll reply within 24 hours with next steps.</div>}
      <form className="mt-4 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...register("name")} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="dates">Preferred Dates</Label>
            <Input id="dates" placeholder="Aug 9–12" {...register("dates")} />
            {errors.dates && <p className="mt-1 text-sm text-red-600">{errors.dates.message}</p>}
          </div>
          <div>
            <Label htmlFor="guests">Guests</Label>
            <Input id="guests" placeholder="4" {...register("guests")} />
            {errors.guests && <p className="mt-1 text-sm text-red-600">{errors.guests.message}</p>}
          </div>
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Tell us about your trip plans" {...register("message")} />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
        </div>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send Inquiry"}</Button>
      </form>
    </div>
  );
}
