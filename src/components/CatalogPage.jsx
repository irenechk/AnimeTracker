import { useState } from "react";
import { useFetchAnime } from "../hooks/useFetchAnime";
import { AnimeCard } from "./AnimeCard";
import { Loader2, SearchX, Sparkles } from "lucide-react";

const ALL = "All";

export function CatalogPage() {
  const { shows, loading, error } = useFetchAnime();
  const [activeGenre, setActiveGenre] = useState(ALL);
  const [search, setSearch] = useState("");

  const genres = [ALL, ...new Set(shows.map((s) => s.genre))];

  const filtered = shows.filter((s) => {
    const matchGenre = activeGenre === ALL || s.genre === activeGenre;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      {/* Hero header */}
      <div className="mb-10 relative">
        {/* Decorative glow blob */}
        <div
          className="absolute -top-8 -left-8 w-64 h-32 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--accent), #ec4899)" }}
        />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} style={{ color: "var(--accent)" }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Anime Catalog
            </span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-2" style={{ color: "var(--text)" }}>
            Discover Your Next<br />
            <span style={{ background: "linear-gradient(135deg, var(--accent), #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Binge Watch
            </span>
          </h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {shows.length} series across {new Set(shows.map(s => s.genre)).size} genres
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-3.5 text-sm rounded-2xl focus:outline-none focus:ring-2 transition-all"
          style={{
            backgroundColor: "var(--surface)",
            border: "1.5px solid var(--border)",
            color: "var(--text)",
            focusRingColor: "var(--accent)",
          }}
          onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "0 0 0 3px var(--accent-glow)"; }}
          onBlur={(e) => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold px-2 py-0.5 rounded-md"
            style={{ color: "var(--text-muted)", backgroundColor: "var(--surface2)" }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Genre pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveGenre(genre)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95"
            style={
              activeGenre === genre
                ? { background: "linear-gradient(135deg, var(--accent), #ec4899)", color: "#fff", boxShadow: "0 4px 12px var(--accent-glow)", border: "1.5px solid transparent" }
                : { backgroundColor: "var(--surface)", color: "var(--text-muted)", border: "1.5px solid var(--border)" }
            }
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32" style={{ color: "var(--text-muted)" }}>
          <div className="relative mb-4">
            <Loader2 size={36} className="animate-spin" style={{ color: "var(--accent)" }} />
          </div>
          <p className="text-sm font-medium">Fetching catalog...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-2xl p-4 text-sm" style={{ backgroundColor: "#fee2e2", color: "#991b1b" }}>
          {error}
        </div>
      )}

      {/* No results */}
      {!loading && !error && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32" style={{ color: "var(--text-muted)" }}>
          <SearchX size={36} className="mb-3 opacity-50" />
          <p className="font-semibold">No anime found for "{search}"</p>
          <p className="text-xs mt-1">Try a different keyword or genre</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && filtered.length > 0 && (
        <>
          <p className="text-xs font-semibold mb-4" style={{ color: "var(--text-muted)" }}>
            Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((anime, i) => (
              <div key={anime.id} style={{ animationDelay: `${i * 40}ms` }}>
                <AnimeCard anime={anime} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
