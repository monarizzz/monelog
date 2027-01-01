import { afterEach, describe, expect, test, vi } from "vitest";
import formatJstDateTime from "./formatJstDateTime";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe.each(["UTC", "Asia/Tokyo", "America/New_York"])(
  "実行環境のタイムゾーンが %s のとき",
  (timeZone) => {
    test("UTC の日時を日本時間で返す", () => {
      vi.stubEnv("TZ", timeZone);
      expect(formatJstDateTime("2026-12-30T12:56:00.000Z")).toBe(
        "2026/12/30 21:56",
      );
    });

    test("日本時間で日付が変わる場合は翌日の日付を返す", () => {
      vi.stubEnv("TZ", timeZone);
      expect(formatJstDateTime("2026-12-31T15:00:00.000Z")).toBe(
        "2027/01/01 00:00",
      );
    });
  },
);
