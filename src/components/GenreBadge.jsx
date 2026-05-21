const GENRE_MAP = {
  Action:   { bg: "#fee2e2", text: "#991b1b", darkBg: "#3f1515", darkText: "#fca5a5" },
  Fantasy:  { bg: "#ede9fe", text: "#5b21b6", darkBg: "#2e1065", darkText: "#c4b5fd" },
  Shonen:   { bg: "#ffedd5", text: "#9a3412", darkBg: "#431407", darkText: "#fdba74" },
  Romance:  { bg: "#fce7f3", text: "#9d174d", darkBg: "#500724", darkText: "#f9a8d4" },
  Thriller: { bg: "#dbeafe", text: "#1e40af", darkBg: "#1e3a8a", darkText: "#93c5fd" },
  "Sci-Fi": { bg: "#dcfce7", text: "#166534", darkBg: "#14532d", darkText: "#86efac" },
  Comedy:   { bg: "#fef9c3", text: "#854d0e", darkBg: "#422006", darkText: "#fde047" },
};

export function GenreBadge({ genre, size = "sm" }) {
  const colors = GENRE_MAP[genre] || { bg: "#f1f5f9", text: "#475569", darkBg: "#1e293b", darkText: "#94a3b8" };
  const isDark = document.documentElement.classList.contains("dark");
  const bg = isDark ? colors.darkBg : colors.bg;
  const text = isDark ? colors.darkText : colors.text;

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full ${size === "sm" ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1"}`}
      style={{ backgroundColor: bg, color: text }}
    >
      {genre}
    </span>
  );
}
