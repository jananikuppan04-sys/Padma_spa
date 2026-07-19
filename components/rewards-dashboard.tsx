"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Check, Gift, Heart, MapPin, Sparkles, Star, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { listBookings } from "@/lib/booking-store";
import type { Booking } from "@/lib/types";

export function RewardsDashboard() {
  const [upcoming, setUpcoming] = useState<Booking | null>(null);
  useEffect(() => { listBookings().then((rows) => setUpcoming(rows.find((row) => !["completed","cancelled","no_show"].includes(row.status)) ?? null)).catch(() => undefined); }, []);
  return (
    <div className="rewards-layout">
      <aside className="profile-menu"><span><Gift /> Rewards &amp; Profile</span><span><CalendarDays /> Appointments</span><span><Check /> Bridal checklist</span><span><Heart /> Saved looks</span><span><UserRound /> Profile details</span><Link href="/admin/login">Owner login</Link></aside>
      <div className="rewards-content">
        <div className="rewards-heading"><div><span className="eyebrow">Glow rewards</span><h1>Your Padma glow journey.</h1></div><Sparkles /></div>
        <div className="rewards-top-grid">
          <article className="points-card"><span>Glow points</span><strong>1,240 <small>points</small></strong><p>760 points to your next reward</p><div className="points-track"><span /></div><div><small>0</small><small>2,000</small></div></article>
          <article className="upcoming-card"><span className="eyebrow">Upcoming appointment</span>{upcoming ? <><h3>{upcoming.serviceName}</h3><p>{upcoming.date} · {upcoming.time}</p><p><MapPin /> Padma Spa, Kanchipuram</p><Link className="button outline small" href="/book">Reschedule</Link></> : <><h3>No appointment booked</h3><p>Choose your next ritual and earn Glow Points.</p><Link className="button primary small" href="/book">Book now</Link></>}</article>
        </div>
        <div className="rewards-grid">
          <article className="journey-progress"><div><span className="eyebrow">Your bridal journey</span><strong>75% complete</strong></div><div className="journey-dots">{[1,2,3,4,5].map((step) => <span className={step < 5 ? "done" : ""} key={step}>{step < 5 ? <Check /> : step}</span>)}</div><h3>Next up: Trial makeup</h3><p>Book your trial to perfect your bridal look.</p><Link className="button primary small" href="/book?service=bridal-trial">Book now</Link></article>
          <article className="recommendations"><div><span className="eyebrow">Chosen for your glow goals</span><Link href="/services">View all</Link></div><div>{["Glow facial","Hair spa","Bridal trial"].map((name,index) => <div key={name}><div><Image src="/images/padma-bride.png" alt="" fill sizes="130px" style={{ objectPosition: `${30 + index * 25}% ${30 + index * 18}%` }} /></div><h3>{name}</h3><span>By Padma</span></div>)}</div></article>
        </div>
        <div className="reward-coupons"><article><Gift /><strong>₹500 OFF</strong><span>on services</span></article><article><Star /><strong>₹300 OFF</strong><span>on bridal trials</span></article><article><Heart /><strong>Refer a friend</strong><span>Both earn Glow Points</span></article></div>
      </div>
    </div>
  );
}
