import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Search, MapPin, Utensils, ShoppingBasket, Package, Ticket, Plus, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-header";
import { Tracker } from "@/components/tracker";
import { useStore } from "@/lib/store";
import { restaurants, products, movies, inr } from "@/lib/data";
import basketImage from "@/assets/basket.jpg";
import biryani from "@/assets/biryani.jpg";
import parcels from "@/assets/parcels.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Dastak — Your everyday, delivered" },
    { name: "description", content: "Discover food, fresh groceries, city couriers and movie tickets in Bengaluru with Dastak." },
    { property: "og:title", content: "Dastak — Your everyday, delivered" },
    { property: "og:description", content: "Food, groceries, parcels and your next movie night, together on Dastak." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Home,
});

const services = [
  { to: "/food", label: "Food delivery", sub: "Something delicious", icon: Utensils, color: "text-food" },
  { to: "/shop", label: "Groceries", sub: "Fresh everyday essentials", icon: ShoppingBasket, color: "text-grocery" },
  { to: "/courier", label: "Courier", sub: "Across town, on time", icon: Package, color: "text-courier" },
  { to: "/movies", label: "Movie tickets", sub: "A little big-screen magic", icon: Ticket, color: "text-cinema" },
] as const;

function Home() {
  const { orders, addToCart } = useStore();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const active = orders.find((o) => !o.cancelled && o.service !== "movie" && o.status < 4);
  const term = q.trim().toLowerCase();
  const results = term ? [
    ...restaurants.filter((x) => `${x.name} ${x.cuisine} ${x.menu.map((d) => d.name).join(" ")}`.toLowerCase().includes(term)).map((x) => ({ id: x.id, label: x.name, sub: x.cuisine, to: "/food" as const })),
    ...products.filter((x) => `${x.name} ${x.category}`.toLowerCase().includes(term)).map((x) => ({ id: x.id, label: x.name, sub: x.category, to: "/shop" as const })),
    ...movies.filter((x) => `${x.title} ${x.genre} ${x.language}`.toLowerCase().includes(term)).map((x) => ({ id: x.id, label: x.title, sub: `${x.genre} · ${x.language}`, to: "/movies" as const })),
  ] : [];
  const featuredMovie = movies.find((m) => m.id === "night-shift");
  return (
    <PageShell>
      <section className="mb-7 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="mb-2 flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="size-3.5 text-accent" />BENGALURU, YOUR NEIGHBOURHOOD</p><h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Dastak. <span className="text-muted-foreground">At your door.</span></h1><p className="mt-2 text-sm text-muted-foreground">Good food. Fresh essentials. Plans worth stepping out for.</p></div>
        <form className="relative w-full md:w-[420px]" onSubmit={(e) => { e.preventDefault(); const first = results[0]; if (first) navigate({ to: first.to }); }}>
          <div className="flex h-12 items-center gap-3 rounded-lg border border-line bg-paper pl-4 pr-1.5"><Search className="size-4 shrink-0 text-muted-foreground" /><input aria-label="Search everything" value={q} onChange={(e) => setQ(e.target.value)} placeholder="What are you looking for?" className="min-w-0 flex-1 bg-transparent text-sm outline-none" /><Button type="submit" size="icon" title="Search" aria-label="Search"><ArrowRight /></Button></div>
          {term && <div className="absolute top-14 z-30 max-h-80 w-full overflow-auto rounded-lg border border-line bg-popover p-2 shadow-elevated">{results.length ? results.map((r) => <Link key={r.id} to={r.to} className="flex items-center justify-between gap-3 rounded-md px-3 py-3 text-sm hover:bg-surface"><span>{r.label}</span><span className="text-xs text-muted-foreground">{r.sub}</span></Link>) : <p className="p-3 text-sm text-muted-foreground">No matches for “{q}”.</p>}</div>}
        </form>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]" aria-label="Discover services">
        <Link to="/food" className="feature-link relative min-h-[370px] overflow-hidden rounded-lg sm:min-h-[440px]">
          <img src={biryani} alt="Hyderabadi chicken dum biryani" width={768} height={512} className="feature-image absolute inset-0 h-full w-full object-cover" />
          <div className="image-shade absolute inset-0" />
          <span className="absolute left-6 top-6 rounded-md bg-background/85 px-3 py-1.5 text-xs font-semibold text-food">THE DINNER EDIT</span>
          <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4"><div><p className="mb-2 text-xs text-foreground/75">Big flavours. Zero effort.</p><h2 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Your cravings,<br />delivered.</h2><p className="mt-3 text-sm text-foreground/75">Explore {restaurants.length} neighbourhood kitchens</p></div><span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><ArrowUpRight className="size-5" /></span></div>
        </Link>
        <div className="grid grid-cols-2 gap-4">
          <Link to="/shop" className="feature-link relative col-span-2 min-h-[210px] overflow-hidden rounded-lg bg-paper">
            <img src={basketImage} alt="Basket of fresh vegetables and groceries" width={816} height={816} className="feature-image absolute right-0 h-full w-3/5 object-cover" /><div className="absolute inset-0 bg-background/15" />
            <div className="relative flex h-full min-h-[210px] w-3/5 flex-col items-start justify-center bg-paper/95 p-5 sm:p-6"><span className="text-xs font-semibold text-grocery">FRESH PICKS</span><h2 className="mt-3 font-display text-2xl font-semibold">The everyday<br />essentials.</h2><span className="mt-4 flex items-center gap-2 text-xs font-semibold text-grocery">Shop groceries <ArrowRight className="size-4" /></span></div>
          </Link>
          {featuredMovie && <Link to="/movies/$id" params={{ id: featuredMovie.id }} className="feature-link relative min-h-[214px] overflow-hidden rounded-lg"><img src={featuredMovie.poster} alt="Night Shift movie poster" width={384} height={768} className="feature-image absolute inset-0 h-full w-full object-cover object-top" /><div className="image-shade absolute inset-0" /><div className="absolute inset-x-4 bottom-4"><span className="text-[10px] font-semibold text-primary">NOW SHOWING</span><h2 className="mt-1 font-display text-xl font-semibold text-foreground">Make it a movie.</h2><span className="mt-2 flex items-center gap-1 text-xs text-foreground">Pick your seats <ArrowUpRight className="size-3" /></span></div></Link>}
          <Link to="/courier" className="feature-link relative min-h-[214px] overflow-hidden rounded-lg bg-paper"><img src={parcels} alt="Neatly packed courier parcels" width={1024} height={768} className="feature-image absolute inset-0 h-full w-full object-cover" /><div className="image-shade absolute inset-0" /><div className="absolute inset-x-4 bottom-4"><span className="text-[10px] font-semibold text-accent">CITY COURIER</span><h2 className="mt-1 font-display text-xl font-semibold text-foreground">A little closer.</h2><span className="mt-2 flex items-center gap-1 text-xs text-foreground">Send a parcel <ArrowUpRight className="size-3" /></span></div></Link>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-b border-line pb-6 lg:grid-cols-4" aria-label="All services">{services.map((s) => <Link key={s.to} to={s.to} className="flex items-center gap-3"><span className={`grid size-10 shrink-0 place-items-center rounded-lg bg-surface ${s.color}`}><s.icon className="size-5" /></span><div><h2 className="text-sm font-semibold">{s.label}</h2><p className="mt-1 text-xs text-muted-foreground">{s.sub}</p></div></Link>)}</section>
      {active && <div className="mt-6"><Link to="/orders"><Tracker order={active} /></Link></div>}
      <section className="mt-9"><div className="mb-5 flex items-center justify-between"><div><p className="mb-1 text-xs text-accent">LOCAL FAVOURITES</p><h2 className="section-heading">Worth a second order</h2></div><Button asChild variant="link" className="px-0"><Link to="/food">View all <ArrowUpRight /></Link></Button></div><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{restaurants.slice(0, 4).map((r) => <Link key={r.id} to="/food" className="feature-link overflow-hidden rounded-lg border border-line bg-paper"><img src={r.image} alt={r.name} width={768} height={512} loading="lazy" className="feature-image aspect-[3/2] w-full object-cover" /><div className="p-3 sm:p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-sm font-semibold">{r.name}</h3><span className="flex items-center gap-1 text-xs text-accent"><Star className="size-3 fill-current" />{r.rating}</span></div><p className="mt-1.5 text-xs text-muted-foreground">{r.cuisine}</p><div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-line pt-3 text-xs"><span className="flex items-center gap-1 text-muted-foreground"><Clock className="size-3" />{r.eta} min</span><span>{inr(r.forTwo)} for two</span></div></div></Link>)}</div></section>
      <section className="mt-9"><div className="mb-5 flex items-center justify-between"><div><p className="mb-1 text-xs text-accent">FILL YOUR BASKET</p><h2 className="section-heading">Fresh finds, daily</h2></div><Button asChild variant="link" className="px-0"><Link to="/shop">Shop all <ArrowUpRight /></Link></Button></div><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter((p) => ["p9", "p10", "p2", "p13"].includes(p.id)).map((p) => <div key={p.id} className="overflow-hidden rounded-lg border border-line bg-paper"><img src={p.image} alt={p.name} width={384} height={384} loading="lazy" className="aspect-[4/3] w-full object-cover" /><div className="p-3 sm:p-4"><h3 className="text-sm font-semibold">{p.name}</h3><p className="mt-1 text-xs text-muted-foreground">{p.unit}</p><div className="mt-3 flex items-center justify-between"><span className="font-semibold">{inr(p.price)}</span><Button variant="outline" size="icon" aria-label={`Add ${p.name}`} title={`Add ${p.name}`} onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, service: "shop", source: "Dastak Mart" })}><Plus /></Button></div></div></div>)}</div></section>
    </PageShell>
  );
}
