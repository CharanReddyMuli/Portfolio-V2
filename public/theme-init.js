// Shared with the notes reader. Fails safely when browser storage is unavailable.
try {
  const theme = JSON.parse(
    localStorage.getItem("charan-portfolio-preferences-v2") || "{}",
  ).theme;
  document.documentElement.dataset.theme = [
    "paper",
    "midnight",
    "forest",
    "rose",
  ].includes(theme)
    ? theme
    : "midnight";
} catch {
  document.documentElement.dataset.theme = "midnight";
}
