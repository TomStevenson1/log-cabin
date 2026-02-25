'use client';

import { useState } from 'react';
import { DateRange, DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

export function AvailabilityCalendar() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <h3 className="mb-3 text-xl">Availability Calendar</h3>
      <DayPicker mode="range" selected={range} onSelect={setRange} className="text-sm" disabled={{ before: new Date() }} />
    </div>
  );
}
