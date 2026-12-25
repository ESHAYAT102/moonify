export const CALENDAR_WEEKS = 6;
export const CALENDAR_HEADER_HEIGHT = 3;
export const MIN_TERMINAL_WIDTH = 99;
const MIN_CELL_HEIGHT = 3;
const BORDER_HEIGHT = 2;
const SIDEBAR_MIN_HEIGHT = 26;

export const MIN_TERMINAL_HEIGHT = Math.max(
  SIDEBAR_MIN_HEIGHT,
  BORDER_HEIGHT + CALENDAR_HEADER_HEIGHT + CALENDAR_WEEKS * MIN_CELL_HEIGHT,
);

export function calendarLayout(width: number, height: number) {
  const tooSmall = width < MIN_TERMINAL_WIDTH || height < MIN_TERMINAL_HEIGHT;
  const borderedHeight = height - BORDER_HEIGHT - CALENDAR_HEADER_HEIGHT;
  const weekGaps = CALENDAR_WEEKS - 1;
  const compact =
    width < 120 || borderedHeight < 2 + weekGaps + CALENDAR_WEEKS * MIN_CELL_HEIGHT;
  const padding = compact ? 0 : 1;
  const rowsHeight = borderedHeight - 2 * padding;
  const rowGap = rowsHeight >= weekGaps + CALENDAR_WEEKS * MIN_CELL_HEIGHT ? 1 : 0;
  const maxCellHeight = compact ? 4 : 5;
  const cellHeight = Math.max(
    MIN_CELL_HEIGHT,
    Math.min(maxCellHeight, Math.floor((rowsHeight - rowGap * weekGaps) / CALENDAR_WEEKS)),
  );
  return { tooSmall, compact, padding, rowGap, cellHeight };
}
