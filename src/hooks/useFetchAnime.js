import { useState, useEffect } from "react";
import animeList from "../data/animeList.json";

export function useFetchAnime() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulates an async fetch — replace with real fetch() call in production:
    // const res = await fetch("/api/anime"); const data = await res.json();
    const timer = setTimeout(() => {
      try {
        setShows(animeList);
        setLoading(false);
      } catch (err) {
        setError("Failed to load anime catalog.");
        setLoading(false);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  return { shows, loading, error };
}
