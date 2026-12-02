import Image from "next/image";
import Link from "next/link";
import { IconBrandWhatsapp, IconEyeglass2, IconPalette, IconSparkles } from "@tabler/icons-react";
import { SHOP } from "@/lib/products";
import logo from "@/public/iso.png";

export default function ProductPageFooter() {
  return (
    <footer className="store-footer">
      <section className="store-assurances" aria-label="Beneficios de Vision Planet">
        <div>
          <IconEyeglass2 size={22} />
          <span><strong>Modelos seleccionados</strong>Encuentra armazones para cada estilo.</span>
        </div>
        <div>
          <IconPalette size={22} />
          <span><strong>Elige tu color</strong>Confirma la variante antes de pedir.</span>
        </div>
        <div>
          <IconSparkles size={22} />
          <span><strong>Atención directa</strong>Resolvemos tus dudas por WhatsApp.</span>
        </div>
      </section>
      <section className="store-footer-main">
        <div className="store-footer-brand">
          <Image className="store-footer-logo" src={logo} alt="Vision Planet" width={42} />
          <p>Vision Planet</p>
          <span>Armazones para ver y sentirte bien.</span>
        </div>
        <div>
          <h2>Explora</h2>
          <Link href="/">Todos los modelos</Link>
          <Link href="/?type=Oftálmico">Oftálmicos</Link>
          <Link href="/?type=Sol">Lentes de sol</Link>
        </div>
        <div>
          <h2>¿Necesitas ayuda?</h2>
          <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <IconBrandWhatsapp size={17} /> Escríbenos por WhatsApp
          </a>
          <span>Te ayudamos a elegir tu modelo.</span>
        </div>
      </section>
      <div className="store-footer-bottom">
        Made with ❤️ by <a href="https://www.pomelo404.com/" target="_blank" rel="noopener noreferrer">pomelo404</a>; all rights reserved © 2026.
      </div>
    </footer>
  );
}
