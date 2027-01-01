import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LayoutMain from "@/commons/layout/components/LayoutMain/LayoutMain";
import BlogDetail from "@/features/blog/components/BlogDetail/BlogDetail";
import toPreviewBlog from "@/features/blog/utils/toPreviewBlog";
import { isNotFoundError } from "@/infra/microCMS/isNotFoundError";
import getBlogListDetail from "@/infra/microCMS/repositories/contents/getBlogListDetail";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ draftKey?: string | string[] }>;
};

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "プレビュー",
  robots: { index: false, follow: false },
};

const getDraft = async (contentId: string, draftKey: string) => {
  try {
    return await getBlogListDetail({ contentId, draftKey });
  } catch (error) {
    if (isNotFoundError(error)) notFound();
    throw error;
  }
};

// /blog/[id] で draftKey を読むと公開記事まで動的レンダリングになるため、ルートを分けている
const BlogPreviewPage = async ({ params, searchParams }: Props) => {
  const { id } = await params;
  const { draftKey } = await searchParams;
  if (typeof draftKey !== "string" || draftKey === "") notFound();

  const blog = toPreviewBlog(await getDraft(id, draftKey));

  return (
    <LayoutMain>
      <BlogDetail
        blog={blog}
        category={blog.categories}
        blogNavigation={{ backBlog: null, nextBlog: null }}
      />
    </LayoutMain>
  );
};

export default BlogPreviewPage;
