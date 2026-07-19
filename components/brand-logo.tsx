import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand-logo" aria-label="Padma Spa home">
      <Image
        src="/images/padma-logo.png"
        alt="Padma Spa Bridal Studio"
        width={460}
        height={151}
        priority
        className={compact ? "brand-image compact" : "brand-image"}
      />
    </Link>
  );
}
