"use client";

import Link from "next/link";
import { Bell, Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "./brand-logo";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Bridal", "/bridal"],
  ["Gallery", "/gallery"],
  ["Rewards", "/rewards"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="announcement">✦ Bridal bookings are open — reserve your date early ✦</div>
      <header className="site-header">
        <div className="shell nav-row">
          <BrandLogo />
          <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={pathname === href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link href="/admin/login" className="admin-link" onClick={() => setOpen(false)}>
              Owner login
            </Link>
          </nav>
          <div className="nav-actions">
            <Link className="notification-link" href="/rewards" aria-label="View rewards and notifications">
              <Bell size={18} />
            </Link>
            <a className="phone-link" href="tel:+919543102039" aria-label="Call Padma Spa">
              <Phone size={18} />
            </a>
            <Link href="/book" className="button primary desktop-book">
              Book appointment
            </Link>
            <button
              className="menu-button"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
