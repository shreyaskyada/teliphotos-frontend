import { useMemo } from "react";
import type { RenderItem } from "./types";

export type JustifiedItem = RenderItem & {
  originalIndex: number;
  displayWidth: number;
  displayHeight: number;
};

export interface JustifiedRow {
  items: JustifiedItem[];
  rowHeight: number;
  totalWidth: number;
}

export interface JustifiedLayoutOptions {
  containerWidth: number;
  targetRowHeight: number;
  maxRowHeight: number;
  minRowHeight: number;
  spacing: number;
}

/**
 * Packs items into rows that fill the container width exactly.
 * `indexOffset` is added to each item's `originalIndex`, so a slice of a larger
 * list (e.g. one day of photos) keeps indexes into the full list.
 */
export const computeJustifiedRows = (
  items: RenderItem[],
  options: JustifiedLayoutOptions,
  indexOffset = 0
): JustifiedRow[] => {
  const { containerWidth, targetRowHeight, maxRowHeight, minRowHeight, spacing } = options;
  if (!items.length || containerWidth <= 0) return [];

  type Pending = RenderItem & { originalIndex: number };
  const aspect = (item: RenderItem) =>
    item.width && item.height ? item.width / item.height : 1;
  // Height at which the row exactly fills the container
  const fitHeight = (row: Pending[]) =>
    (containerWidth - (row.length - 1) * spacing) /
    row.reduce((sum, item) => sum + aspect(item), 0);

  const rows: JustifiedRow[] = [];
  const pushRow = (row: Pending[], rowHeight: number) => {
    const rowItems = row.map((item) => ({
      ...item,
      displayWidth: rowHeight * aspect(item),
      displayHeight: rowHeight,
    }));
    rows.push({
      items: rowItems,
      rowHeight,
      totalWidth: rowItems.reduce((sum, item) => sum + item.displayWidth, 0) + (row.length - 1) * spacing,
    });
  };

  let row: Pending[] = [];
  items.forEach((item, index) => {
    const next: Pending = { ...item, originalIndex: indexOffset + index };
    const withNext = [...row, next];
    const heightWith = fitHeight(withNext);

    // Still room at the target height
    if (heightWith > targetRowHeight) {
      row = withNext;
      return;
    }

    // Full: break before or after this item, whichever lands closer to the target height
    if (row.length > 0) {
      const heightWithout = fitHeight(row);
      const preferWithout =
        heightWithout <= maxRowHeight &&
        (heightWith < minRowHeight ||
          Math.abs(heightWithout - targetRowHeight) < Math.abs(heightWith - targetRowHeight));
      if (preferWithout) {
        pushRow(row, heightWithout);
        row = [next];
        // A very wide photo (panorama) can fill a row on its own
        const aloneHeight = fitHeight(row);
        if (aloneHeight <= targetRowHeight) {
          pushRow(row, aloneHeight);
          row = [];
        }
        return;
      }
    }

    pushRow(withNext, heightWith);
    row = [];
  });

  // A trailing row that can't fill the width stays at the target height and is
  // left-aligned, instead of blowing a lone photo up to maxRowHeight
  if (row.length) pushRow(row, Math.min(targetRowHeight, fitHeight(row)));

  return rows;
};

export const useJustifiedLayout = (
  items: RenderItem[],
  options: JustifiedLayoutOptions
) => {
  const { containerWidth, targetRowHeight, maxRowHeight, minRowHeight, spacing } =
    options;

  return useMemo(() => {
    const rows = computeJustifiedRows(items, {
      containerWidth,
      targetRowHeight,
      maxRowHeight,
      minRowHeight,
      spacing,
    });
    const totalHeight = rows.reduce(
      (sum, row, index) => sum + row.rowHeight + (index > 0 ? spacing : 0),
      0
    );
    return { rows, totalHeight };
  }, [items, containerWidth, targetRowHeight, maxRowHeight, minRowHeight, spacing]);
};

// Hook to get responsive target row height based on screen size
export const useResponsiveRowHeight = (containerWidth: number) => {
  return useMemo(() => {
    // Increase base heights for better space utilization
    if (containerWidth >= 1536) return 250; // 2xl - larger screens can handle bigger rows
    if (containerWidth >= 1280) return 220; // xl
    if (containerWidth >= 1024) return 200; // lg
    if (containerWidth >= 768) return 180; // md
    if (containerWidth >= 640) return 160; // sm
    return 140; // xs - increased from 120 for better coverage
  }, [containerWidth]);
};
