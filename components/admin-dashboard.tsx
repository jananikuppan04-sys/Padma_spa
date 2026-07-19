"use client";

import {
  Ban,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  IndianRupee,
  LogOut,
  RefreshCw,
  Trash2,
  UserRoundCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  addBlockedDate,
  hasSupabase,
  listBlockedDates,
  listBookings,
  removeBlockedDate,
  updateBookingStatus,
} from "@/lib/booking-store";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type { BlockedDate, Booking, BookingStatus } from "@/lib/types";

const statusOptions: BookingStatus[] = [
  "pending",
  "confirmed",
  "checked_in",
  "in_service",
  "completed",
  "cancelled",
  "no_show",
];

export function AdminDashboard() {
  const router = useRouter();
  const configured = hasSupabase();
  const [ready, setReady] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [blockDate, setBlockDate] = useState("");
  const [blockReason, setBlockReason] = useState("Studio closed");
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError("");
    try {
      const [bookingRows, blockedRows] = await Promise.all([listBookings(), listBlockedDates()]);
      setBookings(bookingRows);
      setBlockedDates(blockedRows);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load dashboard data.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    async function verify() {
      if (configured) {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase!.auth.getSession();
        if (!data.session) {
          router.replace("/admin/login");
          return;
        }
      } else if (window.localStorage.getItem("padma-demo-admin") !== "true") {
        router.replace("/admin/login");
        return;
      }
      setReady(true);
      await load();
    }
    void verify();
  }, [configured, load, router]);

  useEffect(() => {
    const handler = () => void load();
    window.addEventListener("padma-store-change", handler);
    return () => window.removeEventListener("padma-store-change", handler);
  }, [load]);

  const stats = useMemo(() => {
    const active = bookings.filter((booking) => !["cancelled", "completed", "no_show"].includes(booking.status));
    return {
      total: active.length,
      confirmed: active.filter((booking) => booking.status === "confirmed").length,
      completed: bookings.filter((booking) => booking.status === "completed").length,
      revenue: bookings.filter((booking) => booking.status === "completed").reduce((sum, booking) => sum + booking.total, 0),
    };
  }, [bookings]);

  async function changeStatus(id: string, status: BookingStatus) {
    try {
      await updateBookingStatus(id, status);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to update booking.");
    }
  }

  async function blockDay(event: FormEvent) {
    event.preventDefault();
    if (!blockDate) return;
    try {
      await addBlockedDate({ date: blockDate, reason: blockReason });
      setBlockDate("");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to block date.");
    }
  }

  async function unblock(id: string) {
    await removeBlockedDate(id);
    await load();
  }

  async function logout() {
    if (configured) await getSupabaseBrowserClient()!.auth.signOut();
    else window.localStorage.removeItem("padma-demo-admin");
    router.push("/admin/login");
  }

  if (!ready) return <div className="card">Checking owner access…</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-heading">
        <div><span className="eyebrow">Owner dashboard</span><h1>Good day, Padma.</h1><p className="lead">Bookings are automatically reflected here after a customer confirms a slot.</p></div>
        <div className="admin-actions"><button type="button" className="button outline" onClick={() => void load()}><RefreshCw size={17} className={refreshing ? "spin" : ""} /> Refresh</button><button type="button" className="button primary" onClick={logout}><LogOut size={17} /> Sign out</button></div>
      </div>
      {!configured && <div className="info-box"><strong>Demo mode:</strong> data is saved in this browser. Connect Supabase for real customers and multi-device owner access.</div>}
      {error && <div className="error-box">{error}</div>}

      <div className="admin-stats">
        <article className="stat-card"><CalendarCheck /><span>Active bookings</span><strong>{stats.total}</strong></article>
        <article className="stat-card"><CheckCircle2 /><span>Confirmed</span><strong>{stats.confirmed}</strong></article>
        <article className="stat-card"><UserRoundCheck /><span>Completed</span><strong>{stats.completed}</strong></article>
        <article className="stat-card"><IndianRupee /><span>Completed value</span><strong>₹{stats.revenue.toLocaleString("en-IN")}</strong></article>
      </div>

      <div className="admin-grid">
        <section className="card admin-bookings">
          <div className="panel-heading"><div><span className="eyebrow">Appointments</span><h2>Booking monitor</h2></div><CalendarDays /></div>
          {bookings.length === 0 ? <div className="empty-state">No bookings yet. New customer bookings will appear here.</div> : (
            <div className="booking-table-wrap">
              <table className="booking-table">
                <thead><tr><th>Customer</th><th>Appointment</th><th>Artist</th><th>Value</th><th>Status</th></tr></thead>
                <tbody>{bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td><strong>{booking.customerName}</strong><small>{booking.reference}<br />{booking.phone}</small></td>
                    <td><strong>{booking.serviceName}</strong><small>{booking.date} · {booking.time}<br />{booking.duration} min</small></td>
                    <td>{booking.staffName}</td>
                    <td>₹{booking.total.toLocaleString("en-IN")}<small>Deposit ₹{booking.deposit.toLocaleString("en-IN")}</small></td>
                    <td><select className={`status-select status-${booking.status}`} value={booking.status} onChange={(event) => void changeStatus(booking.id, event.target.value as BookingStatus)}>{statusOptions.map((status) => <option value={status} key={status}>{status.replace("_", " ")}</option>)}</select></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="admin-side">
          <section className="card">
            <div className="panel-heading"><div><span className="eyebrow">Availability</span><h3>Block a date</h3></div><Ban /></div>
            <p className="muted">Customers cannot choose a blocked date. Remove it to reopen the day.</p>
            <form onSubmit={blockDay} className="block-form">
              <div className="form-field"><label htmlFor="block-date">Date</label><input id="block-date" type="date" min={new Date().toISOString().slice(0, 10)} value={blockDate} onChange={(event) => setBlockDate(event.target.value)} required /></div>
              <div className="form-field"><label htmlFor="block-reason">Reason</label><input id="block-reason" value={blockReason} onChange={(event) => setBlockReason(event.target.value)} required /></div>
              <button className="button primary full">Block date</button>
            </form>
            <div className="blocked-list">
              {blockedDates.map((item) => <div className="blocked-item" key={item.id}><span><strong>{item.date}</strong><small>{item.reason}</small></span><button type="button" aria-label={`Remove ${item.date}`} onClick={() => void unblock(item.id)}><Trash2 size={16} /></button></div>)}
              {blockedDates.length === 0 && <p className="muted">No future dates are blocked.</p>}
            </div>
          </section>
          <section className="card"><div className="panel-heading"><div><span className="eyebrow">Weekly hours</span><h3>Published schedule</h3></div><Clock3 /></div><p>Mon–Wed: 9 AM–6 PM</p><p>Thu–Fri: 9 AM–8 PM</p><p>Sat–Sun: 9 AM–6 PM</p><div className="success-box">Recurring hours create available slots automatically. Use blocked dates only for holidays, leave or special events.</div></section>
        </aside>
      </div>
    </div>
  );
}
