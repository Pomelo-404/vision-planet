import Image from "next/image";
import Link from "next/link";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { SHOP } from "@/lib/products";
import logo from "@/public/iso.png";

export default function ProductPageHeader() {
  return (
    <>
      <div className="store-promo">Catálogo en línea · Atención personalizada por WhatsApp</div>
      <header className="store-header">
        <Link href="/" className="store-logo" aria-label="Ir al catálogo Vision Planet">
          <Image src={logo} alt="" width={38} priority />
          <span>Vision Planet</span>
        </Link>
        <nav className="store-nav" aria-label="Navegación principal">
          <Link href="/">Catálogo</Link>
          <Link href="/?type=Oftálmico">Oftálmicos</Link>
          <Link href="/?type=Sol">Sol</Link>
        </nav>
        <a
          className="store-whatsapp"
          href={`https://wa.me/${SHOP.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconBrandWhatsapp size={18} />
          <span>WhatsApp</span>
        </a>
      </header>
    </>
  );
}
