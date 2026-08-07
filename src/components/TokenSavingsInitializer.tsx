"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function TokenSavingsInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.getElementById("token-savings");
    if (!root) return;

    const numberEl = root.querySelector(".home_why_tokens_numbers");
    if (!numberEl) return;

    const TOTAL_AT_ANCHOR = Number(root.getAttribute("data-anchor-total") || 0);
    const ANCHOR_MS = Date.parse(root.getAttribute("data-anchor-time") || "");
    const DAILY_RATE = Number(root.getAttribute("data-daily-rate") || 0);
    const VARIANCE = Number(root.getAttribute("data-variance") || 0.08);

    if (!TOTAL_AT_ANCHOR || !ANCHOR_MS || !DAILY_RATE) return;

    const BASE_PER_SEC = DAILY_RATE / 86400;
    const TAU = Math.PI * 2;

    const CYCLE_MS = 3500;
    const MIN_ANIM_MS = 900;
    const MAX_ANIM_MS = 1700;

    let currentCycle = -1;
    let columns: any[] = [];
    let currentDisplayValue = 0;

    function hash01(n: number) {
      const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453123;
      return x - Math.floor(x);
    }

    function integratedTotal(elapsedSec: number) {
      const a1 = VARIANCE * 0.65;
      const a2 = VARIANCE * 0.35;
      const p1 = 67;
      const p2 = 19;
      const phase2 = 1.2;

      const wobble1 = a1 * (p1 / TAU) * (1 - Math.cos((TAU * elapsedSec) / p1));
      const wobble2 = a2 * (p2 / TAU) * (
        Math.cos(phase2) - Math.cos((TAU * elapsedSec) / p2 + phase2)
      );

      return TOTAL_AT_ANCHOR + (BASE_PER_SEC * elapsedSec) + (BASE_PER_SEC * (wobble1 + wobble2));
    }

    function formatValue(n: number) {
      return Math.floor(n).toLocaleString("en-US");
    }

    function buildReel(startDigit: number) {
      const digitWrap = document.createElement("span");
      digitWrap.className = "token-digit";

      const reel = document.createElement("span");
      reel.className = "token-reel";

      for (let r = 0; r < 3; r++) {
        for (let i = 0; i < 10; i++) {
          const cell = document.createElement("span");
          cell.className = "token-cell";
          cell.textContent = String(i);
          reel.appendChild(cell);
        }
      }

      digitWrap.appendChild(reel);
      const obj = { type: "digit", el: digitWrap, reel, digit: startDigit };
      setReelInstant(obj, startDigit);
      return obj;
    }

    function buildSeparator(char: string) {
      const sep = document.createElement("span");
      sep.className = "token-sep";
      sep.textContent = char;
      return { type: "sep", el: sep, char };
    }

    function setReelInstant(col: any, digit: number) {
      col.reel.style.transition = "none";
      col.reel.style.transform = "translateY(-" + ((10 + digit) * 1.05) + "em)";
      col.digit = digit;
    }

    let activeTimers: any[] = [];

    function animateReel(col: any, targetDigit: number, duration: number, delay: number) {
      const currentDigit = col.digit;
      const steps = (targetDigit - currentDigit + 10) % 10;
      const targetIndex = 10 + currentDigit + steps;

      col.reel.style.transition = "none";
      col.reel.style.transform = "translateY(-" + ((10 + currentDigit) * 1.05) + "em)";

      requestAnimationFrame(() => {
        col.reel.style.transition = "transform " + duration + "ms cubic-bezier(0.16, 1, 0.3, 1) " + delay + "ms";
        col.reel.style.transform = "translateY(-" + (targetIndex * 1.05) + "em)";
      });

      const timer = setTimeout(() => {
        setReelInstant(col, targetDigit);
      }, duration + delay + 40);

      activeTimers.push(timer);
    }

    function ensureStructure(str: string) {
      const shape = str.replace(/[0-9]/g, "0");
      const currentShape = columns.map(c => c.type === "digit" ? "0" : c.char).join("");

      if (columns.length && currentShape === shape) return;

      numberEl!.innerHTML = "";
      columns = [];

      for (const ch of str) {
        if (/\d/.test(ch)) {
          const col = buildReel(Number(ch));
          columns.push(col);
          numberEl!.appendChild(col.el);
        } else {
          const col = buildSeparator(ch);
          columns.push(col);
          numberEl!.appendChild(col.el);
        }
      }
    }

    function setInstantValue(value: number) {
      const str = formatValue(value);
      ensureStructure(str);

      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        const col = columns[i];
        if (col && col.type === "digit" && /\d/.test(ch)) {
          setReelInstant(col, Number(ch));
        }
      }

      currentDisplayValue = Math.floor(value);
    }

    function animateToValue(value: number, duration: number) {
      const toStr = formatValue(value);
      ensureStructure(toStr);

      for (let i = 0; i < toStr.length; i++) {
        const ch = toStr[i];
        const col = columns[i];

        if (!col || col.type !== "digit" || !/\d/.test(ch)) continue;

        const placeFromRight = toStr.length - i - 1;
        const delay = Math.min(placeFromRight * 35, 180);
        animateReel(col, Number(ch), duration, delay);
      }

      currentDisplayValue = Math.floor(value);
    }

    function getCycle(nowMs: number) {
      const elapsedMs = Math.max(0, nowMs - ANCHOR_MS);
      const cycleIndex = Math.floor(elapsedMs / CYCLE_MS);
      const cycleStartMs = ANCHOR_MS + cycleIndex * CYCLE_MS;
      const cycleEndMs = cycleStartMs + CYCLE_MS;

      const animMs = MIN_ANIM_MS + hash01(cycleIndex) * (MAX_ANIM_MS - MIN_ANIM_MS);

      return {
        cycleIndex,
        animMs,
        startValue: integratedTotal((cycleStartMs - ANCHOR_MS) / 1000),
        endValue: integratedTotal((cycleEndMs - ANCHOR_MS) / 1000)
      };
    }

    let tickFrame: number | null = null;

    function tick() {
      const nowMs = Date.now();
      const cycle = getCycle(nowMs);

      if (currentCycle === -1) {
        currentCycle = cycle.cycleIndex;
        setInstantValue(cycle.startValue);
      }

      if (cycle.cycleIndex !== currentCycle) {
        currentCycle = cycle.cycleIndex;
        setInstantValue(cycle.startValue);
        animateToValue(cycle.endValue, cycle.animMs);
      }

      tickFrame = requestAnimationFrame(tick);
    }

    const initial = getCycle(Date.now());
    currentCycle = initial.cycleIndex;
    setInstantValue(initial.startValue);
    animateToValue(initial.endValue, initial.animMs);

    tickFrame = requestAnimationFrame(tick);

    return () => {
      if (tickFrame) cancelAnimationFrame(tickFrame);
      activeTimers.forEach(t => clearTimeout(t));
    };
  }, [pathname]);

  return null;
}
