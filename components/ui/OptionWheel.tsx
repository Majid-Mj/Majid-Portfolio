"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import "./OptionWheel.css";

export interface OptionWheelProps<T = any> {
  items?: T[];
  renderItem?: (item: T, index: number, isSelected: boolean) => React.ReactNode;
  defaultSelected?: number;
  onChange?: (index: number, item: T) => void;
  textColor?: string;
  activeColor?: string;
  side?: "left" | "right";
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  minOpacity?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  soundUrl?: string;
  soundVolume?: number;
  className?: string;
  targetIndex?: number;
}

const DEFAULT_ITEMS = [
  "Ambient",
  "House",
  "Techno",
  "Jazz",
  "Lo-Fi",
  "Synthwave",
  "Trance",
  "Funk",
  "Disco",
  "Hip-Hop",
  "Chillwave",
  "Drum & Bass",
];

const OptionWheel = <T extends any = any>({
  items = DEFAULT_ITEMS as any,
  renderItem,
  defaultSelected = 0,
  onChange,
  textColor = "rgba(255,255,255,0.45)",
  activeColor = "#ffffff",
  side = "left",
  fontSize = 1.2,
  spacing = 1.6,
  curve = 1.2,
  tilt = 8,
  blur = 1.5,
  fade = 0.25,
  minOpacity = 0.08,
  smoothing = 120,
  inset = 20,
  loop = false,
  draggable = true,
  className = "",
  targetIndex,
}: OptionWheelProps<T>) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef<number>(defaultSelected);
  const targetRef = useRef<number>(defaultSelected);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);
  const onChangeRef = useRef(onChange);
  const selectedRef = useRef<number>(defaultSelected);
  const dragRef = useRef<{ y: number; start: number; id: number } | null>(null);
  const dragMovedRef = useRef<boolean>(false);
  const isControlled = targetIndex !== undefined;

  onChangeRef.current = onChange;

  const count = items.length;
  const remPx = 16;
  const rowH = Math.max(fontSize * spacing * remPx, 24);

  const updateDOM = useCallback(
    (currentPos: number) => {
      const els = itemRefs.current;
      const n = count;
      const mirror = side === "right" ? -1 : 1;
      const tiltRad = (tilt * Math.PI) / 180;
      const R = tiltRad > 0.0005 ? rowH / tiltRad : 0;
      const currClosestIdx = Math.max(0, Math.min(n - 1, Math.round(currentPos)));

      for (let i = 0; i < n; i++) {
        const el = els[i];
        if (!el) continue;

        let d = i - currentPos;
        if (loop && n > 1) {
          d = ((d % n) + n) % n;
          if (d > n / 2) d -= n;
        }
        const dist = Math.abs(d);

        let x = 0;
        let y = d * rowH;
        let rot = 0;

        if (R > 0) {
          const ang = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, d * tiltRad));
          y = R * Math.sin(ang);
          x = -mirror * R * (1 - Math.cos(ang)) * curve;
          rot = (mirror * ang * 180) / Math.PI;
        }

        el.style.transform = `translate3d(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%), 0px) rotate(${rot.toFixed(3)}deg)`;
        el.style.opacity = String(Math.max(minOpacity, 1 - dist * fade));
        el.style.filter = blur > 0 && dist > 0.3 ? `blur(${(dist * blur).toFixed(2)}px)` : "none";

        const isSel = i === currClosestIdx;
        if (isSel) {
          el.classList.add("option-wheel__item--selected");
          el.setAttribute("aria-selected", "true");
        } else {
          el.classList.remove("option-wheel__item--selected");
          el.setAttribute("aria-selected", "false");
        }
      }

      if (currClosestIdx !== selectedRef.current) {
        selectedRef.current = currClosestIdx;
        onChangeRef.current?.(currClosestIdx, items[currClosestIdx]);
      }
    },
    [count, rowH, side, tilt, curve, loop, minOpacity, fade, blur, items]
  );

  const runFrame = useCallback(
    (now: number) => {
      if (!lastRef.current) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;

      if (isControlled) {
        posRef.current = targetRef.current;
      } else {
        const tau = Math.max(smoothing, 1) / 1000;
        const k = 1 - Math.exp(-dt / tau);
        const target = targetRef.current;
        const cur = posRef.current;
        let next = cur + (target - cur) * k;

        if (Math.abs(target - next) < 0.0005) {
          next = target;
        }
        posRef.current = next;
      }

      updateDOM(posRef.current);

      if (!isControlled && posRef.current !== targetRef.current) {
        rafRef.current = requestAnimationFrame(runFrame);
      } else {
        rafRef.current = null;
      }
    },
    [isControlled, smoothing, updateDOM]
  );

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const applyTarget = useCallback(
    (value: number, snap: boolean) => {
      let v = value;
      if (!loop) v = Math.min(Math.max(v, 0), Math.max(count - 1, 0));
      if (snap) v = Math.round(v);
      targetRef.current = v;
      if (isControlled) {
        posRef.current = v;
        updateDOM(v);
      } else {
        startLoop();
      }
    },
    [loop, count, isControlled, updateDOM, startLoop]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggable) return;
      dragRef.current = { y: e.clientY, start: targetRef.current, id: e.pointerId };
      dragMovedRef.current = false;
    },
    [draggable]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dy = e.clientY - drag.y;
      if (!dragMovedRef.current && Math.abs(dy) > 4) {
        dragMovedRef.current = true;
        rootRef.current?.setPointerCapture(drag.id);
      }
      if (dragMovedRef.current) applyTarget(drag.start - dy / rowH, false);
    },
    [applyTarget, rowH]
  );

  const handlePointerEnd = useCallback(() => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (dragMovedRef.current) applyTarget(targetRef.current, true);
  }, [applyTarget]);

  const handleItemClick = useCallback(
    (index: number) => {
      if (dragMovedRef.current) return;
      applyTarget(index, true);
    },
    [applyTarget]
  );

  useEffect(() => {
    if (targetIndex !== undefined) {
      applyTarget(targetIndex, false);
    }
  }, [targetIndex, applyTarget]);

  useEffect(() => {
    updateDOM(posRef.current);
  }, [updateDOM]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  return (
    <div
      ref={rootRef}
      role="listbox"
      tabIndex={0}
      aria-label="Option wheel"
      className={`option-wheel${side === "right" ? " option-wheel--right" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--ow-text-color": textColor,
        "--ow-active-color": activeColor,
        "--ow-font-size": `${fontSize}rem`,
        "--ow-inset": `${inset}px`,
      } as React.CSSProperties}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      {items.map((item, index) => (
        <div
          key={index}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          role="option"
          aria-selected={index === defaultSelected}
          className={`option-wheel__item${index === defaultSelected ? " option-wheel__item--selected" : ""}`}
          onClick={() => handleItemClick(index)}
        >
          {renderItem ? renderItem(item, index, index === defaultSelected) : (item as any)}
        </div>
      ))}
    </div>
  );
};

export default OptionWheel;
