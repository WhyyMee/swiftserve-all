import { Button } from "@/components/ui/button";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { inr } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Your cart — Dastak" },
      { name: "description", content: "Review food and grocery items, choose address and pay with UPI, card or wallet." },
      { property: "og:title", content: "Your cart — Dastak" },
      { property: "og:description", content: "One cart for food and groceries." },
    ],
  }),
  component: Cart,
});

const methods = ["UPI", "Card", "Net banking", "Wallet"];

function Cart() {
  const { cart, setQty, clearCart, placeOrder, address, setAddress } = useStore();
  const navigate = useNavigate();
  const [pay, setPay] = useState("UPI");
  const [status, setStatus] = useState<"" | "failed">("");
  const food = cart.filter((c) => c.service === "food");
  const shop = cart.filter((c) => c.service === "shop");
  const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const fee = cart.length ? (sub >= 499 ? 0 : 29) : 0;

  const checkout = () => {
    if (!address.trim()) return;
    if (pay === "Net banking" && Math.random() < 0.3) return setStatus("failed");
    setStatus("");
    if (food.length) {
      const t = food.reduce((a, c) => a + c.price * c.qty, 0);
      placeOrder({ service: "food", title: food[0]?.source ?? "Food order", lines: food.map((c) => ({ name: c.name, qty: c.qty, price: c.price })), total: t + (shop.length ? 0 : fee), address, payment: pay });
    }
    if (shop.length) {
      const t = shop.reduce((a, c) => a + c.price * c.qty, 0);
      placeOrder({ service: "shop", title: "Dastak Mart", lines: shop.map((c) => ({ name: c.name, qty: c.qty, price: c.price })), total: t + fee, address, payment: pay });
    }
    clearCart();
    navigate({ to: "/orders" });
  };

  if (!cart.length)
    return (
      <PageShell>
        <div className="glass h-auto whitespace-normal mx-auto mt-10 max-w-lg p-10 text-center">
          <h1 className="font-display text-3xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-ink/55">Add dishes or groceries to get started.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/food" className="rounded-[10px] bg-food px-5 py-2.5 text-sm font-semibold text-primary-foreground">Browse food</Link>
            <Link to="/shop" className="rounded-[10px] bg-grocery px-5 py-2.5 text-sm font-semibold text-primary-foreground">Shop groceries</Link>
          </div>
        </div>
      </PageShell>
    );

  const Group = ({ title, items, dot }: { title: string; items: typeof cart; dot: string }) =>
    items.length ? (
      <div className="glass h-auto whitespace-normal p-5">
        <div className="mb-3 flex items-center gap-2 font-display font-semibold"><span className={`size-2.5 rounded-full ${dot}`} />{title}</div>
        <div className="space-y-2">
          {items.map((c) => (
            <div key={c.id} className="glass-tile h-auto whitespace-normal flex items-center gap-3 p-3">
              <div className="flex-1"><div className="font-semibold">{c.name}</div><div className="text-xs text-ink/50">{c.source}</div></div>
              <div className="flex items-center gap-2 font-semibold">
                <Button variant="ghost" onClick={() => setQty(c.id, c.qty - 1)} className="px-2">−</Button>{c.qty}<Button variant="ghost" onClick={() => setQty(c.id, c.qty + 1)} className="px-2">+</Button>
              </div>
              <span className="w-20 text-right font-semibold">{inr(c.price * c.qty)}</span>
            </div>
          ))}
        </div>
      </div>
    ) : null;

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Checkout</h1>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <Group title="Food" items={food} dot="bg-food" />
          <Group title="Groceries & items" items={shop} dot="bg-grocery" />
        </div>
        <div className="glass h-auto whitespace-normal h-fit space-y-4 p-6">
          <label className="block text-sm font-semibold">Deliver to
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} maxLength={200} rows={2} className="glass-tile h-auto whitespace-normal mt-1 w-full px-3 py-2 text-sm font-normal focus:outline-none" />
          </label>
          <div>
            <div className="mb-2 text-sm font-semibold">Pay with</div>
            <div className="grid grid-cols-2 gap-2">
              {methods.map((m) => (
                <Button variant="ghost" key={m} onClick={() => setPay(m)} className={`glass-tile h-auto whitespace-normal px-3 py-2 text-sm font-semibold ${pay === m ? "ring-2 ring-courier" : ""}`}>{m}</Button>
              ))}
            </div>
          </div>
          <div className="space-y-1 border-t border-line pt-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{inr(sub)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{fee ? inr(fee) : "Free"}</span></div>
            <div className="flex justify-between font-display text-lg font-semibold"><span>Total</span><span>{inr(sub + fee)}</span></div>
          </div>
          {status === "failed" && <p className="rounded-lg bg-destructive/10 p-3 text-sm font-medium text-destructive">Payment failed — your bank declined it. Try again or choose another method.</p>}
          <Button variant="ghost" onClick={checkout} className="w-full rounded-[10px] bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">Pay {inr(sub + fee)}</Button>
        </div>
      </div>
    </PageShell>
  );
}
