"use client";

import Image from "next/image";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, LockKeyhole, Sparkles, UserRound } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { createBooking, listBlockedDates, listBusySlots, type BusySlot } from "@/lib/booking-store";
import { services, staff, timeSlots } from "@/lib/studio";
import type { BlockedDate, Booking } from "@/lib/types";

type Details = { customerName: string; phone: string; email: string; notes: string };
const emptyDetails: Details = { customerName: "", phone: "", email: "", notes: "" };

export function BookingFlow() {
  const params = useSearchParams();
  const initialService = params.get("service");
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(
    services.some((service) => service.id === initialService) ? initialService! : services[0].id,
  );
  const [staffId, setStaffId] = useState(staff[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [busySlots, setBusySlots] = useState<BusySlot[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  useEffect(() => {
    Promise.all([listBusySlots().catch(() => []), listBlockedDates().catch(() => [])]).then(
      ([busyRows, blockedRows]) => {
        setBusySlots(busyRows);
        setBlockedDates(blockedRows);
      },
    );
  }, []);

  const service = services.find((item) => item.id === serviceId)!;
  const eligibleStaff = staff.filter((artist) => artist.services.includes(serviceId));
  const artist = staff.find((item) => item.id === staffId) ?? eligibleStaff[0];
  const deposit = Math.round(service.price * 0.3);
  const minDate = new Date().toISOString().slice(0, 10);
  const dateBlocked = blockedDates.some(
    (item) => item.date === date && (!item.staffId || item.staffId === artist.id),
  );
  const timeToMinutes = (slot: string) => {
    const [clock, period] = slot.split(" ");
    const [hours, minutes] = clock.split(":").map(Number);
    return (hours % 12) * 60 + minutes + (period === "PM" ? 720 : 0);
  };
  const selectedDay = date ? new Date(`${date}T12:00:00`).getDay() : 0;
  const closingTime = selectedDay === 4 || selectedDay === 5 ? 20 * 60 : 18 * 60;
  const availableTimes = timeSlots.filter(
    (slot) => {
      const start = timeToMinutes(slot);
      const end = start + service.duration;
      if (end > closingTime) return false;
      return !busySlots.some((booking) => {
        const busyStart = timeToMinutes(booking.time);
        const busyEnd = busyStart + booking.duration;
        return booking.date === date && booking.staffId === artist.id && start < busyEnd && end > busyStart;
      });
    },
  );

  function selectService(nextServiceId: string) {
    setServiceId(nextServiceId);
    const nextStaff = staff.filter((item) => item.services.includes(nextServiceId));
    if (!nextStaff.some((item) => item.id === staffId)) setStaffId(nextStaff[0]?.id ?? staff[0].id);
    setTime("");
  }

  function selectStaff(nextStaffId: string) {
    setStaffId(nextStaffId);
    setTime("");
  }

  function selectDate(nextDate: string) {
    setDate(nextDate);
    setTime("");
  }

  const canContinue =
    (step === 1 && Boolean(serviceId)) ||
    (step === 2 && Boolean(staffId)) ||
    (step === 3 && Boolean(date && time) && !dateBlocked) ||
    (step === 4 && Boolean(details.customerName && details.phone));

  async function submitBooking() {
    setError("");
    setLoading(true);
    try {
      const booking = await createBooking({
        ...details,
        serviceId,
        staffId: artist.id,
        date,
        time,
      });
      setConfirmed(booking);
      setStep(5);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to create the booking.");
    } finally {
      setLoading(false);
    }
  }

  if (confirmed) {
    return (
      <div className="booking-success card">
        <div className="success-mark"><Check size={34} /></div>
        <span className="eyebrow">Appointment confirmed</span>
        <h2>Thank you, {confirmed.customerName}.</h2>
        <p className="lead">Your booking is confirmed and now visible in Padma’s owner dashboard.</p>
        <div className="summary-list">
          <p><strong>Reference</strong><span>{confirmed.reference}</span></p>
          <p><strong>Service</strong><span>{confirmed.serviceName}</span></p>
          <p><strong>Artist</strong><span>{confirmed.staffName}</span></p>
          <p><strong>Date &amp; time</strong><span>{confirmed.date} · {confirmed.time}</span></p>
          <p><strong>Estimated deposit</strong><span>₹{confirmed.deposit.toLocaleString("en-IN")}</span></p>
        </div>
        <div className="info-box">The studio will call or WhatsApp you if any final confirmation is needed.</div>
        <a className="button primary full" href={`https://wa.me/919543102039?text=${encodeURIComponent(`Hello Padma Spa, my booking reference is ${confirmed.reference}.`)}`} target="_blank" rel="noreferrer">
          Message Padma Spa on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="booking-layout">
      <div className="booking-main card">
        <div className="stepper" aria-label="Booking progress">
          {["Service", "Artist", "Date & time", "Details", "Confirm"].map((label, index) => (
            <div className={step >= index + 1 ? "step active" : "step"} key={label}>
              <span>{step > index + 1 ? <Check size={14} /> : index + 1}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <span className="eyebrow">Step 1</span><h2>Choose a service.</h2>
            <div className="selection-grid">
              {services.map((item) => (
                <button className={serviceId === item.id ? "selection active" : "selection"} type="button" key={item.id} onClick={() => selectService(item.id)}>
                  <span><strong>{item.name}</strong><small>{item.category} · {item.duration} min</small></span>
                  <b>₹{item.price.toLocaleString("en-IN")}</b>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <span className="eyebrow">Step 2</span><h2>Your artist.</h2>
            <p className="lead">Padma personally handles every appointment, giving you one consistent point of care.</p>
            <div className="selection-grid artist-selection-grid">
              {eligibleStaff.map((item) => (
                <button className={staffId === item.id ? "selection active" : "selection"} type="button" key={item.id} onClick={() => selectStaff(item.id)}>
                  <span className="staff-photo"><Image src="/images/padma-bride.png" alt="Padma" fill sizes="72px" /></span>
                  <span><strong>{item.name}</strong><small>{item.role}</small><em>Selected for all services</em></span><Check />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <span className="eyebrow">Step 3</span><h2>Select date and time.</h2>
            <div className="date-time-grid">
              <div className="form-field">
                <label htmlFor="booking-date">Appointment date</label>
                <input id="booking-date" type="date" min={minDate} value={date} onChange={(event) => selectDate(event.target.value)} />
                {dateBlocked && <div className="error-box">The studio or selected artist is unavailable on this date.</div>}
              </div>
              <div>
                <label className="field-label">Available times</label>
                {!date ? <p className="muted">Choose a date to view time slots.</p> : !dateBlocked && (
                  <div className="time-grid">
                    {availableTimes.map((slot) => <button type="button" className={time === slot ? "time-slot active" : "time-slot"} key={slot} onClick={() => setTime(slot)}>{slot}</button>)}
                  </div>
                )}
                {date && !dateBlocked && availableTimes.length === 0 && <div className="error-box">Padma has no available slots on this date. Please choose another day.</div>}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <span className="eyebrow">Step 4</span><h2>Your details.</h2>
            <div className="form-grid">
              <div className="form-field"><label htmlFor="name">Full name</label><input id="name" value={details.customerName} onChange={(e) => setDetails({ ...details, customerName: e.target.value })} placeholder="Your name" /></div>
              <div className="form-field"><label htmlFor="phone">Phone number</label><input id="phone" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} placeholder="+91" /></div>
              <div className="form-field"><label htmlFor="email">Email (optional)</label><input id="email" type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} placeholder="you@example.com" /></div>
              <div className="form-field"><label htmlFor="notes">Event or style notes</label><textarea id="notes" value={details.notes} onChange={(e) => setDetails({ ...details, notes: e.target.value })} placeholder="Outfit colour, event type, allergies..." /></div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <span className="eyebrow">Final step</span><h2>Review and reserve.</h2>
            <p className="lead">Your selected slot will be blocked automatically after confirmation.</p>
            <div className="review-card"><span><Sparkles /><strong>{service.name}</strong></span><span><UserRound /><strong>With Padma</strong></span><span><CalendarDays /><strong>{date}</strong></span><span><Clock3 /><strong>{time}</strong></span></div>
            <div className="info-box"><LockKeyhole size={17} /> Online payment can be connected after Razorpay verification. This version records the estimated 30% deposit for collection by the studio.</div>
          </div>
        )}

        {error && <div className="error-box" style={{ marginTop: 18 }}>{error}</div>}
        <div className="booking-controls">
          <button type="button" className="button outline" disabled={step === 1 || loading} onClick={() => setStep((value) => value - 1)}><ChevronLeft size={17} /> Back</button>
          {step < 5 ? (
            <button type="button" className="button primary" disabled={!canContinue} onClick={() => setStep((value) => value + 1)}>Continue <ChevronRight size={17} /></button>
          ) : (
            <button type="button" className="button primary" disabled={loading} onClick={submitBooking}>{loading ? "Creating booking..." : "Confirm appointment"}</button>
          )}
        </div>
      </div>

      <aside className="booking-summary card">
        <span className="eyebrow">Booking summary</span>
        <div className="summary-photo"><Image src="/images/padma-bride.png" alt="Selected Padma service" fill sizes="280px" /></div>
        <h3>{service.name}</h3>
        <div className="summary-list">
          <p><strong><UserRound size={15} /> Artist</strong><span>{artist.name}</span></p>
          <p><strong><CalendarDays size={15} /> Date</strong><span>{date || "Not selected"}</span></p>
          <p><strong><Clock3 size={15} /> Time</strong><span>{time || "Not selected"}</span></p>
          <p><strong>Duration</strong><span>{service.duration} min</span></p>
          <p><strong>Service price</strong><span>₹{service.price.toLocaleString("en-IN")}</span></p>
          <p className="total"><strong>Estimated deposit</strong><span>₹{deposit.toLocaleString("en-IN")}</span></p>
        </div>
      </aside>
    </div>
  );
}
