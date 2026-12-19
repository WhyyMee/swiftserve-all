import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { Tracker } from "@/components/tracker";
import { inr, orderSteps, serviceMeta, type Service } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Orders & bookings — Dastak" },
      { name: "description", content: "Track live deliveries and see your food, grocery, courier and movie history." },
      { property: "og:title", content: "Orders & bookings — Dastak" },
      { property: "og:description", content: "Track live deliveries and view your history." },
    ],
  }),
  component: Orders,
});

function Orders() {
  const { orders, cancelOrder, addToCart } = useStore();
  const [tab, setTab] = useState<"all" | Service>("all");
  const list = orders.filter((o) => tab === "all" || o.service === tab);

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Orders & bookings</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {(["all", "food", "shop", "courier", "movie"] as const).map((t) => (
          <Button variant="ghost" key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-ink/5 ${tab === t ? "bg-primary text-primary-foreground" : "bg-paper/70"}`}>
            {t === "all" ? "All" : serviceMeta[t].label}
          </Button>
        ))}
      </div>
      {list.length === 0 && (
        <div className="glass h-auto whitespace-normal mt-6 p-10 text-center text-ink/55">
          Nothing here yet. <Link to="/" className="font-semibold text-courier">Start an order</Link>
        </div>
      )}
      <div className="mt-6 space-y-4">
        {list.map((o) => {
          const last = orderSteps[o.service].length - 1;
          const canCancel = !o.cancelled && (o.service === "movie" ? true : o.status < 2);
          return (
            <div key={o.id} className="space-y-2">
              <Tracker order={o} />
              <div className="glass-tile h-auto whitespace-normal flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 text-sm">
                <span className="text-ink/55">{new Date(o.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                {o.service === "movie" ? (
                  <span>{o.meta?.["cinema"]} · {o.meta?.["date"]} · {o.meta?.["show"]} · Seats {o.meta?.["seats"]?.replaceAll(",", ", ")}</span>
                ) : (
                  <span className="min-w-0 flex-1 truncate">{o.lines.map((l) => `${l.name} ×${l.qty}`).join(", ")} → {o.address}</span>
                )}
                <span>Paid · {o.payment}</span>
                <span className="font-semibold">{inr(o.total)}</span>
                <div className="ml-auto flex gap-2">
                  {canCancel && <Button variant="ghost" onClick={() => cancelOrder(o.id)} className="rounded-lg px-3 py-1.5 font-semibold text-destructive ring-1 ring-destructive/30">Cancel</Button>}
                  {(o.service === "food" || o.service === "shop") && o.status === last && (
                    <Button variant="ghost"
                      onClick={() => o.lines.forEach((l, i) => { for (let k = 0; k < l.qty; k++) addToCart({ id: `${o.id}-${i}`, name: l.name, price: l.price, service: o.service as "food" | "shop", source: o.title }); })}
                      className="rounded-lg bg-primary px-3 py-1.5 font-semibold text-primary-foreground"
                    >
                      Reorder
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
