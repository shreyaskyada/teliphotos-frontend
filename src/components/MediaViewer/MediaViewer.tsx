"use client";

/* eslint-disable @next/next/no-img-element -- full-size photos come straight from the backend/R2; next/image would add nothing (it was `unoptimized` anyway) */

import {
  getFullPhotoURL,
  getPhotoVideoThumbnailURL,
  getVideoStreamURL,
} from "@telephotos/services/media";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  GalleryHorizontal,
  Info,
  Loader2,
  Lock,
  Maximize,
  Minimize,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AdBanner728x90Carousel } from "../../components/AdBanner728x90Carousel";
import { useAdsAllowed } from "../Consent";
import type { MediaItem, MediaViewerProps, Zoom } from "./types";

const MAX_SCALE = 5;
const DOUBLE_TAP_SCALE = 2.5;
const SLIDE_GAP = 24; // px between photos while swiping
const SETTLE_MS = 260;
const DOUBLE_TAP_MS = 280;
const CONTROLS_HIDE_MS = 2500;
const FILMSTRIP_RADIUS = 40; // thumbnails rendered either side of the current photo
const NEAR_END = 3;

const NO_ZOOM: Zoom = { scale: 1, x: 0, y: 0 };

type Size = { w: number; h: number };
type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const thumbUrl = (channelId: string, item: MediaItem) =>
  item.lowResUrl || getPhotoVideoThumbnailURL(channelId, item.messageId);

// The largest box with the photo's aspect ratio that fits the stage
const fitBox = (aspect: number, stage: Size): Size => {
  if (!stage.w || !stage.h) return { w: 0, h: 0 };
  const w = Math.min(stage.w, stage.h * aspect);
  return { w, h: w / aspect };
};

// Keeps a zoomed photo from being dragged off screen
const clampZoom = (zoom: Zoom, box: Size, stage: Size): Zoom => {
  if (zoom.scale <= 1) return NO_ZOOM;
  const maxX = Math.max(0, (box.w * zoom.scale - stage.w) / 2);
  const maxY = Math.max(0, (box.h * zoom.scale - stage.h) / 2);
  return {
    scale: zoom.scale,
    x: clamp(zoom.x, -maxX, maxX),
    y: clamp(zoom.y, -maxY, maxY),
  };
};

// New zoom that keeps the point under `at` (relative to the stage centre) still
const zoomAt = (zoom: Zoom, scale: number, at: Point): Zoom => {
  const ratio = scale / zoom.scale;
  return {
    scale,
    x: at.x - (at.x - zoom.x) * ratio,
    y: at.y - (at.y - zoom.y) * ratio,
  };
};

const formatDate = (seconds: number | undefined, options: Intl.DateTimeFormatOptions) =>
  seconds ? new Date(seconds * 1000).toLocaleString(undefined, options) : "";

const MediaViewer = ({
  items,
  startIndex,
  channelId: channelIdProp,
  isOpen,
  onClose,
  total,
  onIndexChange,
  onNearEnd,
}: MediaViewerProps) => {
  const channelId = String(channelIdProp);
  const [index, setIndex] = useState(() => clamp(startIndex, 0, Math.max(0, items.length - 1)));
  const current = items[index];
  const prevItem = items[index - 1];
  const nextItem = items[index + 1];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<Size>({ w: 0, h: 0 });

  // Full-size images that finished loading, and their real dimensions
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [natural, setNatural] = useState<Record<string, Size>>({});

  const [zoom, setZoomState] = useState<Zoom>(NO_ZOOM);
  const [zoomAnimated, setZoomAnimated] = useState(false);
  const zoomRef = useRef<Zoom>(NO_ZOOM);

  // Swipe offsets: x moves between photos, y drags the viewer away to close
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [settling, setSettling] = useState(false);

  const [controlsVisible, setControlsVisible] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [showFilmstrip, setShowFilmstrip] = useState(false);
  const adsAllowed = useAdsAllowed();
  const [adDismissed, setAdDismissed] = useState(false);
  const showAd = adsAllowed && !adDismissed;
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSlowLoader, setShowSlowLoader] = useState(false);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // ---------------------------------------------------------------- sizing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const aspectOf = useCallback(
    (item: MediaItem | undefined) => {
      if (!item) return 4 / 3;
      const real = natural[item.messageId];
      if (real) return real.w / real.h;
      return item.width && item.height ? item.width / item.height : 4 / 3;
    },
    [natural]
  );

  const currentAspect = aspectOf(current);
  const currentBox = useMemo(() => fitBox(currentAspect, stage), [currentAspect, stage]);

  const setZoom = useCallback(
    (next: Zoom, animate = false) => {
      const clamped = clampZoom(next, currentBox, stage);
      zoomRef.current = clamped;
      setZoomAnimated(animate);
      setZoomState(clamped);
    },
    [currentBox, stage]
  );

  // ---------------------------------------------------------------- navigation
  const goTo = useCallback(
    (target: number) => {
      if (target < 0 || target >= items.length) return;
      zoomRef.current = NO_ZOOM;
      setZoomState(NO_ZOOM);
      setIndex(target);
    },
    [items.length]
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    onIndexChange?.(index);
    if (index >= items.length - NEAR_END) onNearEnd?.();
  }, [index, items.length, onIndexChange, onNearEnd]);

  // Animate the strip one photo over, then switch
  const slideTo = useCallback(
    (direction: 1 | -1) => {
      setSettling(true);
      setDragX(-direction * (stage.w + SLIDE_GAP));
      window.setTimeout(() => {
        setSettling(false);
        setDragX(0);
        goTo(index + direction);
      }, SETTLE_MS);
    },
    [stage.w, goTo, index]
  );

  const settleBack = useCallback(() => {
    setSettling(true);
    setDragX(0);
    setDragY(0);
    window.setTimeout(() => setSettling(false), SETTLE_MS);
  }, []);

  // ---------------------------------------------------------------- closing & browser back
  // The viewer gets its own history entry, so the phone's back button closes it
  const ownsHistoryEntry = useRef(false);
  useEffect(() => {
    if (!isOpen) return;
    if (!window.history.state?.telephotosViewer) {
      window.history.pushState({ ...window.history.state, telephotosViewer: true }, "");
    }
    ownsHistoryEntry.current = true;
    const onPopState = () => {
      ownsHistoryEntry.current = false;
      onCloseRef.current();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [isOpen]);

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (ownsHistoryEntry.current && window.history.state?.telephotosViewer) {
      ownsHistoryEntry.current = false;
      window.history.back(); // the popstate listener calls onClose
    } else {
      onCloseRef.current();
    }
  }, []);

  // ---------------------------------------------------------------- loading
  const markLoaded = useCallback((messageId: string, img?: HTMLImageElement) => {
    setLoaded((prev) => (prev.has(messageId) ? prev : new Set(prev).add(messageId)));
    if (img?.naturalWidth && img.naturalHeight) {
      const size = { w: img.naturalWidth, h: img.naturalHeight };
      setNatural((prev) => (prev[messageId] ? prev : { ...prev, [messageId]: size }));
    }
  }, []);

  // Warm the cache for the neighbours, so moving on shows the full photo at once
  useEffect(() => {
    const preloaders: HTMLImageElement[] = [];
    for (const offset of [1, -1, 2]) {
      const item = items[index + offset];
      if (!item || item.kind !== "photo" || loaded.has(item.messageId)) continue;
      const img = new window.Image();
      img.onload = () => markLoaded(item.messageId, img);
      img.src = getFullPhotoURL(channelId, item.messageId);
      preloaders.push(img);
    }
    return () => preloaders.forEach((img) => (img.onload = null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, items, channelId, markLoaded]);

  // Only mention loading if the full photo is noticeably slow
  const currentLoaded = !!current && loaded.has(current.messageId);
  useEffect(() => {
    setShowSlowLoader(false);
    if (currentLoaded) return;
    const timer = window.setTimeout(() => setShowSlowLoader(true), 600);
    return () => window.clearTimeout(timer);
  }, [currentLoaded, index]);

  // ---------------------------------------------------------------- controls visibility
  const hideTimer = useRef<number | null>(null);
  const tapTimer = useRef<number | null>(null);
  const hoveringControls = useRef(false);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (!hoveringControls.current) setControlsVisible(false);
    }, CONTROLS_HIDE_MS);
  }, []);

  // With a mouse, start the idle timer straight away; touch users tap to toggle
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) revealControls();
    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      if (tapTimer.current) window.clearTimeout(tapTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------------------------------------------------------- zoom helpers
  const toggleZoomAt = useCallback(
    (at: Point) => {
      if (zoomRef.current.scale > 1) setZoom(NO_ZOOM, true);
      else setZoom(zoomAt(NO_ZOOM, DOUBLE_TAP_SCALE, at), true);
    },
    [setZoom]
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const z = zoomRef.current;
      setZoom(zoomAt(z, clamp(z.scale * factor, 1, MAX_SCALE), { x: 0, y: 0 }), true);
    },
    [setZoom]
  );

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // ---------------------------------------------------------------- download
  const download = useCallback(async () => {
    if (!current || isDownloading) return;
    const url = getFullPhotoURL(channelId, current.messageId);
    setIsDownloading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const extension = (blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = current.fileName || `telephotos-${current.messageId}.${extension}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      // e.g. a redirect to storage that doesn't allow CORS — let the browser open it instead
      window.open(url, "_blank", "noopener,noreferrer");
    } finally {
      setIsDownloading(false);
    }
  }, [channelId, current, isDownloading]);

  // ---------------------------------------------------------------- keyboard
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case "Escape":
          if (showInfo) setShowInfo(false);
          else close();
          break;
        case "ArrowRight":
          goNext();
          break;
        case "ArrowLeft":
          goPrev();
          break;
        case "+":
        case "=":
          zoomBy(1.5);
          break;
        case "-":
          zoomBy(1 / 1.5);
          break;
        case "0":
          setZoom(NO_ZOOM, true);
          break;
        case "f":
          toggleFullscreen();
          break;
        case "i":
          setShowInfo((v) => !v);
          break;
        case "t":
          setShowFilmstrip((v) => !v);
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, showInfo, close, goNext, goPrev, zoomBy, setZoom, toggleFullscreen]);

  // Focus the dialog so keyboard shortcuts and screen readers start here
  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  // ---------------------------------------------------------------- wheel / trackpad zoom
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const at = {
        x: e.clientX - rect.left - rect.width / 2,
        y: e.clientY - rect.top - rect.height / 2,
      };
      // Trackpad pinches arrive as ctrl+wheel with small deltas
      const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
      const z = zoomRef.current;
      setZoom(zoomAt(z, clamp(z.scale * factor, 1, MAX_SCALE), at));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [setZoom]);

  // ---------------------------------------------------------------- pointer gestures
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<{
    mode: "none" | "pending" | "swipe-x" | "swipe-y" | "pan" | "pinch";
    start: Point;
    startTime: number;
    startZoom: Zoom;
    pinchDistance: number;
    pinchMid: Point;
  }>({
    mode: "none",
    start: { x: 0, y: 0 },
    startTime: 0,
    startZoom: NO_ZOOM,
    pinchDistance: 1,
    pinchMid: { x: 0, y: 0 },
  });
  const lastTap = useRef<{ time: number; at: Point } | null>(null);

  const toStage = (clientX: number, clientY: number): Point => {
    const rect = stageRef.current!.getBoundingClientRect();
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  };

  const pinchInfo = () => {
    const [a, b] = Array.from(pointers.current.values());
    return {
      distance: Math.hypot(b.x - a.x, b.y - a.y) || 1,
      mid: toStage((a.x + b.x) / 2, (a.y + b.y) / 2),
    };
  };

  const beginSinglePointer = (point: Point) => {
    const g = gesture.current;
    g.mode = zoomRef.current.scale > 1 ? "pan" : "pending";
    g.start = point;
    g.startTime = performance.now();
    g.startZoom = zoomRef.current;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).tagName === "VIDEO") return; // leave native video controls alone
    if (settling) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const { distance, mid } = pinchInfo();
      const g = gesture.current;
      g.mode = "pinch";
      g.startZoom = zoomRef.current;
      g.pinchDistance = distance;
      g.pinchMid = mid;
      setDragX(0);
      setDragY(0);
    } else if (pointers.current.size === 1) {
      beginSinglePointer({ x: e.clientX, y: e.clientY });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const dx = e.clientX - g.start.x;
    const dy = e.clientY - g.start.y;

    switch (g.mode) {
      case "pinch": {
        if (pointers.current.size < 2) return;
        const { distance, mid } = pinchInfo();
        const scale = clamp((g.startZoom.scale * distance) / g.pinchDistance, 1, MAX_SCALE);
        const zoomed = zoomAt(g.startZoom, scale, g.pinchMid);
        setZoom({
          scale,
          x: zoomed.x + mid.x - g.pinchMid.x,
          y: zoomed.y + mid.y - g.pinchMid.y,
        });
        return;
      }
      case "pan":
        setZoom({ ...g.startZoom, x: g.startZoom.x + dx, y: g.startZoom.y + dy });
        return;
      case "pending":
        if (Math.hypot(dx, dy) < 8) return;
        g.mode = Math.abs(dx) > Math.abs(dy) ? "swipe-x" : "swipe-y";
        return;
      case "swipe-x": {
        const atEdge = (dx > 0 && !prevItem) || (dx < 0 && !nextItem);
        setDragX(atEdge ? dx * 0.3 : dx); // rubber-band past the first/last photo
        return;
      }
      case "swipe-y":
        setDragY(dy);
        return;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    const dx = e.clientX - g.start.x;
    const dy = e.clientY - g.start.y;
    const elapsed = Math.max(1, performance.now() - g.startTime);

    switch (g.mode) {
      case "pinch": {
        if (zoomRef.current.scale < 1.05) setZoom(NO_ZOOM, true);
        // Keep panning with the finger that is still down
        const remaining = Array.from(pointers.current.values())[0];
        if (remaining) beginSinglePointer(remaining);
        else g.mode = "none";
        return;
      }
      case "swipe-x": {
        const velocity = dx / elapsed;
        if ((dx < -stage.w * 0.2 || velocity < -0.45) && nextItem) slideTo(1);
        else if ((dx > stage.w * 0.2 || velocity > 0.45) && prevItem) slideTo(-1);
        else settleBack();
        break;
      }
      case "swipe-y": {
        const velocity = dy / elapsed;
        if (Math.abs(dy) > 120 || Math.abs(velocity) > 0.6) close();
        else settleBack();
        break;
      }
      case "pending":
        handleTap(e.pointerType, toStage(e.clientX, e.clientY));
        break;
    }
    g.mode = "none";
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (gesture.current.mode === "swipe-x" || gesture.current.mode === "swipe-y") settleBack();
    gesture.current.mode = "none";
  };

  // Double tap/click zooms; a single tap (touch) shows or hides the controls
  const handleTap = (pointerType: string, at: Point) => {
    const now = performance.now();
    const last = lastTap.current;
    if (last && now - last.time < DOUBLE_TAP_MS && Math.hypot(at.x - last.at.x, at.y - last.at.y) < 40) {
      if (tapTimer.current) window.clearTimeout(tapTimer.current);
      lastTap.current = null;
      toggleZoomAt(at);
      return;
    }
    lastTap.current = { time: now, at };
    if (pointerType !== "mouse") {
      tapTimer.current = window.setTimeout(() => setControlsVisible((v) => !v), DOUBLE_TAP_MS);
    }
  };

  if (!isOpen || !current) return null;

  // ---------------------------------------------------------------- render
  const controlsShown = controlsVisible || showInfo;
  const dismissProgress = Math.min(1, Math.abs(dragY) / 300);
  const isZoomed = zoom.scale > 1;
  const counterTotal = Math.max(total ?? 0, items.length);

  const renderSlide = (item: MediaItem | undefined, offset: -1 | 0 | 1) => {
    if (!item) return null;
    const box = fitBox(aspectOf(item), stage);
    const isCurrent = offset === 0;
    const fullLoaded = loaded.has(item.messageId);
    const transform = isCurrent
      ? `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`
      : undefined;

    return (
      <div
        key={item.messageId}
        className="absolute inset-0 flex items-center justify-center"
        style={{ transform: `translate3d(${offset * (stage.w + SLIDE_GAP)}px, 0, 0)` }}
        aria-hidden={!isCurrent}
      >
        {item.kind === "video" ? (
          <video
            src={getVideoStreamURL(channelId, item.messageId)}
            poster={thumbUrl(channelId, item)}
            controls={isCurrent}
            playsInline
            className="max-h-full max-w-full"
          />
        ) : (
          <div
            className="relative will-change-transform"
            style={{
              width: box.w,
              height: box.h,
              transform,
              transition: isCurrent && zoomAnimated ? "transform 220ms cubic-bezier(.2,.8,.2,1)" : undefined,
            }}
          >
            {/* The grid thumbnail is already cached, so something shows instantly */}
            <img
              src={thumbUrl(channelId, item)}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-contain"
            />
            <img
              src={getFullPhotoURL(channelId, item.messageId)}
              alt={isCurrent ? `Photo ${index + 1} of ${counterTotal}` : ""}
              draggable={false}
              onLoad={(e) => markLoaded(item.messageId, e.currentTarget)}
              className={`absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-300 ${
                fullLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        )}
      </div>
    );
  };

  const iconButton =
    "grid h-10 w-10 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-40";

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      className={`fixed inset-0 z-[100] flex overflow-hidden text-white outline-none ${
        controlsShown ? "" : "cursor-none"
      }`}
      style={{ backgroundColor: `rgba(0,0,0,${1 - dismissProgress * 0.7})` }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") revealControls();
      }}
    >
      {/* Photo area */}
      <div className="relative min-w-0 flex-1">
        <div
          ref={stageRef}
          className={`absolute inset-0 touch-none select-none ${
            isZoomed ? "cursor-grab active:cursor-grabbing" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div
            className="absolute inset-0"
            style={{
              transform: `translate3d(${dragX}px, ${dragY}px, 0) scale(${1 - dismissProgress * 0.15})`,
              transition: settling ? `transform ${SETTLE_MS}ms cubic-bezier(.2,.8,.2,1)` : undefined,
            }}
          >
            {!isZoomed && renderSlide(prevItem, -1)}
            {renderSlide(current, 0)}
            {!isZoomed && renderSlide(nextItem, 1)}
          </div>
        </div>

        {/* Top bar */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/70 via-black/30 to-transparent pb-10 transition-opacity duration-300 ${
            controlsShown && !dragY ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`flex items-center gap-2 px-2 pt-2 sm:px-4 sm:pt-3 ${controlsShown ? "pointer-events-auto" : ""}`}
            onMouseEnter={() => (hoveringControls.current = true)}
            onMouseLeave={() => (hoveringControls.current = false)}
          >
            <button type="button" onClick={close} aria-label="Close viewer (Esc)" title="Close (Esc)" className={iconButton}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="min-w-0 flex-1 px-1">
              <p className="truncate text-sm font-medium leading-5">
                {formatDate(current.createdAt, { weekday: "short", month: "short", day: "numeric", year: "numeric" }) || `Photo ${index + 1}`}
              </p>
              <p className="flex items-center gap-1.5 truncate text-xs leading-4 text-white/60">
                {formatDate(current.createdAt, { hour: "numeric", minute: "2-digit" })}
                {current.createdAt ? " · " : ""}
                <span className="tabular-nums">{index + 1} of {counterTotal.toLocaleString()}</span>
                {showSlowLoader && <Loader2 className="h-3 w-3 animate-spin" aria-label="Loading full size" />}
              </p>
            </div>

            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => (isZoomed ? setZoom(NO_ZOOM, true) : zoomBy(DOUBLE_TAP_SCALE))}
                aria-label={isZoomed ? "Zoom out (0)" : "Zoom in (+)"}
                title={isZoomed ? "Zoom out (0)" : "Zoom in (+)"}
                className={`${iconButton} hidden sm:grid`}
                disabled={current.kind !== "photo"}
              >
                {isZoomed ? <ZoomOut className="h-5 w-5" aria-hidden="true" /> : <ZoomIn className="h-5 w-5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => setShowFilmstrip((v) => !v)}
                aria-pressed={showFilmstrip}
                aria-label="Toggle thumbnail strip (T)"
                title="Thumbnails (T)"
                className={`${iconButton} hidden md:grid ${showFilmstrip ? "bg-white/15 text-white" : ""}`}
              >
                <GalleryHorizontal className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setShowInfo((v) => !v)}
                aria-pressed={showInfo}
                aria-label="Photo info (I)"
                title="Info (I)"
                className={`${iconButton} ${showInfo ? "bg-white/15 text-white" : ""}`}
              >
                <Info className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={download}
                disabled={isDownloading || current.kind !== "photo"}
                aria-label="Download photo"
                title="Download"
                className={iconButton}
              >
                {isDownloading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Download className="h-5 w-5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit full screen (F)" : "Full screen (F)"}
                title="Full screen (F)"
                className={`${iconButton} hidden sm:grid`}
              >
                {isFullscreen ? <Minimize className="h-5 w-5" aria-hidden="true" /> : <Maximize className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Side arrows (pointer devices) */}
        {prevItem && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo (←)"
            className={`absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition-[opacity,background-color] duration-300 hover:bg-black/60 md:grid ${
              controlsShown && !isZoomed ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onMouseEnter={() => (hoveringControls.current = true)}
            onMouseLeave={() => (hoveringControls.current = false)}
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
        {nextItem && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo (→)"
            className={`absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition-[opacity,background-color] duration-300 hover:bg-black/60 md:grid ${
              controlsShown && !isZoomed ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onMouseEnter={() => (hoveringControls.current = true)}
            onMouseLeave={() => (hoveringControls.current = false)}
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        {/* Zoom level, while zoomed */}
        {isZoomed && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium tabular-nums text-white/90 backdrop-blur-md">
            {Math.round(zoom.scale * 100)}%
          </div>
        )}

        {/* Thumbnail strip */}
        {showFilmstrip && !isZoomed && (
          <div
            className={`absolute inset-x-0 bottom-0 z-10 hidden bg-gradient-to-t from-black/80 to-transparent pb-4 pt-10 transition-opacity duration-300 md:block ${
              controlsShown ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onMouseEnter={() => (hoveringControls.current = true)}
            onMouseLeave={() => (hoveringControls.current = false)}
          >
            <Filmstrip items={items} index={index} channelId={channelId} onSelect={goTo} />
          </div>
        )}

        {/* Floating carousel ad — not while the thumbnail strip uses that space */}
        {!showFilmstrip && showAd && !isZoomed && (
          <div
            className={`absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 transition-opacity duration-300 md:block ${
              controlsShown ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className="relative flex flex-col items-center gap-1.5">
              <div className="flex w-full items-center justify-between px-2">
                <span className="text-[10px] uppercase tracking-widest text-white/40">Advertisement</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAdDismissed(true);
                  }}
                  className="relative z-20 -mb-2 rounded-full bg-black/20 p-1 text-white/40 backdrop-blur-sm transition-colors hover:bg-black/50 hover:text-white"
                  aria-label="Close advertisement"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              <AdBanner728x90Carousel />
            </div>
          </div>
        )}
      </div>

      {/* Info panel: side sheet on desktop, bottom sheet on phones */}
      {showInfo && (
        <aside
          aria-label="Photo info"
          className="absolute inset-x-0 bottom-0 z-20 max-h-[60%] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-popover/95 p-5 backdrop-blur-xl md:static md:max-h-none md:w-[340px] md:shrink-0 md:rounded-none md:border-l md:border-t-0 md:bg-shell md:p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold">Info</h2>
            <button type="button" onClick={() => setShowInfo(false)} aria-label="Close info" className={`${iconButton} -mr-2 h-9 w-9`}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <InfoDetails item={current} naturalSize={natural[current.messageId]} position={index + 1} total={counterTotal} />
        </aside>
      )}
    </div>
  );
};

// ---------------------------------------------------------------- info panel
const InfoDetails: React.FC<{
  item: MediaItem;
  naturalSize?: Size;
  position: number;
  total: number;
}> = ({ item, naturalSize, position, total }) => {
  const width = naturalSize?.w ?? item.width;
  const height = naturalSize?.h ?? item.height;
  const sizeBytes = Number(item.sizeBytes) || 0;

  const rows: { label: string; value: string; detail?: string }[] = [];
  if (item.createdAt) {
    rows.push({
      label: "Uploaded",
      value: formatDate(item.createdAt, { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
      detail: formatDate(item.createdAt, { hour: "numeric", minute: "2-digit" }),
    });
  }
  if (width && height) {
    rows.push({
      label: "Dimensions",
      value: `${width.toLocaleString()} × ${height.toLocaleString()}`,
      detail: `${((width * height) / 1_000_000).toFixed(1)} MP${naturalSize ? "" : " · preview size"}`,
    });
  }
  if (sizeBytes > 0) {
    rows.push({
      label: "File size",
      value:
        sizeBytes < 1024 * 1024
          ? `${(sizeBytes / 1024).toFixed(0)} KB`
          : `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`,
    });
  }
  rows.push({ label: "Position", value: `${position.toLocaleString()} of ${total.toLocaleString()}` });

  return (
    <div className="space-y-5">
      <dl className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/40">{row.label}</dt>
            <dd className="mt-1 text-sm text-white/90">{row.value}</dd>
            {row.detail && <dd className="text-xs text-white/50">{row.detail}</dd>}
          </div>
        ))}
      </dl>
      <div className="flex items-start gap-3 rounded-2xl bg-white/[0.05] p-3.5 text-xs leading-5 text-white/60">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
        Stored in your private Telegram channel. Only you can see it.
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- thumbnail strip
const Filmstrip = memo(function Filmstrip({
  items,
  index,
  channelId,
  onSelect,
}: {
  items: MediaItem[];
  index: number;
  channelId: string;
  onSelect: (index: number) => void;
}) {
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const start = Math.max(0, index - FILMSTRIP_RADIUS);
  const end = Math.min(items.length, index + FILMSTRIP_RADIUS + 1);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  return (
    <div className="scrollbar-none flex items-end gap-1.5 overflow-x-auto px-[50%] py-1">
      {items.slice(start, end).map((item, i) => {
        const itemIndex = start + i;
        const isActive = itemIndex === index;
        return (
          <button
            key={item.messageId}
            ref={isActive ? activeRef : undefined}
            type="button"
            onClick={() => onSelect(itemIndex)}
            aria-label={`Show photo ${itemIndex + 1}`}
            aria-current={isActive}
            className={`relative shrink-0 overflow-hidden rounded-[6px] transition-all duration-200 ${
              isActive
                ? "h-14 w-14 ring-2 ring-white ring-offset-2 ring-offset-black"
                : "h-12 w-12 opacity-60 hover:opacity-100"
            }`}
          >
            <img src={thumbUrl(channelId, item)} alt="" draggable={false} className="h-full w-full object-cover" />
          </button>
        );
      })}
    </div>
  );
});

export default MediaViewer;
