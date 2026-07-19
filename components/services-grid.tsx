"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Clock3, Heart, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { services } from "@/lib/studio";

export function ServicesGrid() {
  const categories = ["All", ...Array.from(new Set(services.map((service) => service.category)))];
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(services[0].id);
  const visible = useMemo(() => services.filter((service) =>
    (active === "All" || service.category === active) &&
    `${service.name} ${service.category}`.toLowerCase().includes(query.toLowerCase())), [active, query]);
  const chosen = services.find((service) => service.id === selected)!;

  return (
    <div className="service-catalog-layout">
      <div>
        <label className="service-search"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search services" /><SlidersHorizontal /></label>
        <div className="chip-row" aria-label="Service categories">
          {categories.map((category) => <button type="button" key={category} className={active === category ? "chip active" : "chip"} onClick={() => setActive(category)}>{category}</button>)}
        </div>
        <div className="service-list-grid">
          {visible.map((service, index) => (
            <article className={selected === service.id ? "service-visual-card selected" : "service-visual-card"} key={service.id}>
              <div className="service-card-image"><Image src="/images/padma-bride.png" alt="" fill sizes="320px" style={{ objectPosition: `${30 + (index % 3) * 23}% ${30 + (index % 2) * 30}%` }} /></div>
              <button className="heart-button" type="button" aria-label={`Save ${service.name}`}><Heart /></button>
              <div className="service-card-copy">
                <span>{service.category}</span><h3>{service.name}</h3>
                <div className="service-line"><Clock3 /> {service.duration} min <strong>₹{service.price.toLocaleString("en-IN")}</strong></div>
                <p>{service.description}</p>
                <div className="service-card-actions"><button type="button" className="button outline small" onClick={() => setSelected(service.id)}>{selected === service.id ? <><Check /> Selected</> : "Select"}</button><Link href={`/book?service=${service.id}`} className="button primary small">Book</Link></div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <aside className="build-visit-card">
        <span className="eyebrow">Build your visit</span><h2>Your selection</h2>
        <div className="build-selection"><div className="mini-service-image"><Image src="/images/padma-bride.png" alt="" fill sizes="70px" /></div><span><strong>{chosen.name}</strong><small><Clock3 /> {chosen.duration} min</small><b>₹{chosen.price.toLocaleString("en-IN")}</b></span><X /></div>
        <div className="build-total"><span>Total</span><strong>₹{chosen.price.toLocaleString("en-IN")}</strong></div>
        <Link className="button gold full" href={`/book?service=${chosen.id}`}>Book with Padma</Link>
        <p className="mini-note">One selected service · one dedicated artist</p>
      </aside>
      <div className="mobile-book-tray"><span><small>Selected service</small><strong>₹{chosen.price.toLocaleString("en-IN")}</strong></span><Link className="button gold" href={`/book?service=${chosen.id}`}>Book</Link></div>
    </div>
  );
}
