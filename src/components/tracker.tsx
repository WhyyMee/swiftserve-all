import { orderSteps, serviceMeta, inr } from "@/lib/data";
import type { Order } from "@/lib/store";

const tone = {
  food: { bg: "bg-food", text: "text-food", soft: "bg-food/12", ring: "ring-food/20" },
  shop: { bg: "bg-grocery", text: "text-grocery", soft: "bg-grocery/12", ring: "ring-grocery/20" },
  courier: { bg: "bg-courier", text: "text-courier", soft: "bg-courier/12", ring: "ring-courier/20" },
  movie: { bg: "bg-cinema", text: "text-cinema", soft: "bg-cinema/12", ring: "ring-cinema/20" },
} as const;

export { tone };

export function Tracker({ order }: { order: Order }) {
  const steps = orderSteps[order.service];
  const t = tone[order.service];
  const done = order.status >= steps.length - 1;
  return (
    <section className="glass p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${t.bg}`} />
          <span className="text-sm font-semibold">{serviceMeta[order.service].label} · #{order.id}</span>
          <span className="hidden text-xs text-ink/50 sm:inline">{order.title} · {inr(order.total)}</span>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${order.cancelled ? "bg-destructive/10 text-destructive" : `${t.soft} ${t.text}`}`}>
          {order.cancelled ? "Cancelled" : steps[order.status]}
        </span>
      </div>
      {steps.length > 1 && (
        <>
          <div className="mt-5 grid grid-cols-5 items-start gap-1">
            {steps.map((s, i) => {
              const past = i < order.status || (done && i === order.status);
              const current = i === order.status && !done;
              return (
                <div key={s} className="flex flex-col items-center gap-2 text-center">
                  <span
                    className={`grid size-8 place-items-center rounded-full text-xs ${
                      past ? `${t.bg} text-primary-foreground` : current ? `${t.bg} text-primary-foreground ring-4 ${t.ring}` : "bg-paper text-ink/30 ring-1 ring-line"
                    }`}
                  >
                    {past ? "✓" : current ? "●" : i + 1}
                  </span>
                  <span className={`text-[11px] ${current ? `font-semibold ${t.text}` : "font-medium text-ink/50"}`}>{s}</span>
                </div>
              );
            })}
          </div>
          {!done && !order.cancelled && <div className={`mt-3 h-1 rounded-full flow-line ${t.text}`} />}
        </>
      )}
    </section>
  );
}
