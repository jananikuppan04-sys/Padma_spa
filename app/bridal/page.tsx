import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Gem, HeartHandshake, MessageCircle, Sparkles } from "lucide-react";
import { bridalPackages } from "@/lib/studio";

export const metadata: Metadata = { title: "Bridal" };

const journey = [
  [MessageCircle, "Consultation"],
  [HeartHandshake, "Trial"],
  [Sparkles, "Rituals"],
  [Gem, "Wedding day"],
] as const;

export default function BridalPage() {
  return (
    <>
      <section className="bridal-hero">
        <div className="shell bridal-hero-grid">
          <div className="bridal-hero-copy"><span className="eyebrow">Padma Bridal</span><h1>Every bridal chapter,<br />thoughtfully styled.</h1><p>Personalised beauty rituals for your most meaningful moments—crafted with care, tradition and expertise.</p></div>
          <div className="bridal-hero-image"><Image src="/images/padma-bride.png" alt="Padma signature bride" fill priority sizes="(max-width: 800px) 100vw, 52vw" /></div>
          <div className="journey-card"><h3>Your bridal journey</h3><div className="journey-line">{journey.map(([Icon, label], index) => <div key={label}><span className={index === 0 ? "active" : ""}><Icon /></span><small>{label}</small></div>)}</div></div>
        </div>
      </section>

      <section className="section compact-section bridal-package-section">
        <div className="shell">
          <div className="section-heading-row"><div><span className="eyebrow">Explore packages</span><h2>Choose your bridal experience.</h2></div><span className="muted">All services by Padma</span></div>
          <div className="package-grid">
            {bridalPackages.map((pkg, index) => (
              <article className={index === 1 ? "package-card featured" : "package-card"} key={pkg.name}>
                {index === 1 && <span className="package-ribbon">Most loved</span>}
                <Sparkles className="package-icon" /><h3>{pkg.name}</h3><p>{pkg.description}</p>
                <span className="starting">Starting from</span><strong className="package-price">₹{pkg.price.toLocaleString("en-IN")}</strong>
                <ul>{pkg.features.map((feature) => <li key={feature}><Check /> {feature}</li>)}</ul>
                <Link className="button primary full" href="/book?service=bridal-trial">Choose package</Link>
              </article>
            ))}
            <article className="package-card custom-package"><h3>Create your own bridal plan</h3><p>Handpick the services you love and Padma will design a plan around your celebration.</p><ul><li><Check /> Choose your services</li><li><Check /> Tailored to your needs</li><li><Check /> Direct expert guidance</li></ul><Link className="button gold full" href="/book?service=bridal-trial">Start a consultation <ChevronRight /></Link></article>
          </div>
        </div>
      </section>

      <section className="section soft compact-section">
        <div className="shell bridal-story-grid">
          <div><span className="eyebrow">Beautifully planned</span><h2>Your timeline, made simple.</h2><div className="timeline-list">{["90–60 days before · Consultation & skin assessment", "45–30 days before · Trial and finalise looks", "15–7 days before · Skin, hair and final prep", "Wedding day · Calm, complete styling"].map((item, index) => <div key={item}><b>0{index + 1}</b><span>{item}</span></div>)}</div></div>
          <div className="bridal-story-image"><Image src="/images/padma-bride.png" alt="Padma bridal appointment" fill sizes="480px" /></div>
          <div className="testimonial-panel"><span>“</span><blockquote>Padma made me feel calm and confident. Every detail felt personal and thoughtfully planned.</blockquote><strong>— A Padma bride</strong><div className="stars">★★★★★</div></div>
        </div>
      </section>
    </>
  );
}
