"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

const WIDTH = 3840;
const HEIGHT = 1620;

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
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function renderExperienceCanvas(
  canvas: HTMLCanvasElement,
  portrait: HTMLImageElement | null
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const exp = RESUME_DATA.experience;

  // Deep studio webpage backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  bgGrad.addColorStop(0, "#060a13");
  bgGrad.addColorStop(0.55, "#091120");
  bgGrad.addColorStop(1, "#070b15");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle cool/warm ambient accents behind page content
  const glowLeft = ctx.createRadialGradient(580, 760, 40, 580, 760, 760);
  glowLeft.addColorStop(0, "rgba(56, 189, 248, 0.10)");
  glowLeft.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glowRight = ctx.createRadialGradient(2100, 320, 40, 2100, 320, 900);
  glowRight.addColorStop(0, "rgba(251, 191, 36, 0.08)");
  glowRight.addColorStop(1, "rgba(251, 191, 36, 0)");
  ctx.fillStyle = glowRight;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // ==================== macOS BROWSER TOP CHROME ====================
  // 1) Tab strip (y: 0..84)
  ctx.fillStyle = "#121722";
  ctx.fillRect(0, 0, WIDTH, 84);

  // macOS Traffic lights
  const trafficLights = ["#ff5f57", "#febc2e", "#28c840"];
  trafficLights.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(58 + idx * 42, 42, 13, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active Browser Tab
  const activeTabX = 216;
  const activeTabW = 590;
  drawTopRoundedRect(ctx, activeTabX, 16, activeTabW, 68, 18);
  ctx.fillStyle = "#1d2536";
  ctx.fill();

  // Favicon PM monogram inside active tab
  drawRoundedRect(ctx, activeTabX + 26, 33, 34, 34, 8);
  ctx.fillStyle = "#fbbf24";
  ctx.fill();
  ctx.fillStyle = "#090d16";
  ctx.font = "800 18px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("PM", activeTabX + 30, 56);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "600 24px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText("Palanisamy M — Experience", activeTabX + 76, 58);

  // Close x on active tab
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 26px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("×", activeTabX + activeTabW - 44, 58);

  // Inactive Browser Tabs
  const tabs = ["Nutz Technovation · Team Lead", "GitHub · palanisamy-m"];
  tabs.forEach((label, idx) => {
    const tx = activeTabX + activeTabW + 18 + idx * 440;
    drawRoundedRect(ctx, tx, 20, 420, 56, 14);
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 22px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText(label, tx + 28, 55);
  });

  // '+' New Tab button
  const plusX = activeTabX + activeTabW + 18 + tabs.length * 440 + 16;
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 34px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("+", plusX, 58);

  // Right macOS status pill
  drawRoundedRect(ctx, WIDTH - 370, 22, 316, 42, 21);
  ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#6ee7b7";
  ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`● ${exp.period.toUpperCase()}`, WIDTH - 342, 50);

  // 2) Browser Navigation & URL Address Toolbar (y: 84..168)
  ctx.fillStyle = "#1d2536";
  ctx.fillRect(0, 84, WIDTH, 84);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 168);
  ctx.lineTo(WIDTH, 168);
  ctx.stroke();

  // Back / Forward / Reload navigation controls
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 38px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("‹", 48, 138);
  ctx.fillStyle = "#475569";
  ctx.fillText("›", 104, 138);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 32px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("↻", 162, 137);

  // Sidebar / Shield icon
  drawRoundedRect(ctx, 232, 108, 36, 36, 8);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Centered macOS Browser Omnibox / URL Bar
  const urlX = 760;
  const urlW = 2320;
  drawRoundedRect(ctx, urlX, 98, urlW, 56, 28);
  ctx.fillStyle = "#0e1420";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // SSL Lock icon + URL text
  ctx.fillStyle = "#34d399";
  ctx.font = "700 22px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("🔒", urlX + 30, 134);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "500 25px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText("palanisamy.dev", urlX + 76, 134);
  const domainW = ctx.measureText("palanisamy.dev").width;
  ctx.fillStyle = "#64748b";
  ctx.fillText("/professional-experience", urlX + 76 + domainW, 134);

  // Bookmark star on right side of URL bar
  ctx.fillStyle = "#fbbf24";
  ctx.font = "500 28px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("★", urlX + urlW - 56, 135);

  // Right browser action icons (Share / Plus / Tabs)
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 28px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("⎙", WIDTH - 208, 135);
  ctx.fillText("⊞", WIDTH - 134, 135);
  ctx.fillText("⋮", WIDTH - 68, 135);

  // ==================== LEFT COLUMN: PORTRAIT PHOTO CARD ====================
  const cardX = 84;
  const cardY = 212;
  const cardW = 990;
  const cardH = 1352;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 3;
  ctx.stroke();

  const imgPad = 32;
  const imgX = cardX + imgPad;
  const imgY = cardY + imgPad;
  const imgW = cardW - imgPad * 2;
  const imgH = cardH - 224;

  ctx.save();
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 26);
  ctx.clip();

  ctx.fillStyle = "#080c14";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  if (portrait && portrait.complete && portrait.naturalWidth > 0) {
    const imgAspect = portrait.naturalWidth / portrait.naturalHeight;
    const boxAspect = imgW / imgH;
    let drawW = imgW;
    let drawH = imgH;
    let offsetX = imgX;
    let offsetY = imgY;

    if (imgAspect > boxAspect) {
      drawH = imgH;
      drawW = imgH * imgAspect;
      offsetX = imgX - (drawW - imgW) / 2;
    } else {
      drawW = imgW;
      drawH = imgW / imgAspect;
      offsetY = imgY - (drawH - imgH) * 0.14;
    }

    ctx.drawImage(portrait, offsetX, offsetY, drawW, drawH);

    // Subtle bottom fade into caption area
    const vig = ctx.createLinearGradient(0, imgY + imgH - 180, 0, imgY + imgH);
    vig.addColorStop(0, "rgba(6, 10, 19, 0)");
    vig.addColorStop(1, "rgba(6, 10, 19, 0.72)");
    ctx.fillStyle = vig;
    ctx.fillRect(imgX, imgY + imgH - 180, imgW, 180);
  }
  ctx.restore();

  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 26);
  ctx.strokeStyle = "rgba(251, 191, 36, 0.30)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Name & Role caption under portrait
  const captionY = imgY + imgH + 64;
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 50px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(RESUME_DATA.name, cardX + 42, captionY);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "600 30px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(exp.role, cardX + 42, captionY + 46);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 25px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`${exp.company} · ${exp.location}`, cardX + 42, captionY + 88);

  // ==================== RIGHT COLUMN: PROFESSIONAL EXPERIENCE ====================
  const rightX = 1144;
  const rightMaxW = 2610;

  // Section Badge
  drawRoundedRect(ctx, rightX, 216, 445, 50, 25);
  ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#fbbf24";
  ctx.font = "700 25px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(exp.heading, rightX + 30, 250);

  // Role Heading
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 66px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(exp.role, rightX, 336);

  // Period + Company + Location
  ctx.fillStyle = "#fbbf24";
  ctx.font = "700 34px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(exp.period, rightX, 392);
  const periodW = ctx.measureText(exp.period).width;

  ctx.fillStyle = "#475569";
  ctx.fillText("   |   ", rightX + periodW, 392);
  const sepW = ctx.measureText("   |   ").width;

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 34px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`${exp.company}   |   ${exp.location}`, rightX + periodW + sepW, 392);

  // Divider
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(rightX, 424);
  ctx.lineTo(rightX + rightMaxW, 424);
  ctx.stroke();

  // Sharp, high-contrast bullet points
  let cursorY = 478;
  const bulletFont = "500 33px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  const lineHeight = 44;
  const bulletGap = 24;
  const textX = rightX + 38;
  const textMaxW = rightMaxW - 44;

  ctx.font = bulletFont;
  for (const bullet of exp.bullets) {
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(rightX + 12, cursorY - 10, 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f1f5f9";
    const lines = wrapTextLines(ctx, bullet, textMaxW);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], textX, cursorY + i * lineHeight);
    }
    cursorY += lines.length * lineHeight + bulletGap;
  }
}

export function useExperienceMonitorTexture(): THREE.CanvasTexture | null {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    renderExperienceCanvas(canvas, null);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    if (!texture) return;
    const canvas = texture.image as HTMLCanvasElement;
    let active = true;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      renderExperienceCanvas(canvas, img);
      texture.needsUpdate = true;
    };
    img.src = RESUME_DATA.experience.portrait;

    return () => {
      active = false;
    };
  }, [texture]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}
