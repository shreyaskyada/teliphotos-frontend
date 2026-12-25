import type { RenderItem } from "./types";

export interface DayGroup {
  key: string;
  label: string;
  /** Index of the group's first item in the full list */
  start: number;
  items: RenderItem[];
}

const MS_PER_DAY = 86_400_000;

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

// "Today", "Yesterday", "Mon, Dec 22", or "Mon, Dec 22, 2025" for other years
export const formatDayLabel = (date: Date, now: Date) => {
  // Rounded, so days that are 23h or 25h long (DST) still count as one
  const daysAgo = Math.round(
    (startOfDay(now).getTime() - startOfDay(date).getTime()) / MS_PER_DAY
  );
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "Yesterday";

  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(date.getFullYear() !== now.getFullYear() && { year: "numeric" }),
  });
};

/**
 * Splits items (already sorted newest first) into one group per local calendar day.
 * `date` is a Unix timestamp in seconds; items without one go in a trailing "Undated" group.
 */
export const groupByDay = (
  items: RenderItem[],
  now: Date = new Date()
): DayGroup[] => {
  const groups: DayGroup[] = [];
  let current: DayGroup | undefined;

  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const date = item.date ? new Date(item.date * 1000) : null;
    const key = date
      ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
      : "undated";

    if (!current || current.key !== key) {
      current = {
        key,
        label: date ? formatDayLabel(date, now) : "Undated",
        start: index,
        items: [],
      };
      groups.push(current);
    }
    current.items.push(item);
  }

  return groups;
};
