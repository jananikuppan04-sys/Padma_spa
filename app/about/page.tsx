import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock3, Gem, HeartHandshake, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Star } from "lucide-react";
import { studio } from "@/lib/studio";

export const metadata: Metadata = { title: "About & Contact" };

export default function AboutPage() {
  return (
    <>
      <section className="section about-section">
        <div className="shell about-layout">
          <div className="about-main">
            <div className="about-hero"><div><span className="eyebrow">About Padma</span><h1>Care, craft and celebration—under one roof.</h1><p>At Padma, beauty is personal. Every appointment is handled directly by one artist who listens, plans and creates with care.</p><Link href="/book" className="button primary">Book an appointment</Link></div><div className="about-photo"><Image src="/images/padma-bride.png" alt="Padma Spa bridal artistry" fill priority sizes="520px" /></div></div>
            <div className="promise-row">{[[Sparkles,"Expert artistry"],[ShieldCheck,"Hygiene first"],[HeartHandshake,"Personalised care"],[Gem,"Premium products"]].map(([Icon,label]) => { const PromiseIcon = Icon as typeof Sparkles; return <div key={String(label)}><PromiseIcon /><span><strong>{String(label)}</strong><small>Thoughtful, careful service</small></span></div>; })}</div>
            <div className="artist-section"><div><span className="eyebrow">Meet your artist</span><h2>One dedicated artist for every service.</h2><p className="lead">Padma personally handles bridal makeup, hair, skin, Aari consultations and parlour services, so the owner always knows every customer and booking.</p></div><article className="artist-card"><div><Image src="/images/padma-bride.png" alt="Padma, owner and lead artist" fill sizes="250px" /></div><section><h3>Padma</h3><span>Owner &amp; Lead Artist</span><p>Personal consultation, bridal artistry and complete beauty care.</p><div className="stars">★★★★★</div></section></article></div>
            <div className="review-band"><h2>Loved by our clients</h2>{["The best decision for my bridal look.","Calm, friendly and very professional.","Padma understood exactly what I needed."].map((review) => <blockquote key={review}><Star fill="var(--gold)" /> {review}<strong>— Padma client</strong></blockquote>)}</div>
          </div>
          <aside className="visit-card"><span className="eyebrow">Visit us</span><h2>Padma Spa</h2><div className="map-placeholder"><MapPin /></div><p><MapPin /> {studio.address}</p><a href={studio.phoneLink}><Phone /> {studio.phone}</a><a href="https://wa.me/919543102039" target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp the studio</a><div className="hours-list"><h3><Clock3 /> Business hours</h3>{studio.hours.map((hours) => <span key={hours}>{hours}</span>)}</div><Link className="button gold full" href="/book">Book now</Link></aside>
        </div>
      </section>
    </>
  );
}
