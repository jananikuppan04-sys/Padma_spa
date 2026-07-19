import Link from "next/link";
import { CalendarDays, Clock3, Gift, Home, MapPin, Phone, Search, UserRound } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { studio } from "@/lib/studio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <BrandLogo compact />
          <p className="footer-copy">
            Bridal artistry, spa rituals and complete parlour care in Kanchipuram.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/services">Services</Link>
          <Link href="/bridal">Bridal packages</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/rewards">Rewards</Link>
          <Link href="/book">Book online</Link>
        </div>
        <div>
          <h3>Visit us</h3>
          <p><MapPin size={16} /> {studio.address}</p>
          <a href={studio.phoneLink}><Phone size={16} /> {studio.phone}</a>
          <p><Clock3 size={16} /> Monday–Sunday, from 9:00 AM</p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Padma Spa Bridal Studio</span>
        <Link href="/admin/login">Owner administration</Link>
      </div>
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <Link href="/"><Home /><span>Home</span></Link>
        <Link href="/services"><Search /><span>Explore</span></Link>
        <Link className="mobile-book" href="/book"><CalendarDays /><span>Book</span></Link>
        <Link href="/rewards"><Gift /><span>Rewards</span></Link>
        <Link href="/about"><UserRound /><span>Profile</span></Link>
      </nav>
    </footer>
  );
}
