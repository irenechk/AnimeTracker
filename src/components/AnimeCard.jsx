import { GenreBadge } from "./GenreBadge";
import { useWatchlist } from "../context/WatchlistContext";
import { Plus, Check, Star, Tv } from "lucide-react";

export function AnimeCard({ anime }) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const inList = isInWatchlist(anime.id);

  const handleToggle = () => {
    inList ? removeFromWatchlist(anime.id) : addToWatchlist(anime);
  };

  return (
    <div
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer animate-fade-in"
      style={{
        backgroundColor: "var(--surface)",
        border: inList ? "1.5px solid var(--accent)" : "1.5px solid var(--border)",
        boxShadow: inList ? "0 0 20px var(--accent-glow)" : "none",
        transform: "translateY(0)",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = inList ? "0 12px 40px var(--accent-glow)" : "0 12px 32px rgba(0,0,0,0.12)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = inList ? "0 0 20px var(--accent-glow)" : "none"; }}
    >
      {/* Poster */}
      <div className="relative h-52 overflow-hidden" style={{ backgroundColor: "var(--surface2)" }}>
        <img
          src={anime.image}
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { e.target.style.display = "none"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Rating */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-full">
          <Star size={9} fill="currentColor" />
          {anime.rating}
        </div>

        {/* In-list chip */}
        {inList && (
          <div
            className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
            style={{ backgroundColor: "var(--accent)", color: "#fff" }}
          >
            ✓ Added
          </div>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white font-bold text-sm leading-tight line-clamp-2 drop-shadow">{anime.title}</p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-3 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <GenreBadge genre={anime.genre} />
          <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
            <Tv size={10} /> {anime.episodes} eps
          </span>
        </div>
        <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
          {anime.description}
        </p>
      </div>

      {/* Footer */}
      <div className="px-3 pb-3">
        <button
          onClick={handleToggle}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95"
          style={
            inList
              ? { backgroundColor: "var(--accent-light)", color: "var(--accent)", border: "1px solid var(--border)" }
              : { background: "linear-gradient(135deg, var(--accent), #ec4899)", color: "#fff", border: "none", boxShadow: "0 4px 12px var(--accent-glow)" }
          }
        >
          {inList ? <><Check size={12} /> In Watchlist</> : <><Plus size={12} /> Add to Watchlist</>}
        </button>
      </div>
    </div>
  );
}
