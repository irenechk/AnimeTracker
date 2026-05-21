import { useWatchlist } from "../context/WatchlistContext";
import { GenreBadge } from "./GenreBadge";
import { Trash2, Tv, Clock, Star, ListVideo, Zap, TrendingUp } from "lucide-react";

export function WatchlistPage({ setActiveTab }) {
  const { watchlist, removeFromWatchlist, totalEpisodes } = useWatchlist();

  if (watchlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-2" style={{ color: "var(--text)" }}>My Watchlist</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Your queued anime series will appear here</p>
        </div>
        <div
          className="flex flex-col items-center justify-center py-28 rounded-3xl"
          style={{ backgroundColor: "var(--surface)", border: "1.5px dashed var(--border)" }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
            style={{ backgroundColor: "var(--surface2)" }}
          >
            <ListVideo size={32} style={{ color: "var(--text-muted)" }} />
          </div>
          <p className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>Your watchlist is empty</p>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>Browse the catalog and add shows you want to watch</p>
          <button
            onClick={() => setActiveTab("catalog")}
            className="px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all active:scale-95"
            style={{ background: "linear-gradient(135deg, var(--accent), #ec4899)", boxShadow: "0 4px 16px var(--accent-glow)" }}
          >
            Browse Catalog →
          </button>
        </div>
      </div>
    );
  }

  const avgRating = (watchlist.reduce((s, a) => s + a.rating, 0) / watchlist.length).toFixed(1);
  const estimatedHours = Math.round((totalEpisodes * 24) / 60);

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      {/* Header */}
      <div className="mb-8 relative">
        <div
          className="absolute -top-6 -right-4 w-48 h-24 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(circle, #ec4899, var(--accent))" }}
        />
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>My Queue</span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight mt-1 mb-2" style={{ color: "var(--text)" }}>
          Watchlist
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {watchlist.length} show{watchlist.length !== 1 ? "s" : ""} · {totalEpisodes} episodes total
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { icon: <Tv size={15} />, label: "Shows", value: watchlist.length, accent: false },
          { icon: <Clock size={15} />, label: "Episodes", value: totalEpisodes, accent: false },
          { icon: <Zap size={15} />, label: "Est. Hours", value: `~${estimatedHours}h`, accent: true },
          { icon: <Star size={15} />, label: "Avg Rating", value: avgRating, accent: false },
        ].map(({ icon, label, value, accent }) => (
          <div
            key={label}
            className="rounded-2xl p-4 flex flex-col gap-2"
            style={{
              backgroundColor: accent ? "var(--accent)" : "var(--surface)",
              border: "1.5px solid var(--border)",
              boxShadow: accent ? "0 4px 20px var(--accent-glow)" : "none",
            }}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color: accent ? "rgba(255,255,255,0.7)" : "var(--text-muted)" }}>
              {icon} {label}
            </div>
            <p className="text-2xl font-extrabold font-display" style={{ color: accent ? "#fff" : "var(--text)" }}>{value}</p>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="flex flex-col gap-2.5">
        {watchlist.map((anime, i) => (
          <div
            key={anime.id}
            className="flex items-center gap-4 p-3 pr-4 rounded-2xl transition-all duration-200 animate-slide-up group"
            style={{
              backgroundColor: "var(--surface)",
              border: "1.5px solid var(--border)",
              animationDelay: `${i * 50}ms`,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "0 4px 20px var(--accent-glow)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <img
              src={anime.image}
              alt={anime.title}
              className="w-14 h-20 object-cover rounded-xl flex-shrink-0"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate mb-1.5" style={{ color: "var(--text)" }}>{anime.title}</p>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <GenreBadge genre={anime.genre} />
                <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                  <Tv size={10} /> {anime.episodes} eps
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-yellow-500">
                  <Star size={10} fill="currentColor" /> {anime.rating}
                </span>
              </div>
              <p className="text-xs line-clamp-1" style={{ color: "var(--text-muted)" }}>{anime.description}</p>
            </div>

            {/* Progress bar (decorative) */}
            <div className="hidden sm:flex flex-col items-end gap-1.5 flex-shrink-0 w-20">
              <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Queue</span>
              <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "var(--surface2)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, (anime.episodes / 150) * 100)}%`,
                    background: "linear-gradient(90deg, var(--accent), #ec4899)",
                  }}
                />
              </div>
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{anime.episodes} eps</span>
            </div>

            <button
              onClick={() => removeFromWatchlist(anime.id)}
              className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-150 opacity-0 group-hover:opacity-100 active:scale-90"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#fee2e2"; e.currentTarget.style.color = "#dc2626"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
              aria-label={`Remove ${anime.title}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
