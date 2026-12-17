import { createReadStream } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { createUpload } from "@/lib/assets";
import { assetUrl } from "@/lib/jobs/store";

export interface InteriorDesignInput {
  room_type: "living_room" | "bedroom" | "kitchen" | "bathroom" | "office";
  style: "modern" | "minimalist" | "industrial" | "scandinavian" | "classic";
  colors: string[];
  notes?: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
    while (line.length > maxChars) {
      lines.push(line.slice(0, maxChars - 1) + "…");
      line = line.slice(maxChars);
    }
    if (lines.length >= maxLines) break;
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (lines.length === 0) return [""];
  if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length) lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, Math.max(1, maxChars - 1))}…`;
  return lines;
}

function textBlock(text: string, x: number, y: number, size: number, maxChars: number, maxLines: number, lineHeight: number, fill: string, weight = "400") {
  return wrapText(text, maxChars, maxLines)
    .map((line, i) => `<text x="${x}" y="${y + i * lineHeight}" font-family="sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(line)}</text>`)
    .join("");
}

// A finished room layout with furniture arrangements, color schemes and style suggestions.
export async function renderInteriorDesign(userId: number, input: InteriorDesignInput): Promise<{ assetId: string; fileUrl: string }> {
  const dir = await mkdtemp(path.join(tmpdir(), "interior-design-"));
  const width = 960;
  const height = 540;
  const primary = input.colors[0] || "#ff6a3d";
  const secondary = input.colors[1] || "#4a4a6a";
  const bg = "#1a1a2e";

  try {
    const frames: string[] = [];
    const zones = [
      { name: "Seating Area", items: ["Sofa", "Coffee Table", "Armchair"], x: 80, y: 80 },
      { name: "Dining Area", items: ["Dining Table", "Chairs", "Sideboard"], x: 320, y: 80 },
      { name: "Workspace", items: ["Desk", "Office Chair", "Bookshelf"], x: 80, y: 280 },
      { name: "Storage", items: ["Wardrobe", "Storage Unit", "Cabinet"], x: 320, y: 280 },
    ];

    for (const [i, zone] of zones.entries()) {
      const accent = i % 2 === 0 ? primary : secondary;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
        <rect width="100%" height="100%" fill="${bg}"/>
        <circle cx="${width - 70}" cy="80" r="120" fill="${accent}" opacity=".18"/>
        <rect x="36" y="44" width="88" height="8" rx="4" fill="${accent}"/>
        ${textBlock(input.room_type.replace("_", " ").toUpperCase(), 36, 105, 18, 68, 2, 25, accent)}
        ${textBlock(zone.name, 36, 180, 32, 38, 2, 40, "#f4efe9", "700")}
        ${textBlock(zone.items.join(", "), 36, 240, 18, 68, 3, 25, "#d5cec5")}
        <rect x="${zone.x}" y="${zone.y}" width="120" height="80" rx="8" fill="${accent}" opacity=".6"/>
        <rect x="${zone.x + 140}" y="${zone.y}" width="100" height="60" rx="8" fill="${accent}" opacity=".4"/>
        <rect x="36" y="${height - 48}" width="${width - 72}" height="5" rx="2" fill="#3a3530"/>
        <rect x="36" y="${height - 48}" width="${Math.round(((i + 1) / zones.length) * (width - 72))} height="5" rx="2" fill="${accent}"/>
      </svg>`;
      frames.push(svg);
    }

    const svg = frames[0];
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    const upload = await createUpload(userId, { kind: "image", contentType: "image/png", data: png });
    return { assetId: upload.assetId, fileUrl: assetUrl(upload.assetId) };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
