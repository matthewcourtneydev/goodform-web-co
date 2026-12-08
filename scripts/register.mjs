// Writes docs/ARTWORK_REGISTER.md from src/data/artwork.js (npm run register).
import { writeFileSync } from "node:fs";
import { artworkList, retiredPlacements } from "../src/data/artwork.js";

const cell = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const asset = (i) =>
  i.final
    ? `\`${i.final.src}\` (${i.final.width} × ${i.final.height}), final (${i.source})`
    : i.current
      ? `\`${i.current.src}\` (${i.current.width} × ${i.current.height}), temporary`
      : "None yet";
const status = (i) => (i.final ? "Final" : i.current ? "Temporary" : "Empty");

const pages = [...new Set(artworkList.map((item) => item.page))];
const counts = artworkList.reduce(
  (acc, item) => ({ ...acc, [item.kind]: (acc[item.kind] || 0) + 1 }),
  {},
);

let md = `# Artwork register

Generated from \`src/data/artwork.js\` by \`npm run register\`. Edit the data file, not this one.

Artwork integration, 2026-12-05. Placements marked **Final** show the owner-supplied illustration
(original PNG, unmodified; the slot takes the artwork's own proportions). **Temporary** placements still
show an existing image as a stand-in; **Empty** placements have no artwork yet.

In previews, an empty placement shows a hatched box labelled with its ID and a temporary image is tagged
"temporary artwork"; final artwork has no tag. In a production build an empty placement renders nothing.

${artworkList.length} placements: ${Object.entries(counts)
  .map(([kind, n]) => `${n} ${kind.toLowerCase()}${n > 1 ? "s" : ""}`)
  .join(", ")}: ${artworkList.filter((i) => i.final).length} final, ${artworkList.filter((i) => !i.final && i.current).length} temporary, ${artworkList.filter((i) => !i.final && !i.current).length} empty.

| ID | Page | Section | Type | Status | Asset |
| --- | --- | --- | --- | --- | --- |
${artworkList.map((i) => `| ${i.id} | ${cell(i.page)} | ${cell(i.section)} | ${i.kind} | ${status(i)} | ${cell((i.final || i.current)?.src.split("/").pop() || "none")} |`).join("\n")}

Removed placements (owner, 2026-12-05):

${Object.entries(retiredPlacements).map(([id, why]) => `- **${id}**: ${why}`).join("\n")}
`;

for (const page of pages) {
  md += `\n## ${page}\n`;
  for (const i of artworkList.filter((item) => item.page === page)) {
    md += `
### ${i.id}: ${i.section}

| | |
| --- | --- |
| Type | ${i.kind} |
| Purpose | ${cell(i.purpose)} |
| Placement | ${cell(i.placement)} |
| Aspect ratio | ${i.ratio.replace(/\s/g, "")} |
| Desktop (1440px) | ${cell(i.desktop)} |
| Mobile (390px) | ${cell(i.mobile)} |
| Surrounding colours | ${cell(i.background)} |
| Transparency and layering | ${cell(i.layering)} |
| Status | ${status(i)} |
| Asset | ${cell(asset(i))} |
| Alt text | ${i.final ? cell(i.alt || "Empty (decorative)") : ""} |
| Note | ${cell(i.note)} |
`;
  }
}

writeFileSync(new URL("../docs/ARTWORK_REGISTER.md", import.meta.url), md);
console.log(`docs/ARTWORK_REGISTER.md: ${artworkList.length} placements`);
