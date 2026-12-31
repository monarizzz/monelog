import { test, expect } from "vitest";
import { Blog } from "@/libs/schema/contents/Blog/blog";
import toPreviewBlog from "./toPreviewBlog";

test("公開済み記事の下書き：値をそのまま返す", () => {
  const blog: Blog = {
    id: "1",
    title: "記事1",
    body: "<p>本文</p>",
    categories: [{ id: "next", name: "Next.js" }],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-04T00:00:00.000Z",
    publishedAt: "2026-01-02T00:00:00.000Z",
    revisedAt: "2026-01-03T00:00:00.000Z",
    development_env: ["prod"],
  };
  expect(toPreviewBlog(blog)).toEqual(blog);
});

test("未公開で未入力の下書き：日付は更新日時、他は空で補う", () => {
  const draft = {
    id: "1",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-04T00:00:00.000Z",
  };
  expect(toPreviewBlog(draft)).toEqual({
    ...draft,
    publishedAt: draft.updatedAt,
    revisedAt: draft.updatedAt,
    title: "",
    body: "",
    categories: [],
    development_env: [],
  });
});
