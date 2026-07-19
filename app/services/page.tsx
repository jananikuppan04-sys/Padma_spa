import type { Metadata } from "next";
import { ServicesGrid } from "@/components/services-grid";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <section className="section catalog-section">
      <div className="shell">
        <div className="catalog-heading">
          <span className="breadcrumb">Home&nbsp; / &nbsp;Services</span>
          <h1>Rituals designed around you.</h1>
          <p className="lead">Choose a service and a time that fits your day. Every appointment is personally handled by Padma.</p>
        </div>
        <ServicesGrid />
      </div>
    </section>
  );
}
