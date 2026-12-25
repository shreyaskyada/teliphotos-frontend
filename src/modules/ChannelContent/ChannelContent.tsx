"use client";

import { Skeleton } from "@telephotos/ui";
import { CONFIG } from "@telephotos/utils/config";
import { Check, Grid2x2, Grid3x3, ImagePlus, Square, Trash2, Upload, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import AdBanner300x250 from "../../components/AdBanner300x250";
import { AdBanner728x90 } from "../../components/AdBanner728x90";
import { useUpload } from "../../components/Layout/GlobalDropzone/UploadContext";
import MediaViewer from "../../components/MediaViewer/MediaViewer";
import { ConfirmationDialog } from "./ConfirmationDialog";
import { GalleryTile } from "./GalleryTile";
import { groupByDay } from "./groupByDay";
import StickyDayLabel from "./StickyDayLabel";
import type { RenderItem } from "./types";
import { useChannelContent } from "./useChannelContent";
import { useContainerWidth } from "./useContainerWidth";
import {
  computeJustifiedRows,
  type JustifiedItem,
  useResponsiveRowHeight,
} from "./useJustifiedLayout";

const AD_EVERY_N_ROWS = 5; // Insert an ad after every 5 photo rows
const MOBILE_AD_HEIGHT = 290;  // 250px ad + 40px margin
const DESKTOP_AD_HEIGHT = 130;  // 90px ad + 40px margin

type PositionedItem = JustifiedItem & { top: number; left: number };

interface DayHeader {
  key: string;
  label: string;
  top: number;
  messageIds: string[];
}

// Grid zoom levels, as multipliers of the responsive row height
type Density = "small" | "medium" | "large";
const DENSITIES: { value: Density; label: string; scale: number; icon: typeof Square }[] = [
  { value: "small", label: "Small thumbnails", scale: 0.62, icon: Grid3x3 },
  { value: "medium", label: "Medium thumbnails", scale: 1, icon: Grid2x2 },
  { value: "large", label: "Large thumbnails", scale: 1.55, icon: Square },
];
const DENSITY_STORAGE_KEY = "telephotos:grid-density";

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

// Flex ratios for the loading placeholder rows
const SKELETON_ROWS = [
  [1.4, 1.2, 1.6],
  [1, 1.5, 0.8, 1.3],
  [1.6, 1, 1.3],
];

const ChannelContent = () => {
  const {
    items,
    viewerItems,
    selectedItems,
    viewerOpen,
    setViewerOpen,
    viewerIndex,
    setViewerIndex,
    channelId,
    liveContentUrls,
    toggleSelection,
    toggleGroupSelection,
    openViewer,
    isSelectionMode,
    channel,
    totalCount,
    deselectAll,
    selectAll,
    isDialogOpen,
    handleDialogClose,
    handleDialogConfirm,
    handleTrashClick,
    isDeleting,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useChannelContent();

  const { containerRef, containerWidth } = useContainerWidth();
  const { openFilePicker } = useUpload();
  const [isScrolled, setIsScrolled] = useState(false);

  // The grid's scroll container (also measured for width)
  const [scrollElement, setScrollElement] = useState<HTMLDivElement | null>(null);
  const scrollRef = useCallback(
    (node: HTMLDivElement | null) => {
      containerRef(node);
      setScrollElement(node);
    },
    [containerRef]
  );

  // Thumbnail size, remembered per browser
  const [density, setDensity] = useState<Density>("medium");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DENSITY_STORAGE_KEY);
      if (DENSITIES.some((d) => d.value === saved)) setDensity(saved as Density);
    } catch {
      // storage unavailable (private mode) — keep the default
    }
  }, []);
  const densityScale = DENSITIES.find((d) => d.value === density)!.scale;
  const targetRowHeight = Math.round(useResponsiveRowHeight(containerWidth) * densityScale);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isFetchingNextPage, hasNextPage, fetchNextPage]
  );

  useEffect(() => {
    if (channel?.title) {
      document.title = `${channel.title} | Telephotos`;
    } else {
      document.title = "Telephotos | Unlimited Free Telegram Photo Gallery";
    }
  }, [channel?.title]);

  // Escape clears the selection, Cmd/Ctrl+A selects everything loaded (the viewer has its own keys)
  useEffect(() => {
    if (viewerOpen || isDialogOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSelectionMode) {
        deselectAll();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "a" && !isTypingTarget(e.target) && items.length > 0) {
        e.preventDefault();
        selectAll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSelectionMode, viewerOpen, isDialogOpen, deselectAll, selectAll, items.length]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setIsScrolled(scrollTop > 0);
    if (scrollHeight - scrollTop <= clientHeight + 300) {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }
  };

  const isCompact = containerWidth <= 640;
  const spacing = isCompact ? 3 : 6;
  const dayHeaderHeight = isCompact ? 44 : 52;

  const dayGroups = useMemo(() => groupByDay(items), [items]);

  // One justified block per day, stacked with a header above each, all absolutely positioned
  const { positionedItems, dayHeaders, adPositions, totalHeight } = useMemo(() => {
    const options = {
      containerWidth, // useContainerWidth accurately measures the contentRect box, no padding subtraction needed
      targetRowHeight,
      maxRowHeight: targetRowHeight * 2.0, // Allow more flexibility upward for better space utilization
      minRowHeight: targetRowHeight * 0.6, // Allow more flexibility downward
      spacing,
    };
    const sectionGap = isCompact ? 12 : 20;
    const adHeight = containerWidth >= 768 ? DESKTOP_AD_HEIGHT : MOBILE_AD_HEIGHT;

    const itemsWithPos: PositionedItem[] = [];
    const headers: DayHeader[] = [];
    const ads: { top: number; height: number }[] = [];
    let currentTop = 0;
    let rowCount = 0;

    dayGroups.forEach((group, groupIndex) => {
      if (groupIndex > 0) currentTop += sectionGap;
      headers.push({
        key: group.key,
        label: group.label,
        top: currentTop,
        messageIds: group.items.map((item) => item.messageId),
      });
      currentTop += dayHeaderHeight;

      for (const row of computeJustifiedRows(group.items, options, group.start)) {
        let currentLeft = 0;
        for (const item of row.items) {
          itemsWithPos.push({ ...item, top: currentTop, left: currentLeft });
          currentLeft += item.displayWidth + spacing;
        }
        currentTop += row.rowHeight + spacing;
        rowCount++;

        // After every N-th row, reserve space for an ad (no gaps when ads are off)
        if (CONFIG.ADS_ENABLED && rowCount % AD_EVERY_N_ROWS === 0) {
          ads.push({ top: currentTop, height: adHeight });
          currentTop += adHeight;
        }
      }
    });

    return {
      positionedItems: itemsWithPos,
      dayHeaders: headers,
      adPositions: ads,
      totalHeight: currentTop,
    };
  }, [dayGroups, containerWidth, targetRowHeight, spacing, isCompact, dayHeaderHeight]);

  // Changing thumbnail size re-flows the grid; keep the photo at the top of the view in place
  const scrollAnchor = useRef<{ messageId: string; offset: number } | null>(null);
  const changeDensity = (next: Density) => {
    if (next === density) return;
    if (scrollElement) {
      const scrollTop = scrollElement.scrollTop;
      const anchor = positionedItems.find((item) => item.top + item.displayHeight > scrollTop);
      if (anchor) scrollAnchor.current = { messageId: anchor.messageId, offset: anchor.top - scrollTop };
    }
    setDensity(next);
    try {
      localStorage.setItem(DENSITY_STORAGE_KEY, next);
    } catch {
      // not persisted, still applies for this visit
    }
  };

  useLayoutEffect(() => {
    const anchor = scrollAnchor.current;
    if (!anchor || !scrollElement) return;
    const item = positionedItems.find((i) => i.messageId === anchor.messageId);
    if (!item) return; // layout not recomputed yet (width debounce)
    scrollElement.scrollTop = item.top - anchor.offset;
    scrollAnchor.current = null;
  }, [positionedItems, scrollElement]);

  // Closing the viewer brings the last photo viewed into view, and focuses it
  const closeViewer = useCallback(() => {
    setViewerOpen(false);
    const messageId = items[viewerIndex]?.messageId;
    if (!messageId || !scrollElement) return;
    requestAnimationFrame(() => {
      const item = positionedItems.find((i) => i.messageId === messageId);
      if (item) {
        const { scrollTop, clientHeight } = scrollElement;
        const outOfView = item.top < scrollTop || item.top + item.displayHeight > scrollTop + clientHeight;
        if (outOfView) scrollElement.scrollTop = item.top - (clientHeight - item.displayHeight) / 2;
      }
      scrollElement
        .querySelector<HTMLElement>(`[data-message-id="${CSS.escape(messageId)}"]`)
        ?.focus({ preventScroll: true });
    });
  }, [items, viewerIndex, positionedItems, scrollElement, setViewerOpen]);

  const loadMoreForViewer = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // O(1) lookup map for stable item references (avoids .find in render loop)
  const stableItemsMap = useMemo(() => {
    const map = new Map<string, RenderItem>();
    for (const item of items) {
      map.set(item.messageId, item);
    }
    return map;
  }, [items]);

  const selectedCount = selectedItems.size;
  const showEmpty = !isLoading && items.length === 0 && !hasNextPage;
  const showGrid = !isLoading && (items.length > 0 || hasNextPage);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Toolbar — channel title, or the selection actions while photos are selected */}
      <div
        className={`relative z-10 shrink-0 border-b transition-colors duration-200 ${
          isSelectionMode ? "bg-primary/[0.06]" : ""
        } ${isScrolled ? "border-foreground/[0.06]" : "border-transparent"}`}
      >
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-6 w-44 rounded-lg" />
              <Skeleton className="h-3.5 w-20 rounded-full" />
            </div>
          ) : isSelectionMode ? (
            <div className="flex min-w-0 items-center gap-1.5">
              <button
                type="button"
                aria-label="Clear selection"
                onClick={deselectAll}
                className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-lg font-semibold tracking-tight tabular-nums" aria-live="polite">
                {selectedCount} selected
              </span>
              {selectedCount < items.length && (
                <button
                  type="button"
                  onClick={selectAll}
                  title="Select all (⌘A / Ctrl+A)"
                  className="ml-2 hidden h-8 items-center rounded-full px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 sm:inline-flex"
                >
                  Select all
                </button>
              )}
            </div>
          ) : (
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold tracking-tight sm:text-2xl">
                {channel?.title}
              </h1>
              {totalCount > 0 && (
                <p className="mt-0.5 text-xs text-foreground/50 sm:text-sm">
                  {totalCount.toLocaleString()} {totalCount === 1 ? "photo" : "photos"}
                </p>
              )}
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2">
            {isSelectionMode ? (
              <button
                type="button"
                aria-label={`Delete ${selectedCount} selected ${selectedCount === 1 ? "photo" : "photos"}`}
                onClick={() => handleTrashClick()}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-red-500/10 px-3.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/20 sm:h-10 sm:px-4"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete
              </button>
            ) : (
              !isLoading &&
              channel && (
                <>
                {items.length > 0 && (
                  <div
                    role="radiogroup"
                    aria-label="Thumbnail size"
                    className="flex h-9 items-center rounded-full bg-foreground/[0.06] p-1 sm:h-10"
                  >
                    {DENSITIES.map(({ value, label, icon: Icon }) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={density === value}
                        aria-label={label}
                        title={label}
                        onClick={() => changeDensity(value)}
                        className={`grid h-7 w-7 place-items-center rounded-full transition-colors sm:h-8 sm:w-8 ${
                          density === value
                            ? "bg-foreground/[0.14] text-foreground"
                            : "text-foreground/50 hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={openFilePicker}
                  aria-label="Upload photos"
                  className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground shadow-sm transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.97] sm:h-10 sm:w-auto sm:px-5"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Upload</span>
                </button>
                </>
              )
            )}
          </div>
        </div>
      </div>

      {/* Loading state - Skeleton Grid */}
      {isLoading && (
        <div className="flex-1 min-h-0 overflow-hidden px-3 sm:px-6">
          {[0, 1].map((section) => (
            <div key={section} className="pb-3 sm:pb-5">
              <div className="flex h-11 items-end pb-3 sm:h-[52px]">
                <Skeleton className="h-3.5 w-28 rounded-full" />
              </div>
              <div className="space-y-[3px] sm:space-y-1.5">
                {SKELETON_ROWS.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-[3px] sm:gap-1.5">
                    {row.map((flex, i) => (
                      <Skeleton
                        key={i}
                        className="h-[120px] rounded-[5px] sm:h-[200px] sm:rounded-[8px]"
                        style={{ flex, animationDelay: `${(section * 3 + rowIndex + i) * 0.1}s` }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {showEmpty && (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
          <div className="relative mb-6">
            <div aria-hidden="true" className="absolute inset-2 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-b from-foreground/[0.10] to-foreground/[0.03] ring-1 ring-inset ring-foreground/10">
              <ImagePlus className="h-9 w-9 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
          <h2 className="text-lg font-semibold tracking-tight">No photos yet</h2>
          <p className="mt-1.5 max-w-sm text-sm text-foreground/50">
            Photos you upload here are stored privately in your Telegram channel.
          </p>
          {channel && (
            <button
              type="button"
              onClick={openFilePicker}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.97]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload photos
            </button>
          )}
          <p className="mt-3 hidden text-xs text-foreground/35 sm:block">
            or drop them anywhere on this page
          </p>
        </div>
      )}

      {/* Media grid - Justified Layout (Flattened for performance/flicker-free updates) */}
      {showGrid && (
        <div className="relative flex-1 min-h-0">
        <StickyDayLabel scrollElement={scrollElement} headers={dayHeaders} headerHeight={dayHeaderHeight} />
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="scrollbar-thin h-full overflow-y-auto overflow-x-hidden px-3 pb-6 sm:px-6"
        >
          <div
            className="relative w-full"
            style={{ height: totalHeight + (hasNextPage ? 80 : 0) }}
          >
            {/* Day headers — hover (or select mode) reveals a check to select the whole day */}
            {dayHeaders.map((header) => {
              const allSelected = header.messageIds.every((id) => selectedItems.has(id));
              const revealCheck = isSelectionMode || allSelected;
              return (
                <div
                  key={header.key}
                  className="group/day absolute inset-x-0 flex items-end pb-2.5 sm:pb-3"
                  style={{ top: header.top, height: dayHeaderHeight }}
                >
                  <button
                    type="button"
                    onClick={() => toggleGroupSelection(header.messageIds)}
                    aria-pressed={allSelected}
                    aria-label={`${allSelected ? "Deselect" : "Select"} all photos from ${header.label}`}
                    className={`group/daycheck grid h-5 shrink-0 place-items-center overflow-hidden outline-none transition-all duration-200 focus-visible:mr-2 focus-visible:w-5 focus-visible:opacity-100 ${
                      revealCheck
                        ? "mr-2 w-5 opacity-100"
                        : "w-0 opacity-0 group-hover/day:mr-2 group-hover/day:w-5 group-hover/day:opacity-100"
                    }`}
                  >
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full transition-colors group-focus-visible/daycheck:ring-2 group-focus-visible/daycheck:ring-primary ${
                        allSelected
                          ? "bg-primary text-primary-foreground"
                          : "border-2 border-foreground/35 hover:border-foreground/70"
                      }`}
                    >
                      {allSelected && <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />}
                    </span>
                  </button>
                  <h2 className="text-sm font-medium leading-5 text-foreground/85">
                    {header.label}
                  </h2>
                </div>
              );
            })}

            {positionedItems.map((item) => (
              <GalleryTile
                key={item.messageId}
                // The original stable item reference keeps MediaContent's memo effective
                item={stableItemsMap.get(item.messageId) || item}
                index={item.originalIndex}
                top={item.top}
                left={item.left}
                width={item.displayWidth}
                height={item.displayHeight}
                channelId={String(channelId)}
                liveContentUrl={liveContentUrls[item.messageId as any]}
                priority={item.originalIndex < 4}
                isSelected={selectedItems.has(item.messageId)}
                isSelectionMode={isSelectionMode}
                onOpen={openViewer}
                onToggle={toggleSelection}
              />
            ))}

            {/* Inline 300x250 ad banners between rows */}
            {adPositions.map((ad, adIdx) => (
              <div
                key={`ad-${adIdx}`}
                className="absolute flex items-center justify-center w-full"
                style={{ top: ad.top, height: ad.height }}
              >
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] uppercase tracking-[0.08em] text-foreground/25">
                    Advertisement
                  </span>
                  {/* Desktop Banner (728x90) */}
                  <div className="hidden md:flex">
                    <AdBanner728x90 />
                  </div>
                  {/* Mobile Banner (300x250) */}
                  <div className="flex md:hidden">
                    <AdBanner300x250 />
                  </div>
                </div>
              </div>
            ))}

            {/* Loading more indicator & intersection sentinel */}
            {hasNextPage && (
              <div
                ref={loadMoreRef}
                className={`absolute inset-x-0 flex h-20 items-center justify-center transition-opacity duration-300 ${
                  isFetchingNextPage ? "opacity-100" : "opacity-0"
                }`}
                style={{ top: totalHeight }}
              >
                <div className="flex items-center gap-2.5 text-sm text-foreground/50">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-foreground/15 border-t-primary" />
                  Loading more
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      )}

      {viewerOpen && (
        <MediaViewer
          items={viewerItems}
          startIndex={viewerIndex}
          channelId={String(channelId)}
          isOpen={viewerOpen}
          onClose={closeViewer}
          total={totalCount}
          onIndexChange={setViewerIndex}
          onNearEnd={loadMoreForViewer}
        />
      )}

      <ConfirmationDialog
        isOpen={isDialogOpen}
        onClose={handleDialogClose}
        onConfirm={handleDialogConfirm}
        title={`Delete ${selectedCount} ${selectedCount === 1 ? "photo" : "photos"}?`}
        message={`${selectedCount === 1 ? "It" : "They"}'ll also be deleted from your Telegram channel. This can't be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ChannelContent;
