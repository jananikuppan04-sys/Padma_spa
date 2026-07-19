import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking-flow";

export const metadata: Metadata = { title: "Book an Appointment" };

export default function BookingPage() {
  return (
    <section className="section booking-page">
      <div className="shell">
        <div className="booking-page-heading"><span className="eyebrow">Online appointment</span><h1>Plan your visit.</h1><p>Choose a service, confirm Padma as your artist, then reserve an available date and time.</p></div>
        <Suspense fallback={<div className="card">Loading booking options…</div>}><BookingFlow /></Suspense>
      </div>
    </section>
  );
}
