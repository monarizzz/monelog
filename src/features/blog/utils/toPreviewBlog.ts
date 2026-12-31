import { Blog } from "@/libs/schema/contents/Blog/blog";

export type DraftBlog = Pick<Blog, "id" | "createdAt" | "updatedAt"> &
  Partial<Blog>;

/** 未入力の項目と、未公開のため存在しない公開日を補う */
const toPreviewBlog = (draft: DraftBlog): Blog => {
  // 空のまま渡すと、dayjs(undefined) が現在時刻を公開日として表示してしまう
  const publishedAt = draft.publishedAt ?? draft.updatedAt;

  return {
    ...draft,
    publishedAt,
    revisedAt: draft.revisedAt ?? publishedAt,
    title: draft.title ?? "",
    body: draft.body ?? "",
    categories: draft.categories ?? [],
    development_env: draft.development_env ?? [],
  };
};

export default toPreviewBlog;
