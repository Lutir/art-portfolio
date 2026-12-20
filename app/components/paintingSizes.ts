import type { Artwork } from "@/data/artworks";

// Mirror the page padding and height limits in globals.css. The browser needs
// a width for srcset even when the painting is limited by viewport height.
const pageWidth = "calc(min(100vw, 1900px) - 2 * clamp(20px, 3.4vw, 64px))";

export function paintingSizes(
  { width, height }: Pick<Artwork, "width" | "height">,
  placement: "hero" | "detail",
) {
  const ratio = width / height;
  const mobile = "(max-width: 767px)";
  if (placement === "detail") {
    return `${mobile} ${pageWidth}, min(${pageWidth}, ${(82 * ratio).toFixed(2)}vh)`;
  }
  return `${mobile} min(${pageWidth}, ${(65 * ratio).toFixed(2)}svh), min(${pageWidth}, ${(70 * ratio).toFixed(2)}svh)`;
}
