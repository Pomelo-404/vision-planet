"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { IconCheck, IconLock, IconShoppingBag } from "@tabler/icons-react";
import { mxn } from "@/lib/format";
import type { Product } from "@/lib/products";

type Prescription = {
  odSphere: string;
  odCylinder: string;
  odAxis: string;
  odAddition: string;
  oiSphere: string;
  oiCylinder: string;
  oiAxis: string;
  oiAddition: string;
  pupilDistance: string;
  segmentHeight: string;
  prescriptionNotes: string;
};

const emptyPrescription: Prescription = {
  odSphere: "",
  odCylinder: "",
  odAxis: "",
  odAddition: "",
  oiSphere: "",
  oiCylinder: "",
  oiAxis: "",
  oiAddition: "",
  pupilDistance: "",
  segmentHeight: "",
  prescriptionNotes: "",
};

function SignedRxInput({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  const setSign = (sign: "+" | "-") => onChange(`${sign}${value.replace(/^[+-]/, "")}`);

  return (
    <span className="rx-signed-input">
      <button type="button" onClick={() => setSign("-")} aria-label={`${label}: negativo`}>−</button>
      <input value={value} onChange={(event) => onChange(event.target.value)} inputMode="decimal" placeholder={placeholder} aria-label={label} />
      <button type="button" onClick={() => setSign("+")} aria-label={`${label}: positivo`}>+</button>
    </span>
  );
}

export default function SaleConfirmation({
  product,
  initialModel,
}: {
  product: Product | null;
  initialModel: string;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState("");
  const [model, setModel] = useState(product?.id ?? initialModel.toUpperCase());
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [prescription, setPrescription] = useState<Prescription>(emptyPrescription);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const displayProduct = product?.id.toUpperCase() === model.trim().toUpperCase() ? product : null;

  const resetSale = () => {
    setModel("");
    setCustomerName("");
    setPhone("");
    setNotes("");
    setPrescription(emptyPrescription);
    setError("");
  };

  const unlock = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/sales/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) return setError(data.error ?? "No se pudo abrir el registro.");
    setUnlocked(true);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    const response = await fetch("/api/sales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, customerName, phone, notes, prescription }),
    });
    const data = (await response.json()) as { error?: string };
    setSaving(false);
    if (!response.ok) return setError(data.error ?? "No se pudo guardar la compra.");
    resetSale();
    setSaved(true);
  };

  return (
    <main className="sale-page">
      <div className="sale-card">
        <Link href="/" className="back">← Volver al catálogo</Link>
        <div className="sale-heading">
          <span className="sale-icon"><IconShoppingBag size={21} /></span>
          <div>
            <p className="eyebrow">Vision Planet</p>
            <h1>Confirmar compra</h1>
          </div>
        </div>

        {!unlocked ? (
          <form className="sale-form" onSubmit={unlock}>
            <p className="sale-intro">Acceso privado para registrar una venta.</p>
            <label>
              <span><IconLock size={15} /> Código de acceso</span>
              <input
                type="password"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                autoComplete="current-password"
                required
                autoFocus
              />
            </label>
            {error && <p className="sale-error" role="alert">{error}</p>}
            <button className="btn sale-submit" type="submit">Abrir registro</button>
          </form>
        ) : saved ? (
          <div className="sale-success" role="status">
            <IconCheck size={26} />
            <h2>Compra registrada</h2>
            <p>La venta ya está guardada en la hoja.</p>
            <button className="btn sale-submit" onClick={() => setSaved(false)}>
              Registrar otra compra
            </button>
          </div>
        ) : (
          <form className="sale-form sale-record-form" onSubmit={submit}>
            {displayProduct ? (
              <div className="sale-product">
                <span>{displayProduct.brand}</span>
                <strong>{displayProduct.name}</strong>
                <small>{displayProduct.id} · {displayProduct.color} · {mxn(displayProduct.price)}</small>
              </div>
            ) : (
              <p className="sale-warning">Verifica el ID del modelo antes de confirmar.</p>
            )}
            <label>
              <span>Modelo / ID</span>
              <input value={model} onChange={(event) => setModel(event.target.value)} required />
            </label>
            <label>
              <span>Nombre del cliente</span>
              <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} autoComplete="name" required />
            </label>
            <label>
              <span>Número de WhatsApp</span>
              <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" placeholder="Ej. 55 1234 5678" required />
            </label>
            <fieldset className="prescription">
              <legend>Talón de graduación óptica <em>Opcional</em></legend>
              <p>Captura estos datos solo si el cliente requiere micas graduadas.</p>
              <div className="rx-eyes">
                <div className="rx-eye">
                  <h3>Ojo derecho <abbr title="Ojo derecho">OD</abbr></h3>
                  <div className="rx-fields">
                    <label><span>Esfera</span><SignedRxInput value={prescription.odSphere} onChange={(odSphere) => setPrescription((value) => ({ ...value, odSphere }))} placeholder="1.25" label="Esfera OD" /></label>
                    <label><span>Cilindro</span><SignedRxInput value={prescription.odCylinder} onChange={(odCylinder) => setPrescription((value) => ({ ...value, odCylinder }))} placeholder="0.50" label="Cilindro OD" /></label>
                    <label><span>Eje</span><input value={prescription.odAxis} onChange={(event) => setPrescription((value) => ({ ...value, odAxis: event.target.value }))} inputMode="numeric" placeholder="180°" /></label>
                    <label><span>Adición</span><SignedRxInput value={prescription.odAddition} onChange={(odAddition) => setPrescription((value) => ({ ...value, odAddition }))} placeholder="2.00" label="Adición OD" /></label>
                  </div>
                </div>
                <div className="rx-eye">
                  <h3>Ojo izquierdo <abbr title="Ojo izquierdo">OI</abbr></h3>
                  <div className="rx-fields">
                    <label><span>Esfera</span><SignedRxInput value={prescription.oiSphere} onChange={(oiSphere) => setPrescription((value) => ({ ...value, oiSphere }))} placeholder="1.25" label="Esfera OI" /></label>
                    <label><span>Cilindro</span><SignedRxInput value={prescription.oiCylinder} onChange={(oiCylinder) => setPrescription((value) => ({ ...value, oiCylinder }))} placeholder="0.50" label="Cilindro OI" /></label>
                    <label><span>Eje</span><input value={prescription.oiAxis} onChange={(event) => setPrescription((value) => ({ ...value, oiAxis: event.target.value }))} inputMode="numeric" placeholder="180°" /></label>
                    <label><span>Adición</span><SignedRxInput value={prescription.oiAddition} onChange={(oiAddition) => setPrescription((value) => ({ ...value, oiAddition }))} placeholder="2.00" label="Adición OI" /></label>
                  </div>
                </div>
              </div>
              <div className="rx-measurements">
                <label><span>DP / distancia pupilar <em>mm</em></span><input value={prescription.pupilDistance} onChange={(event) => setPrescription((value) => ({ ...value, pupilDistance: event.target.value }))} inputMode="decimal" placeholder="62" /></label>
                <label><span>Altura de montaje <em>mm</em></span><input value={prescription.segmentHeight} onChange={(event) => setPrescription((value) => ({ ...value, segmentHeight: event.target.value }))} inputMode="decimal" placeholder="18" /></label>
              </div>
              <label className="rx-observations"><span>Observaciones de graduación</span><textarea value={prescription.prescriptionNotes} onChange={(event) => setPrescription((value) => ({ ...value, prescriptionNotes: event.target.value }))} rows={2} placeholder="Tipo de mica, prisma u otra indicación" /></label>
            </fieldset>
            <label>
              <span>Notas <em>Opcional</em></span>
              <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} placeholder="Anticipo, entrega o detalles del pedido" />
            </label>
            {error && <p className="sale-error" role="alert">{error}</p>}
            <button className="btn sale-submit" type="submit" disabled={saving}>
              {saving ? "Guardando…" : "Confirmar y guardar"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
