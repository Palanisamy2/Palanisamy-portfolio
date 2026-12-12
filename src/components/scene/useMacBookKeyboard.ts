"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface KeyCapSpec {
  id: string;
  x: number;
  z: number;
  w: number;
  h: number;
  label: string;
  subLabel?: string;
  align?: "left" | "center" | "right";
  isTouchId?: boolean;
  isFunction?: boolean;
}

const TOTAL_U = 14.5;
const TOTAL_V = 5.65;
const PITCH_X = 0.021;
const PITCH_Z = 0.0196;
const GAP = 0.0018;

export const KB_WIDTH = TOTAL_U * PITCH_X;
export const KB_DEPTH = TOTAL_V * PITCH_Z;
export const KB_CENTER_Z = 0.082;

interface RawKeyDef {
  u: number;
  label: string;
  subLabel?: string;
  align?: "left" | "center" | "right";
  isTouchId?: boolean;
  splitHalf?: Array<{ label: string }>;
}

const US_ROWS: Array<{ v: number; isFunction?: boolean; keys: RawKeyDef[] }> = [
  {
    v: 0.65,
    isFunction: true,
    keys: [
      { u: 1.45, label: "esc", align: "left" },
      { u: 1.0, label: "F1" },
      { u: 1.0, label: "F2" },
      { u: 1.0, label: "F3" },
      { u: 1.0, label: "F4" },
      { u: 1.0, label: "F5" },
      { u: 1.0, label: "F6" },
      { u: 1.0, label: "F7" },
      { u: 1.0, label: "F8" },
      { u: 1.0, label: "F9" },
      { u: 1.0, label: "F10" },
      { u: 1.0, label: "F11" },
      { u: 1.0, label: "F12" },
      { u: 1.05, label: "", isTouchId: true },
    ],
  },
  {
    v: 1.0,
    keys: [
      { u: 1.0, label: "`", subLabel: "~" },
      { u: 1.0, label: "1", subLabel: "!" },
      { u: 1.0, label: "2", subLabel: "@" },
      { u: 1.0, label: "3", subLabel: "#" },
      { u: 1.0, label: "4", subLabel: "$" },
      { u: 1.0, label: "5", subLabel: "%" },
      { u: 1.0, label: "6", subLabel: "^" },
      { u: 1.0, label: "7", subLabel: "&" },
      { u: 1.0, label: "8", subLabel: "*" },
      { u: 1.0, label: "9", subLabel: "(" },
      { u: 1.0, label: "0", subLabel: ")" },
      { u: 1.0, label: "-", subLabel: "_" },
      { u: 1.0, label: "=", subLabel: "+" },
      { u: 1.5, label: "delete", align: "right" },
    ],
  },
  {
    v: 1.0,
    keys: [
      { u: 1.5, label: "tab", align: "left" },
      { u: 1.0, label: "Q" },
      { u: 1.0, label: "W" },
      { u: 1.0, label: "E" },
      { u: 1.0, label: "R" },
      { u: 1.0, label: "T" },
      { u: 1.0, label: "Y" },
      { u: 1.0, label: "U" },
      { u: 1.0, label: "I" },
      { u: 1.0, label: "O" },
      { u: 1.0, label: "P" },
      { u: 1.0, label: "[", subLabel: "{" },
      { u: 1.0, label: "]", subLabel: "}" },
      { u: 1.0, label: "\\", subLabel: "|" },
    ],
  },
  {
    v: 1.0,
    keys: [
      { u: 1.75, label: "caps lock", align: "left" },
      { u: 1.0, label: "A" },
      { u: 1.0, label: "S" },
      { u: 1.0, label: "D" },
      { u: 1.0, label: "F" },
      { u: 1.0, label: "G" },
      { u: 1.0, label: "H" },
      { u: 1.0, label: "J" },
      { u: 1.0, label: "K" },
      { u: 1.0, label: "L" },
      { u: 1.0, label: ";", subLabel: ":" },
      { u: 1.0, label: "'", subLabel: '"' },
      { u: 1.75, label: "return", align: "right" },
    ],
  },
  {
    v: 1.0,
    keys: [
      { u: 2.25, label: "shift", align: "left" },
      { u: 1.0, label: "Z" },
      { u: 1.0, label: "X" },
      { u: 1.0, label: "C" },
      { u: 1.0, label: "V" },
      { u: 1.0, label: "B" },
      { u: 1.0, label: "N" },
      { u: 1.0, label: "M" },
      { u: 1.0, label: ",", subLabel: "<" },
      { u: 1.0, label: ".", subLabel: ">" },
      { u: 1.0, label: "/", subLabel: "?" },
      { u: 2.25, label: "shift", align: "right" },
    ],
  },
  {
    v: 1.0,
    keys: [
      { u: 1.0, label: "fn", align: "left" },
      { u: 1.0, label: "control", subLabel: "⌃" },
      { u: 1.0, label: "option", subLabel: "⌥" },
      { u: 1.25, label: "command", subLabel: "⌘" },
      { u: 5.0, label: "" },
      { u: 1.25, label: "command", subLabel: "⌘" },
      { u: 1.0, label: "option", subLabel: "⌥" },
      { u: 1.0, label: "◀" },
      { u: 1.0, label: "", splitHalf: [{ label: "▲" }, { label: "▼" }] },
      { u: 1.0, label: "▶" },
    ],
  },
];

export function buildUSKeyboardKeys(): KeyCapSpec[] {
  const list: KeyCapSpec[] = [];
  const startX = -KB_WIDTH / 2;
  const startZ = KB_CENTER_Z - KB_DEPTH / 2;
  let cursorV = 0;

  US_ROWS.forEach((row, rIdx) => {
    let cursorU = 0;
    row.keys.forEach((k, kIdx) => {
      const centerX = startX + (cursorU + k.u / 2) * PITCH_X;
      const w = k.u * PITCH_X - GAP;

      if (k.splitHalf) {
        const halfH = (row.v * PITCH_Z - GAP * 1.4) / 2;
        list.push({
          id: `r${rIdx}-k${kIdx}-up`,
          x: centerX,
          z: startZ + (cursorV + 0.25) * PITCH_Z,
          w,
          h: halfH,
          label: k.splitHalf[0].label,
          align: "center",
        });
        list.push({
          id: `r${rIdx}-k${kIdx}-dn`,
          x: centerX,
          z: startZ + (cursorV + 0.75) * PITCH_Z,
          w,
          h: halfH,
          label: k.splitHalf[1].label,
          align: "center",
        });
      } else {
        list.push({
          id: `r${rIdx}-k${kIdx}`,
          x: centerX,
          z: startZ + (cursorV + row.v / 2) * PITCH_Z,
          w,
          h: row.v * PITCH_Z - GAP,
          label: k.label,
          subLabel: k.subLabel,
          align: k.align ?? "center",
          isTouchId: k.isTouchId,
          isFunction: row.isFunction,
        });
      }
      cursorU += k.u;
    });
    cursorV += row.v;
  });

  return list;
}

const TEX_W = 2048;
const TEX_H = 744;

function renderKeyLegendTexture(keys: KeyCapSpec[]): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, TEX_W, TEX_H);

  const startX = -KB_WIDTH / 2;
  const startZ = KB_CENTER_Z - KB_DEPTH / 2;

  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
  ctx.shadowBlur = 7;

  for (const key of keys) {
    const cx = ((key.x - startX) / KB_WIDTH) * TEX_W;
    const cy = ((key.z - startZ) / KB_DEPTH) * TEX_H;
    const kw = (key.w / KB_WIDTH) * TEX_W;
    const kh = (key.h / KB_DEPTH) * TEX_H;

    if (key.isTouchId) {
      // Glowing Touch ID circular sensor ring
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(kw, kh) * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    }

    if (!key.label && !key.subLabel) continue;

    ctx.fillStyle = "#ffffff";

    // Keys with dual symbol + digit/char (e.g. ! / 1)
    if (key.subLabel && key.label.length === 1 && !["⌃", "⌥", "⌘"].includes(key.subLabel)) {
      ctx.textAlign = "center";
      ctx.font = "600 26px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillText(key.subLabel, cx, cy - kh * 0.21);
      ctx.font = "700 32px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillText(key.label, cx, cy + kh * 0.19);
      continue;
    }

    // Modifier keys with symbol + word (control/option/command)
    if (key.subLabel && ["⌃", "⌥", "⌘"].includes(key.subLabel)) {
      ctx.textAlign = "right";
      ctx.font = "600 22px ui-sans-serif, system-ui, sans-serif";
      ctx.fillText(key.subLabel, cx + kw * 0.38, cy - kh * 0.22);

      ctx.textAlign = "center";
      ctx.font = "600 18px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillText(key.label, cx, cy + kh * 0.22);
      continue;
    }

    // Standard single-label keys
    const isWordKey = key.label.length > 1 && !key.isFunction;
    if (key.isFunction) {
      ctx.font = "600 20px ui-sans-serif, system-ui, -apple-system, sans-serif";
    } else if (isWordKey) {
      ctx.font = "600 20px ui-sans-serif, system-ui, -apple-system, sans-serif";
    } else if (["◀", "▲", "▼", "▶"].includes(key.label)) {
      ctx.font = "700 20px ui-sans-serif, system-ui, sans-serif";
    } else {
      ctx.font = "700 36px ui-sans-serif, system-ui, -apple-system, sans-serif";
    }

    if (key.align === "left") {
      ctx.textAlign = "left";
      ctx.fillText(key.label, cx - kw * 0.36, cy + (key.isFunction ? 0 : kh * 0.16));
    } else if (key.align === "right") {
      ctx.textAlign = "right";
      ctx.fillText(key.label, cx + kw * 0.36, cy + kh * 0.16);
    } else {
      ctx.textAlign = "center";
      ctx.fillText(key.label, cx, cy);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function useMacBookKeyboard() {
  const keys = useMemo(() => buildUSKeyboardKeys(), []);
  const legendTexture = useMemo(() => renderKeyLegendTexture(keys), [keys]);

  useEffect(() => {
    return () => {
      legendTexture?.dispose();
    };
  }, [legendTexture]);

  return { keys, legendTexture };
}
