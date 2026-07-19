import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Sparkles, Star } from "lucide-react";

export const metadata: Metadata = { title: "Gallery" };

const looks = ["Classic Kanchipuram bridal look", "Traditional hair styling", "Signature eye makeup", "Soft celebration glow", "Jewellery styling", "Bridal trial finish"];

export default function GalleryPage() {
  return (
    <>
      <section className="section gallery-section">
        <div className="shell">
          <div className="gallery-intro"><div><span className="eyebrow">Gallery</span><h1>Real brides. Real rituals.<br />Beautiful results.</h1><div className="chip-row"><span className="chip active">All</span><span className="chip">Bridal makeup</span><span className="chip">Hair</span><span className="chip">Skin</span></div></div><article className="gallery-feature"><div><Image src="/images/padma-bride.png" alt="Featured Padma bride" fill sizes="520px" /></div><section><span>Real bride story</span><h2>Your big-day glow</h2><p>A timeless Kanchipuram look with soft, flattering makeup and traditional styling.</p><Link href="/book?service=bridal-signature">Book this look <ArrowRight /></Link></section></article></div>
          <div className="gallery-masonry">{looks.map((look, index) => <article className={`gallery-tile tile-${index + 1}`} key={look}><Image src="/images/padma-bride.png" alt={look} fill sizes="(max-width: 700px) 50vw, 320px" style={{ objectPosition: `${24 + (index % 3) * 27}% ${25 + (index % 2) * 42}%` }} /><button aria-label={`Save ${look}`}><Heart /></button><div><span>{look}</span><small>Padma Spa Bridal Studio</small></div></article>)}</div>
          <div className="gallery-story-row"><div className="before-after"><div><Image src="/images/padma-bride.png" alt="Before consultation" fill sizes="300px" style={{ filter: "saturate(.35)", transform: "scale(1.2)" }} /><span>Before</span></div><div><Image src="/images/padma-bride.png" alt="After Padma styling" fill sizes="300px" /><span>After</span></div></div><blockquote><Star fill="var(--gold)" color="var(--gold)" /> “Padma is not just a studio. It is where I felt cared for, celebrated and truly transformed.”<strong>— Padma client</strong></blockquote></div>
        </div>
      </section>
      <section className="gallery-cta"><div className="shell"><Sparkles /><h2>Ready for your Padma moment?</h2><Link className="button gold" href="/book">Book consultation</Link></div></section>
    </>
  );
}
