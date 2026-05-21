import { useWatchlist } from "../context/WatchlistContext";
import { useTheme } from "../context/ThemeContext";
import { Tv, ListVideo, Sun, Moon, Zap } from "lucide-react";

export function Navbar({ activeTab, setActiveTab }) {
  const { totalEpisodes, watchlist } = useWatchlist();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "color-mix(in srgb, var(--surface) 85%, transparent)",
        borderColor: "var(--border)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center accent-glow"
            style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)" }}
          >
            <Tv size={17} className="text-white" />
          </div>
          <span className="font-display text-lg font-extrabold tracking-tight" style={{ color: "var(--text)" }}>
            Anime<span style={{ color: "var(--accent)" }}>Binge</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div
          className="flex items-center gap-1 rounded-xl p-1"
          style={{ backgroundColor: "var(--surface2)", border: "1px solid var(--border)" }}
        >
          {["catalog", "watchlist"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                backgroundColor: activeTab === tab ? "var(--accent)" : "transparent",
                color: activeTab === tab ? "#fff" : "var(--text-muted)",
                boxShadow: activeTab === tab ? "0 2px 12px var(--accent-glow)" : "none",
              }}
            >
              {tab === "watchlist" && <ListVideo size={13} />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {tab === "watchlist" && watchlist.length > 0 && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0 h-4 min-w-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: activeTab === "watchlist" ? "rgba(255,255,255,0.25)" : "var(--accent)", color: "#fff" }}
                >
                  {watchlist.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Episode badge */}
          {totalEpisodes > 0 && (
            <div
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: "var(--accent-light)",
                color: "var(--accent)",
                border: "1px solid var(--border)",
              }}
            >
              <Zap size={11} className="animate-pulse" />
              {totalEpisodes} eps queued
            </div>
          )}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "var(--surface2)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
