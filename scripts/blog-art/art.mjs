// Original vector illustrations for the three blog posts.
// Each returns SVG markup in a 1000 × 600 viewBox. Palette: site indigo, ink and white.
export const C = {
  iris: "#5756a6", ink: "#1d3041", white: "#ffffff",
  tint: "#f1f0fe", lav: "#e4e3fb", shadow: "#d9d8f6", bar: "#c9cfdc", barSoft: "#dfe3ea",
};

const card = (x, y, w, h, r = 24) =>
  `<rect x="${x + 16}" y="${y + 16}" width="${w}" height="${h}" rx="${r}" fill="${C.shadow}"/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${C.white}" stroke="${C.lav}" stroke-width="3"/>`;
const bar = (x, y, w, h = 16, fill = C.bar) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
const check = (x, y) =>
  `<rect x="${x}" y="${y}" width="38" height="38" rx="10" fill="${C.iris}"/>
   <path d="M${x + 10} ${y + 20} l7 7 l13 -15" fill="none" stroke="${C.white}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Google Business Profile checklist: a storefront pin on a simple map beside a completed checklist. */
export function profileChecklist() {
  const rows = [[250, 220], [310, 180], [370, 230], [430, 160]];
  return `
  <clipPath id="map"><rect x="40" y="70" width="560" height="460" rx="34"/></clipPath>
  <rect x="40" y="70" width="560" height="460" rx="34" fill="${C.tint}"/>
  <g clip-path="url(#map)" stroke="${C.white}" stroke-width="30" stroke-linecap="round" fill="none">
    <path d="M40 220 H600"/><path d="M40 420 H600"/><path d="M200 70 V530"/><path d="M430 70 V530"/>
    <path d="M0 600 L300 300" stroke-width="22"/>
  </g>
  <rect x="455" y="250" width="120" height="140" rx="16" fill="${C.lav}"/>
  <ellipse cx="318" cy="392" rx="58" ry="14" fill="${C.ink}" opacity="0.14"/>
  <path d="M318 388 C318 388 236 300 236 236 A82 82 0 1 1 400 236 C400 300 318 388 318 388 Z" fill="${C.iris}"/>
  <circle cx="318" cy="236" r="56" fill="${C.white}"/>
  <path d="M280 214 h76 l-6 -20 h-64 Z" fill="${C.ink}"/>
  <path d="M280 214 q9.5 14 19 0 q9.5 14 19 0 q9.5 14 19 0 q9.5 14 19 0" fill="${C.ink}"/>
  <rect x="288" y="226" width="60" height="38" rx="4" fill="${C.tint}" stroke="${C.ink}" stroke-width="4"/>
  <rect x="308" y="238" width="20" height="26" rx="3" fill="${C.ink}"/>
  ${card(560, 120, 380, 380)}
  ${bar(600, 162, 190, 20, C.ink)}
  ${rows.map(([y, w]) => `${check(600, y - 12)}${bar(656, y, w)}`).join("")}`;
}

/** GEO: a source page whose highlighted passage is linked to a numbered citation in an AI answer. */
export function aiCitations() {
  return `
  ${card(50, 100, 380, 420)}
  <circle cx="86" cy="134" r="8" fill="${C.bar}"/><circle cx="112" cy="134" r="8" fill="${C.bar}"/><circle cx="138" cy="134" r="8" fill="${C.bar}"/>
  <path d="M50 162 H430" stroke="${C.lav}" stroke-width="3"/>
  ${bar(86, 196, 220, 20, C.ink)}
  ${bar(86, 240, 300)}${bar(86, 272, 260)}
  <rect x="74" y="304" width="332" height="78" rx="14" fill="${C.lav}"/>
  <rect x="74" y="304" width="8" height="78" rx="4" fill="${C.iris}"/>
  ${bar(98, 322, 280, 16, C.iris)}${bar(98, 350, 220, 16, C.iris)}
  ${bar(86, 412, 290)}${bar(86, 444, 240)}
  ${card(570, 150, 380, 330)}
  <path d="M612 196 l9 -24 l9 24 l24 9 l-24 9 l-9 24 l-9 -24 l-24 -9 Z" fill="${C.iris}"/>
  ${bar(670, 196, 150, 18, C.ink)}
  ${bar(612, 260, 300)}${bar(612, 294, 250)}
  ${bar(612, 328, 210)}
  <rect x="834" y="318" width="52" height="38" rx="12" fill="${C.iris}"/>
  <text x="860" y="345" text-anchor="middle" font-family="Inter" font-weight="600" font-size="24" fill="${C.white}">1</text>
  ${bar(612, 378, 290)}${bar(612, 412, 200)}
  <path d="M406 343 C 520 343, 540 470, 680 470 S 860 420, 860 362" fill="none" stroke="${C.iris}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>
  <circle cx="406" cy="343" r="11" fill="${C.iris}"/>`;
}

/** AEO: a reader's question with a short, highlighted answer directly beneath it. */
export function answerStructure() {
  return `
  <path d="M190 70 H810 A60 60 0 0 1 810 190 H290 L240 226 L246 190 H190 A60 60 0 0 1 190 70 Z" fill="${C.ink}"/>
  <circle cx="200" cy="130" r="36" fill="${C.white}"/>
  <text x="200" y="146" text-anchor="middle" font-family="Inter" font-weight="600" font-size="46" fill="${C.ink}">?</text>
  ${bar(262, 112, 380, 18, C.white)}${bar(262, 140, 250, 18, "#8f99ad")}
  ${card(160, 254, 680, 300)}
  <rect x="196" y="290" width="608" height="118" rx="16" fill="${C.lav}"/>
  <rect x="196" y="290" width="10" height="118" rx="5" fill="${C.iris}"/>
  ${bar(232, 320, 520, 22, C.ink)}${bar(232, 360, 400, 22, C.ink)}
  ${bar(206, 442, 560, 14, C.barSoft)}${bar(206, 470, 500, 14, C.barSoft)}${bar(206, 498, 420, 14, C.barSoft)}`;
}
