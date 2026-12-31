import { test, expect } from "vitest";
import { isNotFoundError } from "./isNotFoundError";

test("microCMS の 404 は true", () => {
  const error = new Error(
    "fetch API response status: 404\n  message is `Not Found`",
  );
  expect(isNotFoundError(error)).toBe(true);
});

test.each([
  ["認証エラー", new Error("fetch API response status: 401")],
  ["サーバーエラー", new Error("fetch API response status: 500")],
  ["ネットワークエラー", new Error("Network Error.")],
  ["Error 以外", "fetch API response status: 404"],
])("%s は false", (_, error) => {
  expect(isNotFoundError(error)).toBe(false);
});
