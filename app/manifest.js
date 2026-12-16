import { site } from "@/lib/site";
export default function manifest() {
  return {
    name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#5756A6",
    icons: [
      { src: "/icons/TRD-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/TRD-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
