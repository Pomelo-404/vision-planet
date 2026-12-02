"use client";
import { useState } from "react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { mxn } from "@/lib/format";
import { waLink, waMessage } from "@/lib/whatsapp";
import Carousel from "./Carousel";
import CopyButton from "./hover/touch/CopyButton";
import BackLink from "./hover/touch/BackLink";
import type { Product } from "@/lib/products";

type Spec = [string, string];

function FrameAboutContent({
  description,
  specs,
}: {
  description: string;
  specs: Spec[];
}) {
  return (
    <div className="frame-about-content">
      <p className="desc">{description}</p>
      <dl className="spec-table">
        {specs.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function FrameDetail({
  variants,
  initialId,
}: {
  variants: Product[];
  initialId: string;
}) {
  const [selected, setSelected] = useState<Product>(
    variants.find((v) => v.id === initialId) ?? variants[0],
  );
  const ok = selected.stock > 0;
  const specs: Spec[] = [
    ["Color", selected.color],
    ["Forma", selected.shape],
    ["Tamaño", selected.size],
    ["Medidas", `${selected.mm} mm`],
    ["Material", selected.material],
    ["Estilo", selected.style],
    ["Tipo", selected.type],
  ];

  const pick = (v: Product) => {
    setSelected(v);
    // actualiza la URL al color elegido (compartible) sin navegación completa
    window.history.replaceState(null, "", `/frame/${v.id}`);
  };

  return (
    <main className="shop product-detail-shop">
      <BackLink />
      <div className="detail">
        <div className="detail-media">
          {/* key reinicia el carrusel a la primera imagen al cambiar de color */}
          <Carousel key={selected.id} p={selected} />
          <section className="frame-about frame-about-desktop" aria-labelledby="about-frame">
            <p className="about-kicker">Acerca de</p>
            <h2 id="about-frame">{selected.model}</h2>
            <FrameAboutContent description={selected.desc} specs={specs} />
          </section>
          <details className="frame-about frame-about-mobile">
            <summary>
              <span className="about-kicker">Acerca de</span>
              <h2>{selected.model}</h2>
            </summary>
            <FrameAboutContent description={selected.desc} specs={specs} />
          </details>
        </div>
        <aside className="detail-summary">
          <span className="idpill">ID: {selected.id}</span>
          <h1 className="dname">{selected.name}</h1>
          <p className="dbrand">{selected.brand}</p>

          {variants.length > 1 && (
            <>
              <div className="swatches">
                {variants.map((v) => (
                  <button
                    key={v.id}
                    className={`swatch${v.id === selected.id ? " on" : ""}${v.stock <= 0 ? " soldout" : ""}`}
                    style={{ background: v.hex }}
                    onClick={() => pick(v)}
                    aria-pressed={v.id === selected.id}
                    aria-label={v.color}
                    title={v.color + (v.stock <= 0 ? " (agotado)" : "")}
                  />
                ))}
              </div>
              <p className="swlabel">
                Color: {selected.color}
                {selected.stock <= 0 ? " · Agotado" : ""}
              </p>
            </>
          )}

          <div className="dprice">
            {mxn(selected.price)}{" "}
            <span className={`avail ${ok ? "ok" : "no"}`}>
              · {ok ? "Disponible" : "Agotado"}
            </span>
          </div>
          <div className="actions">
            <a
              className="btn wa"
              href={waLink(selected)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandWhatsapp size={18} />{" "}
              {ok ? "Pedir por WhatsApp" : "Preguntar disponibilidad"}
            </a>
            <CopyButton text={waMessage(selected)} />
          </div>
          <p className="hint">
            Elige un color arriba. Desliza las fotos en celular o usa las
            flechas; usa la lupa para ver los detalles.
          </p>
        </aside>
      </div>
    </main>
  );
}
