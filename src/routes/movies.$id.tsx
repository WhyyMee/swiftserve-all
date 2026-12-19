import { Button } from "@/components/ui/button";
import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/site-header";
import { movies, cinemas, inr } from "@/lib/data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/movies/$id")({
  loader: ({ params }) => {
    const movie = movies.find((m) => m.id === params.id);
    if (!movie) throw notFound();
    return { movie };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { title: `${loaderData.movie.title} — tickets on Dastak` },
          { name: "description", content: loaderData.movie.synopsis },
          { property: "og:title", content: `${loaderData.movie.title} — tickets on Dastak` },
          { property: "og:description", content: loaderData.movie.synopsis },
        ]
      : [{ title: "Movie not found" }, { name: "robots", content: "noindex" }],
  }),
  component: Booking,
});

const rows = ["A", "B", "C", "D", "E", "F", "G"];
const cols = 12;

function dates() {
  const out: { key: string; label: string }[] = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    out.push({ key: d.toDateString(), label: i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" }) });
  }
  return out;
}

function Booking() {
  const { movie } = Route.useLoaderData();
  const { placeOrder, orders } = useStore();
  const navigate = useNavigate();
  const days = useMemo(dates, []);
  const [day, setDay] = useState(days[0] ?? { key: "", label: "Today" });
  const [cinema, setCinema] = useState(cinemas[0]);
  const [show, setShow] = useState(cinemas[0]?.shows[0] ?? "");
  const [seats, setSeats] = useState<string[]>([]);

  if (!cinema) return null;

  const showKey = `${movie.id}|${cinema.id}|${day.key}|${show}`;
  const taken = useMemo(() => {
    const set = new Set<string>();
    let h = 0;
    for (const c of showKey) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    rows.forEach((r) => { for (let c = 1; c <= cols; c++) { h = (h * 1103515245 + 12345) >>> 0; if (h % 5 === 0) set.add(`${r}${c}`); } });
    orders.filter((o) => o.service === "movie" && !o.cancelled && o.meta?.["showKey"] === showKey).forEach((o) => (o.meta?.["seats"] ?? "").split(",").forEach((s) => set.add(s)));
    return set;
  }, [showKey, orders]);

  const price = (s: string) => ((s[0] ?? "") >= "F" ? cinema.price + 100 : cinema.price);
  const total = seats.reduce((a, s) => a + price(s), 0);
  const toggle = (s: string) => setSeats((x) => (x.includes(s) ? x.filter((y) => y !== s) : x.length >= 10 ? x : [...x, s]));

  const confirm = () => {
    placeOrder({
      service: "movie", title: movie.title, lines: seats.map((s) => ({ name: `Seat ${s}`, qty: 1, price: price(s) })),
      total, address: `${cinema.name}, ${cinema.area}`, payment: "UPI",
      meta: { cinema: cinema.name, date: day.label, show, seats: seats.join(","), showKey },
    });
    navigate({ to: "/orders" });
  };

  const chip = (on: boolean) => `h-auto rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-ink/5 ${on ? "bg-cinema text-primary-foreground" : "bg-paper/70"}`;
  return (
    <PageShell>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div>
          <img src={movie.poster} alt={movie.title} width={672} height={992} className="aspect-[2/3] w-48 lg:w-full rounded-2xl object-cover" />
          <h1 className="mt-4 font-display text-3xl font-semibold">{movie.title}</h1>
          <p className="text-sm text-ink/55">{movie.genre} · {movie.language} · {movie.duration} · {movie.cert} · ★ {movie.rating}</p>
          <p className="mt-2 text-sm text-ink/70">{movie.synopsis}</p>
        </div>
        <div className="space-y-5">
          <div className="glass h-auto whitespace-normal space-y-4 p-5">
            <div className="flex flex-wrap gap-2">{days.map((d) => <Button variant="ghost" key={d.key} onClick={() => { setDay(d); setSeats([]); }} className={chip(d.key === day.key)}>{d.label}</Button>)}</div>
            <div className="flex flex-wrap gap-2">{cinemas.map((c) => <Button variant="ghost" key={c.id} onClick={() => { setCinema(c); setShow(c.shows[0] ?? ""); setSeats([]); }} className={chip(c.id === cinema.id)}>{c.name} · {c.area}</Button>)}</div>
            <div className="flex flex-wrap gap-2">{cinema.shows.map((s) => <Button variant="ghost" key={s} onClick={() => { setShow(s); setSeats([]); }} className={chip(s === show)}>{s}</Button>)}</div>
          </div>
          <div className="glass h-auto whitespace-normal p-5">
            <div className="mx-auto mb-6 h-1.5 w-2/3 rounded-full bg-cinema/40" />
            <p className="-mt-4 mb-4 text-center text-xs text-ink/50">Screen this way</p>
            <div className="space-y-1.5 overflow-x-auto">
              {rows.map((r) => (
                <div key={r} className="flex items-center justify-center gap-1 sm:gap-1.5">
                  <span className="w-5 text-xs text-ink/40">{r}</span>
                  {Array.from({ length: cols }, (_, i) => {
                    const id = `${r}${i + 1}`;
                    const isTaken = taken.has(id);
                    const on = seats.includes(id);
                    return (
                      <Button variant="ghost"
                        key={id}
                        disabled={isTaken}
                        onClick={() => toggle(id)}
                        aria-label={`Seat ${id}`}
                        className={`size-6 p-0 sm:size-7 rounded-md text-[10px] font-semibold ${i === 5 ? "mr-2 sm:mr-4" : ""} ${isTaken ? "bg-primary/15 text-transparent" : on ? "bg-cinema text-primary-foreground" : "bg-paper ring-1 ring-line hover:ring-cinema"}`}
                      >
                        {i + 1}
                      </Button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs text-ink/60">
              <span>▢ Available · {inr(cinema.price)}</span><span>Rows F–G Premium · {inr(cinema.price + 100)}</span><span className="text-ink/40">■ Sold</span>
            </div>
          </div>
          <div className="glass h-auto whitespace-normal flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="text-sm">
              {seats.length ? <><b>{seats.length} ticket{seats.length > 1 ? "s" : ""}</b> · {seats.join(", ")}</> : "Select up to 10 seats"}
            </div>
            <Button variant="ghost" disabled={!seats.length} onClick={confirm} className="rounded-[10px] bg-cinema px-6 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-40">
              Pay {inr(total)} & confirm
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
