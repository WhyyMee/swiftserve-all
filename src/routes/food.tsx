import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { restaurants, inr } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/food")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Order food online — Dastak" },
      { name: "description", content: "Browse restaurants, explore menus and get dosa, biryani and thali delivered." },
      { property: "og:title", content: "Order food online — Dastak" },
      { property: "og:description", content: "Browse restaurants, explore menus and get food delivered fast." },
    ],
  }),
  component: Food,
});

function Food() {
  const { cart, addToCart, setQty } = useStore();
  const [q, setQ] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [sel, setSel] = useState(restaurants[0]?.id ?? "");
  const list = restaurants.filter((r) => {
    const s = q.toLowerCase();
    return !s || r.name.toLowerCase().includes(s) || r.cuisine.toLowerCase().includes(s) || r.menu.some((d) => d.name.toLowerCase().includes(s));
  });
  const r = restaurants.find((x) => x.id === sel);
  if (!r) return null;
  const qty = (id: string) => cart.find((c) => c.id === id)?.qty ?? 0;

  return (
    <PageShell>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-food">Food delivery</span>
          <h1 className="font-display text-4xl font-semibold tracking-tight">Dinner tonight</h1>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search restaurants or dishes" className="glass-tile h-auto whitespace-normal w-full sm:w-72 px-4 py-2.5 text-sm focus:outline-none" />
          <Button variant="ghost" onClick={() => setVegOnly((v) => !v)} className={`rounded-xl px-4 text-sm font-semibold ring-1 ring-ink/5 ${vegOnly ? "bg-grocery text-primary-foreground" : "bg-paper/70"}`}>Veg only</Button>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="space-y-3">
          {list.map((x) => (
            <Button variant="ghost" key={x.id} onClick={() => setSel(x.id)} className={`glass h-auto whitespace-normal flex w-full gap-3 p-3 text-left ${sel === x.id ? "ring-2 ring-food" : ""}`}>
              <img src={x.image} alt={x.name} width={912} height={736} loading="lazy" className="size-20 rounded-xl object-cover" />
              <div>
                <div className="font-display font-semibold">{x.name}</div>
                <div className="text-sm text-ink/55">{x.cuisine}</div>
                <div className="mt-1 text-xs text-ink/50">{x.rating} ★ · {x.eta} min · {inr(x.forTwo)} for two</div>
              </div>
            </Button>
          ))}
          {list.length === 0 && <p className="text-sm text-ink/50">No restaurants match.</p>}
        </div>
        <div className="glass h-auto whitespace-normal p-5">
          <h2 className="font-display text-2xl font-semibold">{r.name}</h2>
          <p className="text-sm text-ink/55">{r.cuisine} · {r.rating} ★ · {r.eta} min</p>
          <div className="mt-4 space-y-2">
            {r.menu.filter((d) => !vegOnly || d.veg).map((d) => (
              <div key={d.id} className="glass-tile h-auto whitespace-normal flex items-center gap-4 p-4">
                <span className={`size-3 rounded-sm ring-2 ${d.veg ? "ring-grocery" : "ring-destructive"}`} />
                <div className="min-w-0 flex-1 basis-36">
                  <div className="font-semibold">{d.name}</div>
                  <div className="text-sm text-ink/55">{d.desc}</div>
                </div>
                <span className="font-semibold">{inr(d.price)}</span>
                {qty(d.id) === 0 ? (
                  <Button variant="ghost" onClick={() => addToCart({ id: d.id, name: d.name, price: d.price, service: "food", source: r.name })} className="rounded-[10px] bg-food px-4 py-2 text-sm font-semibold text-primary-foreground">Add</Button>
                ) : (
                  <div className="flex items-center gap-2 rounded-[10px] bg-food/12 px-2 py-1 font-semibold text-food">
                    <Button variant="ghost" onClick={() => setQty(d.id, qty(d.id) - 1)} className="px-2">−</Button>
                    {qty(d.id)}
                    <Button variant="ghost" onClick={() => setQty(d.id, qty(d.id) + 1)} className="px-2">+</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
