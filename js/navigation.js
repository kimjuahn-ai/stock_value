export function clampSlide(index, total) { return Math.max(0, Math.min(total - 1, index)); }

export function getNavigationTarget(key, current, total) {
  if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(key)) return clampSlide(current + 1, total);
  if (["ArrowLeft", "ArrowUp", "PageUp"].includes(key)) return clampSlide(current - 1, total);
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return null;
}
