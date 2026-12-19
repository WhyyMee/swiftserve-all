import { Button } from "@/components/ui/button";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { inr } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/courier")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Send a parcel — Dastak Courier" },
      { name: "description", content: "Same-day pickup and drop anywhere in the city with live status updates." },
      { property: "og:title", content: "Send a parcel — Dastak Courier" },
      { property: "og:description", content: "Same-day pickup and drop with live status." },
    ],
  }),
  component: Courier,
});

const options = [
  { id: "standard", label: "Standard", eta: "2–3 hr", price: 49 },
  { id: "express", label: "Express", eta: "60 min", price: 99 },
  { id: "bike", label: "Large item", eta: "3–4 hr", price: 199 },
  { id: "priority", label: "Priority", eta: "30–45 min", price: 149 },
  { id: "scheduled", label: "Scheduled", eta: "Next day", price: 39 },
  { id: "fragile", label: "Fragile care", eta: "2–3 hr", price: 129 },
];

function Courier() {
  const { placeOrder } = useStore();
  const navigate = useNavigate();
  const [f, setF] = useState({ pickup: "Indiranagar, 100ft Rd", drop: "Koramangala, 5th Block", item: "Documents", weight: "1", name: "", phone: "", opt: "standard" });
  const [err, setErr] = useState("");
  const opt = options.find((o) => o.id === f.opt) ?? options[0];
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const submit = () => {
    if (!opt) return;
    if (!f.pickup.trim() || !f.drop.trim()) return setErr("Add both pickup and drop-off.");
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setErr("Enter a valid 10-digit mobile number for the receiver.");
    placeOrder({
      service: "courier", title: `${f.item} → ${f.drop}`, lines: [{ name: `${opt.label} courier`, qty: 1, price: opt.price }],
      total: opt.price, address: f.drop, payment: "UPI", meta: { pickup: f.pickup, receiver: f.name, phone: f.phone },
    });
    navigate({ to: "/orders" });
  };

  const field = "glass-tile w-full px-4 py-2.5 text-sm focus:outline-none";
  return (
    <PageShell>
      <span className="text-xs font-semibold text-courier">Courier</span>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Send a parcel</h1>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="glass h-auto whitespace-normal space-y-4 p-6">
          <label className="block text-sm font-semibold">Pickup<input className={`${field} mt-1`} value={f.pickup} onChange={set("pickup")} maxLength={150} /></label>
          <label className="block text-sm font-semibold">Drop-off<input className={`${field} mt-1`} value={f.drop} onChange={set("drop")} maxLength={150} /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">What are you sending?<input className={`${field} mt-1`} value={f.item} onChange={set("item")} maxLength={60} /></label>
            <label className="block text-sm font-semibold">Weight (kg)<input type="number" min={0} className={`${field} mt-1`} value={f.weight} onChange={set("weight")} /></label>
            <label className="block text-sm font-semibold">Receiver name<input className={`${field} mt-1`} value={f.name} onChange={set("name")} maxLength={60} /></label>
            <label className="block text-sm font-semibold">Receiver phone<input className={`${field} mt-1`} value={f.phone} onChange={set("phone")} placeholder="98xxxxxxxx" maxLength={10} /></label>
          </div>
        </div>
        <div className="glass h-auto whitespace-normal space-y-3 p-6">
          <h2 className="font-display text-lg font-semibold">Delivery option</h2>
          {options.map((o) => (
            <Button variant="ghost" key={o.id} onClick={() => setF({ ...f, opt: o.id })} className={`glass-tile h-auto whitespace-normal flex w-full items-center justify-between px-4 py-3 text-sm ${f.opt === o.id ? "ring-2 ring-courier" : ""}`}>
              <span><b>{o.label}</b> · {o.eta}</span><span className="font-semibold text-courier">{inr(o.price)}</span>
            </Button>
          ))}
          {err && <p className="text-sm font-medium text-destructive">{err}</p>}
          <Button variant="ghost" onClick={submit} className="w-full rounded-[10px] bg-courier px-4 py-3 text-sm font-semibold text-primary-foreground">Pay {inr(opt?.price ?? 0)} via UPI & request</Button>
        </div>
      </div>
    </PageShell>
  );
}
