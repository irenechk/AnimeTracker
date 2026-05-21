import { useState } from "react";
import { WatchlistProvider } from "./context/WatchlistContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { CatalogPage } from "./components/CatalogPage";
import { WatchlistPage } from "./components/WatchlistPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("catalog");

  return (
    <ThemeProvider>
      <WatchlistProvider>
        <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main>
            {activeTab === "catalog" ? (
              <CatalogPage />
            ) : (
              <WatchlistPage setActiveTab={setActiveTab} />
            )}
          </main>
        </div>
      </WatchlistProvider>
    </ThemeProvider>
  );
}
