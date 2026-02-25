"use client";

import { useState } from "react";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export function AvailabilityCalendar() {
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <h3 className="mb-2 font-serif text-2xl">Availability Calendar</h3>
      <DayPicker mode="range" selected={range} onSelect={setRange} disabled={{ before: new Date() }} className="text-sm" />
      <p className="mt-3 text-sm text-muted-foreground">Select your preferred stay window for the inquiry form.</p>
    </div>
  );
}
