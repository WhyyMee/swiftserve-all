import { Button } from "@/components/ui/button";
import { createFileRoute, Link, Outlet, useMatch } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site-header";
import { movies } from "@/lib/data";

export const Route = createFileRoute("/movies")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Book movie tickets — Dastak" },
      { name: "description", content: "See what's now showing, pick a cinema, choose seats and book in seconds." },
      { property: "og:title", content: "Book movie tickets — Dastak" },
      { property: "og:description", content: "Now showing near you. Pick seats and book in seconds." },
    ],
  }),
  component: Movies,
});

function Movies() {
  const child = useMatch({ from: "/movies/$id", shouldThrow: false });
  const [lang, setLang] = useState("All");
  if (child) return <Outlet />;
  const langs = ["All", ...new Set(movies.map((m) => m.language))];
  return (
    <PageShell>
      <span className="text-xs font-semibold text-cinema">Movies</span>
      <h1 className="font-display text-4xl font-semibold tracking-tight">Now showing</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {langs.map((l) => (
          <Button variant="ghost" key={l} onClick={() => setLang(l)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-ink/5 ${lang === l ? "bg-cinema text-primary-foreground" : "bg-paper/70"}`}>{l}</Button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {movies.filter((m) => lang === "All" || m.language === lang).map((m) => (
          <Link key={m.id} to="/movies/$id" params={{ id: m.id }} className="glass h-auto whitespace-normal flex gap-5 p-5">
            <img src={m.poster} alt={m.title} width={672} height={992} loading="lazy" className="aspect-[2/3] w-24 sm:w-36 rounded-xl object-cover" />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="font-display text-xl font-semibold">{m.title}</div>
              <div className="text-sm text-ink/55">{m.genre} · {m.language} · {m.duration} · {m.cert}</div>
              <div className="mt-1 text-sm font-semibold text-cinema">★ {m.rating}/10</div>
              <p className="mt-3 text-sm text-ink/70">{m.synopsis}</p>
              <span className="mt-4 rounded-[10px] bg-cinema px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">Book tickets</span>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
