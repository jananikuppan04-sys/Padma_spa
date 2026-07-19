import type { Service, Staff } from "./types";

export const studio = {
  name: "Padma Spa",
  subtitle: "Bridal Studio",
  phone: "+91 95431 02039",
  phoneLink: "tel:+919543102039",
  address: "47, Puthupalayam, Playerpalayam, Kanchipuram, Tamil Nadu 631501",
  hours: [
    "Monday–Wednesday: 9:00 AM–6:00 PM",
    "Thursday–Friday: 9:00 AM–8:00 PM",
    "Saturday–Sunday: 9:00 AM–6:00 PM",
  ],
};

export const services: Service[] = [
  {
    id: "bridal-signature",
    name: "Signature Bridal Makeup",
    category: "Makeup",
    duration: 150,
    price: 8500,
    description: "HD bridal makeup, saree draping, hair styling and finishing touches.",
    featured: true,
  },
  {
    id: "bridal-trial",
    name: "Bridal Makeup Trial",
    category: "Makeup",
    duration: 90,
    price: 2500,
    description: "A consultation and complete trial to finalize your wedding-day look.",
    featured: true,
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "Makeup",
    duration: 75,
    price: 3500,
    description: "Camera-ready makeup tailored to your outfit, event and personal style.",
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    category: "Hair",
    duration: 60,
    price: 1800,
    description: "Contemporary, traditional and occasion hairstyles with secure finishing.",
    featured: true,
  },
  {
    id: "aari-blouse",
    name: "Custom Aari Blouse Work",
    category: "Aari Work",
    duration: 60,
    price: 3000,
    description: "Handmade Aari embroidery consultation and design planning.",
  },
  {
    id: "glow-facial",
    name: "Signature Glow Facial",
    category: "Skin",
    duration: 60,
    price: 2499,
    description: "A brightening and hydrating facial for smooth, celebration-ready skin.",
  },
  {
    id: "hair-spa",
    name: "Nourishing Hair Spa",
    category: "Hair",
    duration: 75,
    price: 1999,
    description: "Scalp care, deep conditioning and a relaxing finish for healthier hair.",
  },
  {
    id: "full-parlour",
    name: "Complete Parlour Care",
    category: "Parlour",
    duration: 120,
    price: 2999,
    description: "Threading, waxing, manicure, pedicure and essential grooming in one visit.",
  },
];

export const staff: Staff[] = [
  {
    id: "padma-owner",
    name: "Padma",
    role: "Owner & Lead Artist",
    services: services.map((service) => service.id),
  },
];

export const timeSlots = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
];

export const bridalPackages = [
  {
    name: "Classic Bride",
    price: 32000,
    description: "Essential bridal makeup, hair styling and saree draping.",
    features: ["HD makeup", "Traditional hair styling", "Saree draping", "Lashes"],
  },
  {
    name: "Signature Bride",
    price: 52000,
    description: "A complete plan from consultation and trial to the wedding day.",
    features: ["Consultation & trial", "Airbrush makeup", "Premium hairstyle", "Skin prep ritual"],
  },
  {
    name: "Royal Bride",
    price: 85000,
    description: "Multi-event artistry and personal support for the full celebration.",
    features: ["Two event looks", "Premium products", "Pre-bridal ritual", "On-location support"],
  },
];
