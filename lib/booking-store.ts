"use client";

import { services, staff } from "./studio";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "./supabase";
import type { BlockedDate, Booking, BookingStatus } from "./types";

const BOOKINGS_KEY = "padma-demo-bookings";
const BLOCKED_KEY = "padma-demo-blocked-dates";

const today = new Date();
const sampleDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2)
  .toISOString()
  .slice(0, 10);

const sampleBookings: Booking[] = [
  {
    id: "sample-1",
    reference: "PAD-1042",
    customerName: "Ananya R.",
    phone: "+91 98765 43210",
    email: "ananya@example.com",
    serviceId: "bridal-trial",
    serviceName: "Bridal Makeup Trial",
    staffId: "padma-owner",
    staffName: "Padma",
    date: sampleDate,
    time: "10:30 AM",
    duration: 90,
    total: 2500,
    deposit: 750,
    status: "confirmed",
    notes: "Wedding saree is teal blue with antique-gold jewellery.",
    createdAt: new Date().toISOString(),
  },
];

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) {
    window.localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("padma-store-change"));
}

function bookingReference() {
  return `PAD-${Math.floor(1000 + Math.random() * 9000)}`;
}

export type NewBookingInput = {
  customerName: string;
  phone: string;
  email: string;
  serviceId: string;
  staffId: string;
  date: string;
  time: string;
  notes?: string;
};

export type BusySlot = { staffId: string; date: string; time: string; duration: number };

function timeToMinutes(time: string) {
  const [clock, period] = time.split(" ");
  const [hours, minutes] = clock.split(":").map(Number);
  return (hours % 12) * 60 + minutes + (period === "PM" ? 720 : 0);
}

export async function createBooking(input: NewBookingInput): Promise<Booking> {
  const service = services.find((item) => item.id === input.serviceId)!;
  const artist = staff.find((item) => item.id === input.staffId)!;
  const supabase = getSupabaseBrowserClient();

  if (supabase) {
    const { data, error } = await supabase.rpc("create_booking", {
      p_customer_name: input.customerName,
      p_phone: input.phone,
      p_email: input.email,
      p_service_code: input.serviceId,
      p_staff_code: input.staffId,
      p_starts_at: toIndiaIso(input.date, input.time),
      p_notes: input.notes ?? "",
    });
    if (error) throw new Error(error.message);
    const result = Array.isArray(data) ? data[0] : data;
    return mapDatabaseBooking(result);
  }

  const booking: Booking = {
    id: crypto.randomUUID(),
    reference: bookingReference(),
    customerName: input.customerName,
    phone: input.phone,
    email: input.email,
    serviceId: service.id,
    serviceName: service.name,
    staffId: artist.id,
    staffName: artist.name,
    date: input.date,
    time: input.time,
    duration: service.duration,
    total: service.price,
    deposit: Math.round(service.price * 0.3),
    status: "confirmed",
    notes: input.notes,
    createdAt: new Date().toISOString(),
  };
  const bookings = readLocal<Booking[]>(BOOKINGS_KEY, sampleBookings);
  const start = timeToMinutes(booking.time);
  const end = start + booking.duration;
  const collision = bookings.some((item) => {
    const itemStart = timeToMinutes(item.time);
    const itemEnd = itemStart + item.duration;
    return item.staffId === booking.staffId && item.date === booking.date &&
      !["cancelled", "completed", "no_show"].includes(item.status) && start < itemEnd && end > itemStart;
  });
  if (collision) throw new Error("Padma is already booked during that time. Please choose another slot.");
  writeLocal(BOOKINGS_KEY, [...bookings, booking]);
  return booking;
}

export async function listBookings(): Promise<Booking[]> {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, services(code,name,duration_minutes,price), staff(code,name)")
      .order("starts_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []).map(mapDatabaseBooking);
  }
  return readLocal<Booking[]>(BOOKINGS_KEY, sampleBookings);
}

export async function listBusySlots(): Promise<BusySlot[]> {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const from = new Date();
    const to = new Date();
    to.setDate(to.getDate() + 180);
    const { data, error } = await supabase.rpc("get_busy_slots", {
      p_from: from.toISOString().slice(0, 10),
      p_to: to.toISOString().slice(0, 10),
    });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row: Record<string, unknown>) => {
      const startsAt = new Date(String(row.starts_at));
      return {
        staffId: String(row.staff_code),
        date: startsAt.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
        time: startsAt.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }),
        duration: Math.max(15, Math.round((new Date(String(row.ends_at)).getTime() - startsAt.getTime()) / 60000)),
      };
    });
  }
  return readLocal<Booking[]>(BOOKINGS_KEY, sampleBookings)
    .filter((booking) => !["cancelled", "completed", "no_show"].includes(booking.status))
    .map((booking) => ({ staffId: booking.staffId, date: booking.date, time: booking.time, duration: booking.duration }));
}

export async function updateBookingStatus(id: string, status: BookingStatus) {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const bookings = readLocal<Booking[]>(BOOKINGS_KEY, sampleBookings).map((booking) =>
    booking.id === id ? { ...booking, status } : booking,
  );
  writeLocal(BOOKINGS_KEY, bookings);
}

export async function listBlockedDates(): Promise<BlockedDate[]> {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("blocked_dates")
      .select("id,date,reason,staff_id")
      .order("date");
    if (error) throw new Error(error.message);
    return (data ?? []).map((item) => ({
      id: item.id,
      date: item.date,
      reason: item.reason,
      staffId: item.staff_id ?? undefined,
    }));
  }
  return readLocal<BlockedDate[]>(BLOCKED_KEY, []);
}

export async function addBlockedDate(input: Omit<BlockedDate, "id">) {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const { error } = await supabase.from("blocked_dates").insert({
      date: input.date,
      reason: input.reason,
      staff_id: input.staffId || null,
    });
    if (error) throw new Error(error.message);
    return;
  }
  const dates = readLocal<BlockedDate[]>(BLOCKED_KEY, []);
  writeLocal(BLOCKED_KEY, [...dates, { ...input, id: crypto.randomUUID() }]);
}

export async function removeBlockedDate(id: string) {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    const { error } = await supabase.from("blocked_dates").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  writeLocal(
    BLOCKED_KEY,
    readLocal<BlockedDate[]>(BLOCKED_KEY, []).filter((date) => date.id !== id),
  );
}

export function hasSupabase() {
  return isSupabaseConfigured;
}

function toIndiaIso(date: string, time: string) {
  const [clock, period] = time.split(" ");
  const [hourText, minute] = clock.split(":");
  let hour = Number(hourText) % 12;
  if (period === "PM") hour += 12;
  return `${date}T${String(hour).padStart(2, "0")}:${minute}:00+05:30`;
}

function mapDatabaseBooking(row: Record<string, unknown>): Booking {
  const service = (row.services ?? {}) as Record<string, unknown>;
  const artist = (row.staff ?? {}) as Record<string, unknown>;
  const startsAt = new Date(String(row.starts_at));
  const time = startsAt.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
  const date = startsAt.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return {
    id: String(row.id),
    reference: String(row.reference),
    customerName: String(row.customer_name),
    phone: String(row.phone),
    email: String(row.email ?? ""),
    serviceId: String(service.code ?? row.service_code ?? row.service_id),
    serviceName: String(service.name ?? row.service_name ?? "Service"),
    staffId: String(artist.code ?? row.staff_code ?? row.staff_id),
    staffName: String(artist.name ?? row.staff_name ?? "Padma"),
    date,
    time,
    duration: Number(service.duration_minutes ?? row.duration_minutes ?? 60),
    total: Number(row.total_amount ?? service.price ?? row.price ?? 0),
    deposit: Number(row.deposit_amount ?? 0),
    status: String(row.status) as BookingStatus,
    notes: row.notes ? String(row.notes) : undefined,
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}
