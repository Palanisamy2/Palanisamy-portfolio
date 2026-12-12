"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

export type MacBookBrowserTab = "stack" | "projects";

export const MB_TEX_W = 2880;
export const MB_TEX_H = 1800;
export const MB_PLANE_W = 0.408;
export const MB_PLANE_H = 0.256;

export interface PlaneHitRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function pxRectToPlane(rx: number, ry: number, rw: number, rh: number): PlaneHitRect {
  const cx = rx + rw / 2;
  const cy = ry + rh / 2;
  return {
    x: (cx / MB_TEX_W - 0.5) * MB_PLANE_W,
    y: (0.5 - cy / MB_TEX_H) * MB_PLANE_H,
    w: (rw / MB_TEX_W) * MB_PLANE_W,
    h: (rh / MB_TEX_H) * MB_PLANE_H,
  };
}

// Shared pixel rects so 3D click hitboxes match the rendered browser & project tabs 1:1
const BROWSER_TAB_RECTS: Record<MacBookBrowserTab, { x: number; y: number; w: number; h: number }> = {
  stack: { x: 256, y: 18, w: 560, h: 86 },
  projects: { x: 834, y: 18, w: 560, h: 86 },
};

const PROJECT_TAB_RECTS = [
  { x: 108, y: 270, w: 560, h: 98 },
  { x: 696, y: 270, w: 560, h: 98 },
  { x: 1284, y: 270, w: 560, h: 98 },
];

export const MACBOOK_BROWSER_HITBOXES: Array<{ id: MacBookBrowserTab; rect: PlaneHitRect }> = [
  { id: "stack", rect: pxRectToPlane(256, 18, 560, 86) },
  { id: "projects", rect: pxRectToPlane(834, 18, 560, 86) },
];

export const MACBOOK_PROJECT_HITBOXES: Array<{ idx: number; rect: PlaneHitRect }> =
  PROJECT_TAB_RECTS.map((r, idx) => ({
    idx,
    rect: pxRectToPlane(r.x, r.y, r.w, r.h),
  }));

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawTopRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderMacBookCanvas(
  canvas: HTMLCanvasElement,
  tab: MacBookBrowserTab,
  activeProject: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep crisp webpage background
  const bg = ctx.createLinearGradient(0, 0, MB_TEX_W, MB_TEX_H);
  bg.addColorStop(0, "#060a13");
  bg.addColorStop(0.55, "#091120");
  bg.addColorStop(1, "#070b15");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, MB_TEX_W, MB_TEX_H);

  // Subtle top-right & bottom-left glows
  const g1 = ctx.createRadialGradient(2400, 380, 40, 2400, 380, 950);
  g1.addColorStop(0, "rgba(251, 191, 36, 0.08)");
  g1.addColorStop(1, "rgba(251, 191, 36, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, MB_TEX_W, MB_TEX_H);

  const g2 = ctx.createRadialGradient(420, 1400, 40, 420, 1400, 950);
  g2.addColorStop(0, "rgba(56, 189, 248, 0.09)");
  g2.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, MB_TEX_W, MB_TEX_H);

  // ==================== macOS BROWSER TOP CHROME ====================
  // 1) Tab bar (y: 0..104)
  ctx.fillStyle = "#121722";
  ctx.fillRect(0, 0, MB_TEX_W, 104);

  const lights = ["#ff5f57", "#febc2e", "#28c840"];
  lights.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(64 + i * 50, 52, 16, 0, Math.PI * 2);
    ctx.fill();
  });

  // Render Stack & Projects Browser Tabs
  (
    [
      { id: "stack" as const, title: "Core Technical Stack" },
      { id: "projects" as const, title: "Featured Projects" },
    ] as const
  ).forEach((t) => {
    const r = BROWSER_TAB_RECTS[t.id];
    const isActive = tab === t.id;
    if (isActive) {
      drawTopRoundedRect(ctx, r.x, r.y, r.w, r.h, 22);
      ctx.fillStyle = "#1d2536";
      ctx.fill();
    } else {
      drawRoundedRect(ctx, r.x, r.y + 6, r.w, r.h - 16, 18);
      ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
      ctx.fill();
    }

    // Mini PM favicon
    drawRoundedRect(ctx, r.x + 28, r.y + 22, 42, 42, 10);
    ctx.fillStyle = isActive ? "#fbbf24" : "#334155";
    ctx.fill();
    ctx.fillStyle = isActive ? "#090d16" : "#e2e8f0";
    ctx.font = "800 21px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText("PM", r.x + 33, r.y + 50);

    ctx.fillStyle = isActive ? "#ffffff" : "#94a3b8";
    ctx.font = `${isActive ? "700" : "500"} 28px ui-sans-serif, system-ui, -apple-system, sans-serif`;
    ctx.fillText(t.title, r.x + 90, r.y + 52);

    if (isActive) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 32px ui-sans-serif, system-ui, sans-serif";
      ctx.fillText("×", r.x + r.w - 48, r.y + 53);
    }
  });

  // '+' New Tab button
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 42px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("+", 1424, 68);

  // Right status pill
  drawRoundedRect(ctx, MB_TEX_W - 410, 26, 354, 52, 26);
  ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(16, 185, 129, 0.38)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#6ee7b7";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("● PROD ONLINE", MB_TEX_W - 376, 60);

  // 2) Address Toolbar (y: 104..210)
  ctx.fillStyle = "#1d2536";
  ctx.fillRect(0, 104, MB_TEX_W, 106);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(MB_TEX_W, 210);
  ctx.stroke();

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 46px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("‹", 54, 172);
  ctx.fillStyle = "#475569";
  ctx.fillText("›", 122, 172);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 38px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("↻", 192, 171);

  // Centered macOS Omnibox
  const urlX = 480;
  const urlW = 1920;
  drawRoundedRect(ctx, urlX, 122, urlW, 70, 35);
  ctx.fillStyle = "#0d131f";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.font = "700 28px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("🔒", urlX + 36, 166);

  ctx.fillStyle = "#f1f5f9";
  ctx.font = "500 31px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText("palanisamy.dev", urlX + 90, 167);
  const dW = ctx.measureText("palanisamy.dev").width;
  ctx.fillStyle = "#64748b";
  ctx.fillText(
    tab === "projects" ? "/projects" : "/technical-stack",
    urlX + 90 + dW,
    167
  );

  ctx.fillStyle = "#fbbf24";
  ctx.font = "500 32px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("★", urlX + urlW - 64, 168);

  // Right browser action icons
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 34px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("⎙", MB_TEX_W - 236, 169);
  ctx.fillText("⊞", MB_TEX_W - 154, 169);
  ctx.fillText("⋮", MB_TEX_W - 76, 169);

  // ==================== BODY CONTENT ====================
  if (tab === "projects") {
    const project = RESUME_DATA.projects[activeProject] ?? RESUME_DATA.projects[0];

    // Project selector tabs
    PROJECT_TAB_RECTS.forEach((r, idx) => {
      const proj = RESUME_DATA.projects[idx];
      const active = idx === activeProject;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 24);
      ctx.fillStyle = active ? "#fbbf24" : "#0f172a";
      ctx.fill();
      if (!active) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      const shortTitle = proj.title.split(" ").slice(0, 2).join(" ");
      ctx.fillStyle = active ? "#090d16" : "#f1f5f9";
      ctx.font = "700 34px ui-sans-serif, system-ui, -apple-system, sans-serif";
      const tw = ctx.measureText(shortTitle).width;
      ctx.fillText(shortTitle, r.x + (r.w - tw) / 2, r.y + 60);
    });

    // Counter on top right
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 38px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(`0${activeProject + 1} / 0${RESUME_DATA.projects.length}`, MB_TEX_W - 310, 332);

    // Main project detail card
    const cardX = 108;
    const cardY = 416;
    const cardW = MB_TEX_W - 216;
    const cardH = MB_TEX_H - 492;

    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Tag pill
    ctx.fillStyle = "#fbbf24";
    ctx.font = "700 30px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(project.tag.toUpperCase(), cardX + 64, cardY + 90);

    // Project Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 66px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText(project.title, cardX + 64, cardY + 178);

    // Tech stack pills
    let chipX = cardX + 64;
    const chipY = cardY + 230;
    ctx.font = "600 30px ui-monospace, SFMono-Regular, Menlo, monospace";
    for (const tech of project.stack.slice(0, 7)) {
      const labelW = ctx.measureText(tech).width;
      const pillW = labelW + 56;
      if (chipX + pillW > cardX + cardW - 64) break;

      drawRoundedRect(ctx, chipX, chipY, pillW, 60, 16);
      ctx.fillStyle = "rgba(6, 182, 212, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.38)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#a5f3fc";
      ctx.fillText(tech, chipX + 28, chipY + 40);
      chipX += pillW + 20;
    }

    // Divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cardX + 64, cardY + 340);
    ctx.lineTo(cardX + cardW - 64, cardY + 340);
    ctx.stroke();

    // Project Highlights
    let hy = cardY + 420;
    ctx.font = "500 40px ui-sans-serif, system-ui, -apple-system, sans-serif";
    for (const h of project.highlights) {
      ctx.fillStyle = "#fbbf24";
      ctx.fillText("▸", cardX + 64, hy);

      ctx.fillStyle = "#f1f5f9";
      const lines = wrapTextLines(ctx, h, cardW - 200);
      lines.forEach((line, lIdx) => {
        ctx.fillText(line, cardX + 114, hy + lIdx * 56);
      });
      hy += lines.length * 56 + 44;
    }
  } else {
    // STACK VIEW (2x2 high-contrast grid)
    const padX = 108;

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 64px ui-sans-serif, system-ui, -apple-system, sans-serif";
    const prefix = "Core Technical ";
    ctx.fillText(prefix, padX, 326);
    const pw = ctx.measureText(prefix).width;
    ctx.fillStyle = "#fbbf24";
    ctx.fillText("Stack & Infra", padX + pw, 326);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 32px ui-monospace, SFMono-Regular, Menlo, monospace";
    const rightTxt = "Full-Stack • DevOps • Systems";
    const rw = ctx.measureText(rightTxt).width;
    ctx.fillText(rightTxt, MB_TEX_W - padX - rw, 324);

    const gridTop = 384;
    const colGap = 54;
    const rowGap = 50;
    const cardW = (MB_TEX_W - padX * 2 - colGap) / 2;
    const cardH = (MB_TEX_H - gridTop - 84 - rowGap) / 2;

    const accents = ["#34d399", "#fbbf24", "#38bdf8", "#a78bfa"];

    RESUME_DATA.skills.forEach((group, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = padX + col * (cardW + colGap);
      const cy = gridTop + row * (cardH + rowGap);

      drawRoundedRect(ctx, cx, cy, cardW, cardH, 36);
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Category Heading
      ctx.fillStyle = accents[idx % accents.length];
      ctx.font = "700 32px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(group.category.toUpperCase(), cx + 52, cy + 78);

      // Divider
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + 52, cy + 106);
      ctx.lineTo(cx + cardW - 52, cy + 106);
      ctx.stroke();

      // Skill chips (wrapped neatly inside card)
      let px = cx + 52;
      let py = cy + 148;
      ctx.font = "600 33px ui-sans-serif, system-ui, -apple-system, sans-serif";
      for (const skill of group.items) {
        const sw = ctx.measureText(skill).width;
        const pillW = sw + 58;
        const pillH = 68;
        if (px + pillW > cx + cardW - 52) {
          px = cx + 52;
          py += pillH + 22;
        }

        drawRoundedRect(ctx, px, py, pillW, pillH, 18);
        ctx.fillStyle = "#1e293b";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = "#f8fafc";
        ctx.fillText(skill, px + 29, py + 45);
        px += pillW + 22;
      }
    });
  }
}

export function useMacBookScreenTexture(
  tab: MacBookBrowserTab,
  activeProject: number
): THREE.CanvasTexture | null {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = MB_TEX_W;
    canvas.height = MB_TEX_H;
    renderMacBookCanvas(canvas, tab, activeProject);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!texture) return;
    const canvas = texture.image as HTMLCanvasElement;
    renderMacBookCanvas(canvas, tab, activeProject);
    texture.needsUpdate = true;
  }, [texture, tab, activeProject]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}
