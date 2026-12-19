// Brand marks from the Iris kit (public/brand). The wordmark already contains
// the name "Tariq Riaz Dina", so it carries the accessible name via alt text
// and no extra visible or aria label is added next to it.
const RATIO = 3959 / 640;
// `lazy` for copies that are never on screen at load (footer, closing CTA), so
// the browser does not fetch them alongside the CSS and fonts the page needs first.
export default function Logo({ variant = "iris", height = 30, alt = "Tariq Riaz Dina", lazy = false }) {
  const file = variant === "white" ? "Tariq-Riaz-Dina-Horizontal-White.svg" : "Tariq-Riaz-Dina-Horizontal-Iris.svg";
  return <img src={`/brand/${file}`} alt={alt} width={Math.round(height * RATIO)} height={height} className="logo-img" loading={lazy ? "lazy" : undefined} />;
}
export function Mark({ variant = "iris", height = 26, alt = "", lazy = false }) {
  const file = variant === "white" ? "TRD-White.svg" : "TRD-Iris.svg";
  return <img src={`/brand/${file}`} alt={alt} width={Math.round((height * 1152) / 512)} height={height} loading={lazy ? "lazy" : undefined} />;
}
