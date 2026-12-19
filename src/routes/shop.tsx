import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { products, productCategories, inr } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Groceries & everyday items — Dastak" },
      { name: "description", content: "Groceries, household, electronics and personal care delivered in minutes." },
      { property: "og:title", content: "Groceries & everyday items — Dastak" },
      { property: "og:description", content: "Groceries, household and electronics delivered in minutes." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { cart, addToCart, setQty } = useStore();
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("popular");
  let list = products.filter((p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  const qty = (id: string) => cart.find((c) => c.id === id)?.qty ?? 0;

  return (
    <PageShell>
      <span className="text-xs font-semibold text-grocery">Groceries & items</span>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Fresh basket</h1>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {productCategories.map((c) => (
          <Button variant="ghost" key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-ink/5 ${cat === c ? "bg-grocery text-primary-foreground" : "bg-paper/70"}`}>{c}</Button>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="glass-tile h-auto whitespace-normal ml-auto w-60 px-4 py-2 text-sm focus:outline-none" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="glass-tile h-auto whitespace-normal px-3 py-2 text-sm">
          <option value="popular">Popular</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <div key={p.id} className="glass h-auto whitespace-normal p-3">
            <img src={p.image} alt={p.name} width={816} height={816} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
            <div className="mt-3 font-display font-semibold">{p.name}</div>
            <div className="text-sm text-ink/55">{p.unit} · {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}</div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-lg font-semibold">{inr(p.price)}</span>
              {p.stock === 0 ? (
                <span className="text-xs font-semibold text-ink/40">Unavailable</span>
              ) : qty(p.id) === 0 ? (
                <Button variant="ghost" onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, service: "shop", source: "Dastak Mart" })} className="rounded-[10px] bg-grocery px-4 py-2 text-sm font-semibold text-primary-foreground">Add</Button>
              ) : (
                <div className="flex items-center gap-2 rounded-[10px] bg-grocery/12 px-2 py-1 font-semibold text-grocery">
                  <Button variant="ghost" onClick={() => setQty(p.id, qty(p.id) - 1)} className="px-2">−</Button>
                  {qty(p.id)}
                  <Button variant="ghost" onClick={() => setQty(p.id, Math.min(p.stock, qty(p.id) + 1))} className="px-2">+</Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
