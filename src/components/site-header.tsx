import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, ShoppingBag, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

const nav = [
  { to: "/", label: "Discover" },
  { to: "/food", label: "Food" },
  { to: "/shop", label: "Groceries" },
  { to: "/courier", label: "Courier" },
  { to: "/movies", label: "Movies" },
  { to: "/orders", label: "Orders" },
] as const;

export function SiteHeader() {
  const { cart, notices, markRead } = useStore();
  const [open, setOpen] = useState(false);
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const unread = notices.filter((n) => !n.read).length;
  return (
    <header className="mb-8 border-b border-line">
      <div className="flex h-24 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Dastak home">
          <div className="grid size-9 place-items-center rounded-lg bg-primary font-display text-xl font-bold text-primary-foreground">D</div>
          <span className="font-display text-2xl font-semibold">Dastak<span className="text-primary">.</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "bg-surface text-primary" }}>{n.label}</Link>)}
        </nav>
        <div className="relative flex items-center gap-2">
          <span className="mr-4 hidden items-center gap-2 text-xs text-muted-foreground xl:flex"><MapPin className="size-4 text-accent" />Koramangala, Bengaluru</span>
          <Button variant="ghost" size="icon" title="Notifications" aria-label="Notifications" onClick={() => { setOpen((o) => !o); markRead(); }} className="relative border border-line">
            <Bell />{unread > 0 && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />}
          </Button>
          <Button variant="ghost" size="icon" asChild className="relative border border-line">
            <Link to="/cart" title="Shopping bag" aria-label={`Cart${count ? `, ${count} items` : ""}`}><ShoppingBag />{count > 0 && <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{count}</span>}</Link>
          </Button>
          {open && <div className="absolute right-0 top-12 z-50 w-[min(320px,85vw)] rounded-lg border border-line bg-popover p-4 shadow-elevated"><h2 className="mb-3 font-display text-sm font-semibold">Notifications</h2>{notices.length === 0 ? <p className="text-sm text-muted-foreground">You’re all caught up.</p> : <ul className="max-h-80 space-y-3 overflow-auto">{notices.map((n) => <li key={n.id} className="border-b border-line pb-3 text-sm">{n.text}</li>)}</ul>}</div>}
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto pb-4 lg:hidden" aria-label="Mobile navigation">
        {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="shrink-0 text-sm text-muted-foreground" activeProps={{ className: "text-primary" }}>{n.label}</Link>)}
      </nav>
    </header>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-background"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12"><SiteHeader /><main>{children}</main><footer className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-line py-7 text-xs text-muted-foreground"><span>© 2026 Dastak · Bengaluru</span><div className="flex gap-6"><Link to="/orders" className="flex items-center gap-1.5 hover:text-foreground">Your orders <ArrowUpRight className="size-3" /></Link><Link to="/courier" className="flex items-center gap-1.5 hover:text-foreground">Send a parcel <ArrowUpRight className="size-3" /></Link></div></footer></div></div>;
}
