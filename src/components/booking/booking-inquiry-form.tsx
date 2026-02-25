'use client';

import { FormEvent, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type FormState = { name: string; email: string; dates: string; guests: string; message: string };

const initialState: FormState = { name: '', email: '', dates: '', guests: '', message: '' };

export function BookingInquiryForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.name || !values.email || !values.dates || !values.guests) {
      toast.error('Please fill in all required fields.');
      return;
    }
    if (!values.email.includes('@')) {
      toast.error('Enter a valid email address.');
      return;
    }
    setSubmitted(true);
    toast.success('Inquiry sent! We\'ll reply within 24 hours.');
    setValues(initialState);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h3 className="mb-4 text-2xl">Booking Inquiry</h3>
      <form className="grid gap-4" onSubmit={onSubmit}>
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input id="name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="dates">Preferred dates *</Label>
            <Input id="dates" placeholder="e.g. Jul 12–15" value={values.dates} onChange={(e) => setValues({ ...values, dates: e.target.value })} />
          </div>
          <div>
            <Label htmlFor="guests">Guests *</Label>
            <Input id="guests" type="number" min={1} max={7} value={values.guests} onChange={(e) => setValues({ ...values, guests: e.target.value })} />
          </div>
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })} placeholder="Anything we should know about your stay?" />
        </div>
        <Button type="submit" className="w-fit">Send Inquiry</Button>
      </form>
      {submitted && <p className="mt-4 rounded-xl bg-primary/10 p-3 text-sm">Thanks! We received your request and we’ll reply within 24 hours with availability and a quote.</p>}
    </div>
  );
}
