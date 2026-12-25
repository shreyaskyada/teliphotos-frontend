"use client";

import { Check } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { MediaContent } from "../MediaContent";
import type { RenderItem } from "../types";

export interface GalleryTileProps {
  item: RenderItem;
  /** Position in the full item list, used to open the viewer */
  index: number;
  top: number;
  left: number;
  width: number;
  height: number;
  channelId: string;
  liveContentUrl?: string;
  priority: boolean;
  isSelected: boolean;
  isSelectionMode: boolean;
  onOpen: (index: number) => void;
  onToggle: (messageId: string) => void;
}

const LONG_PRESS_MS = 450;
const LONG_PRESS_MOVE_TOLERANCE_PX = 10;

const GalleryTile: React.FC<GalleryTileProps> = ({
  item,
  index,
  top,
  left,
  width,
  height,
  channelId,
  liveContentUrl,
  priority,
  isSelected,
  isSelectionMode,
  onOpen,
  onToggle,
}) => {
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressOrigin = useRef<{ x: number; y: number } | null>(null);
  const didLongPress = useRef(false);

  const cancelPress = () => {
    if (pressTimer.current) clearTimeout(pressTimer.current);
    pressTimer.current = null;
    pressOrigin.current = null;
  };

  useEffect(() => cancelPress, []);

  // Long-press selects on touch screens, where there is no hover checkbox
  const handlePointerDown = (e: React.PointerEvent) => {
    didLongPress.current = false;
    if (e.pointerType === "mouse") return;

    pressOrigin.current = { x: e.clientX, y: e.clientY };
    pressTimer.current = setTimeout(() => {
      pressTimer.current = null;
      didLongPress.current = true;
      navigator.vibrate?.(10);
      onToggle(item.messageId);
    }, LONG_PRESS_MS);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const origin = pressOrigin.current;
    if (!origin) return;
    const moved = Math.hypot(e.clientX - origin.x, e.clientY - origin.y);
    if (moved > LONG_PRESS_MOVE_TOLERANCE_PX) cancelPress();
  };

  const activate = () => {
    if (isSelectionMode) onToggle(item.messageId);
    else onOpen(index);
  };

  const handleClick = () => {
    // Swallow the click that ends a long-press, or it would undo the selection
    if (didLongPress.current) {
      didLongPress.current = false;
      return;
    }
    activate();
  };

  return (
    <div
      className={`group absolute select-none rounded-[5px] transition-colors duration-200 [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] sm:rounded-[8px] ${
        isSelected ? "bg-primary/[0.18]" : ""
      }`}
      style={{ top, left, width, height }}
    >
      <div
        role="button"
        tabIndex={0}
        data-message-id={item.messageId}
        aria-label={isSelectionMode ? (isSelected ? "Deselect photo" : "Select photo") : "Open photo"}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={cancelPress}
        onPointerCancel={cancelPress}
        onPointerLeave={cancelPress}
        onContextMenu={(e) => {
          // Stop the browser's image menu from opening over a long-press
          if (didLongPress.current || pressTimer.current) e.preventDefault();
        }}
        className={`relative h-full w-full cursor-pointer overflow-hidden rounded-[5px] bg-foreground/[0.04] outline-none transition-transform duration-200 ease-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-panel sm:rounded-[8px] ${
          isSelected ? "scale-[0.86]" : ""
        }`}
      >
        <MediaContent
          item={item}
          channelId={channelId}
          liveContentUrl={liveContentUrl}
          priority={priority}
        />

        {/* Top scrim keeps the checkbox readable on bright photos */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent transition-opacity duration-200 ${
            isSelectionMode && !isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        />
      </div>

      <button
        type="button"
        aria-label={isSelected ? "Deselect photo" : "Select photo"}
        aria-pressed={isSelected}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(item.messageId);
        }}
        className={`group/check absolute left-0 top-0 z-10 p-2 outline-none transition-opacity duration-200 focus-visible:opacity-100 ${
          isSelected || isSelectionMode ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <span
          className={`grid h-[22px] w-[22px] place-items-center rounded-full transition-colors duration-150 group-focus-visible/check:ring-2 group-focus-visible/check:ring-primary group-focus-visible/check:ring-offset-1 group-focus-visible/check:ring-offset-black/40 ${
            isSelected
              ? "bg-primary text-primary-foreground shadow-md shadow-black/30"
              : "border-2 border-white/90 bg-black/10 shadow-sm shadow-black/40 hover:bg-white/30"
          }`}
        >
          {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />}
        </span>
      </button>
    </div>
  );
};

export default React.memo(GalleryTile);
