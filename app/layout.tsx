import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Padma Spa | Bridal Studio in Kanchipuram",
    template: "%s | Padma Spa",
  },
  description:
    "Padma Spa Bridal Studio in Kanchipuram — bridal makeup, hair styling, Aari work and complete parlour services.",
  metadataBase: new URL("https://padma-spa.vercel.app"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5b1234",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
