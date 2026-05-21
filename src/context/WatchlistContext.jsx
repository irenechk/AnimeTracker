import { createContext, useContext, useState, useCallback } from "react";

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = useCallback((anime) => {
    setWatchlist((prev) =>
      prev.find((a) => a.id === anime.id) ? prev : [...prev, anime]
    );
  }, []);

  const removeFromWatchlist = useCallback((id) => {
    setWatchlist((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const isInWatchlist = useCallback(
    (id) => watchlist.some((a) => a.id === id),
    [watchlist]
  );

  const totalEpisodes = watchlist.reduce((sum, a) => sum + a.episodes, 0);

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, totalEpisodes }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlist must be used within WatchlistProvider");
  return ctx;
}
