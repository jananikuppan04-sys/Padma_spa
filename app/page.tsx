import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Gem,
  HeartHandshake,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { services, studio } from "@/lib/studio";

const highlights = [
  { title: "Signature services", text: "Curated spa rituals, skin care, hair and beauty services.", href: "/services" },
  { title: "Bridal journey", text: "From consultation and trial to the wedding day.", href: "/bridal" },
  { title: "Client love", text: "Warm, personalised care from one dedicated artist.", href: "/about" },
  { title: "Bridal gallery", text: "Real Padma work, transformations and celebrations.", href: "/gallery" },
];

export default function HomePage() {
  const featured = services.filter((service) => service.featured).slice(0, 3);
  return (
    <>
      <section className="home-hero">
        <div className="shell home-hero-grid">
          <div className="home-hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> Padma Spa · Kanchipuram</span>
            <h1>Your bridal glow,<br />beautifully planned.</h1>
            <div className="gold-rule" />
            <p className="lead">Bridal artistry, skin rituals and salon care—personally created for every celebration.</p>
            <div className="hero-actions">
              <Link href="/bridal" className="button primary">Explore bridal <ArrowRight size={18} /></Link>
              <Link href="/book" className="button outline">Book a service</Link>
            </div>
            <div className="home-trust-cards">
              <div><Star fill="currentColor" /><span><strong>4.9/5</strong>Personal care</span></div>
              <div><CalendarDays /><span><strong>Book online</strong>See live availability</span></div>
            </div>
          </div>
          <div className="home-hero-photo">
            <Image src="/images/padma-bride.png" alt="Padma Spa bridal styling" fill sizes="(max-width: 900px) 100vw, 55vw" priority />
            <div className="hero-photo-overlay">
              <span>Padma signature bridal styling</span>
              <strong>Look &amp; feel beautiful.</strong>
            </div>
          </div>
          <div className="mobile-hero-actions">
            <Link href="/book"><CalendarDays /><span>Book now</span></Link>
            <Link href="/bridal"><Sparkles /><span>Bridal consult</span></Link>
            <a href={studio.phoneLink}><Phone /><span>Call studio</span></a>
          </div>
        </div>
      </section>

      <section className="home-category-strip">
        <div className="shell category-row">
          {[[Scissors, "Hair"], [Sparkles, "Skin"], [HeartHandshake, "Spa"], [Gem, "Bridal"]].map(([Icon, label]) => {
            const CategoryIcon = Icon as typeof Scissors;
            return <Link href="/services" key={String(label)}><span><CategoryIcon /></span>{String(label)}</Link>;
          })}
        </div>
      </section>

      <section className="section compact-section">
        <div className="shell">
          <div className="section-heading-row">
            <div><span className="eyebrow">Curated for you</span><h2>Rituals designed around you.</h2></div>
            <Link href="/services" className="text-link">View all services <ArrowRight size={16} /></Link>
          </div>
          <div className="editorial-grid">
            {featured.map((service, index) => (
              <article className="editorial-card" key={service.id}>
                <div className="editorial-image"><Image src="/images/padma-bride.png" alt="" fill sizes="360px" style={{ objectPosition: `${35 + index * 22}% ${30 + index * 12}%` }} /></div>
                <div><span>{service.category}</span><h3>{service.name}</h3><p>{service.description}</p><Link href={`/book?service=${service.id}`}>Book from ₹{service.price.toLocaleString("en-IN")} <ArrowRight size={14} /></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft compact-section">
        <div className="shell highlight-grid">
          {highlights.map((item, index) => (
            <Link className="highlight-card" href={item.href} key={item.title}>
              {index !== 2 && <div className="highlight-photo"><Image src="/images/padma-bride.png" alt="" fill sizes="280px" style={{ objectPosition: `${30 + index * 22}% ${35 + index * 10}%` }} /></div>}
              {index === 2 && <Star size={34} fill="var(--gold)" color="var(--gold)" />}
              <h3>{item.title}</h3><p>{item.text}</p><span>Discover more <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section compact-section">
        <div className="shell promise-panel">
          <div><span className="eyebrow">Why choose Padma?</span><h2>One artist. One calm, personal experience.</h2></div>
          <div className="promise-list">
            <span><ShieldCheck /> Hygiene first</span>
            <span><HeartHandshake /> Personalised care</span>
            <span><Gem /> Premium products</span>
            <span><CheckCircle2 /> Clear booking</span>
          </div>
        </div>
      </section>

      <section className="visit-band">
        <div className="shell visit-band-inner">
          <div><span className="eyebrow">Visit us</span><h2>Come in. Leave glowing.</h2><p><MapPin size={17} /> {studio.address}</p></div>
          <div><Link href="/book" className="button gold">Book an appointment</Link><a href={studio.phoneLink} className="button light"><Phone size={17} /> {studio.phone}</a></div>
        </div>
      </section>
    </>
  );
}
