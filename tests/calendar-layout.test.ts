import { expect, test } from "bun:test";
import { CALENDAR_HEADER_HEIGHT, CALENDAR_WEEKS, calendarLayout } from "../src/calendar-layout";

test("all six weeks fit within the calendar pane at supported terminal sizes", () => {
  for (const width of [99, 100, 119, 120, 160]) {
    for (let height = 26; height <= 48; height++) {
      const { tooSmall, padding, rowGap, cellHeight } = calendarLayout(width, height);
      expect(tooSmall).toBe(false);
      const totalHeight =
        2 + 2 * padding + CALENDAR_HEADER_HEIGHT +
        CALENDAR_WEEKS * cellHeight + (CALENDAR_WEEKS - 1) * rowGap;
      expect(totalHeight).toBeLessThanOrEqual(height);
    }
  }
  expect(calendarLayout(98, 26).tooSmall).toBe(true);
  expect(calendarLayout(99, 25).tooSmall).toBe(true);
});
