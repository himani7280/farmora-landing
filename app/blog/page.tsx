import PageBanner from "@/components/common/PageBanner";
import BlogList from "@/components/blog/BlogList";
import { blogPageData } from "@/data/data";

export default function BlogPage() {
  return (
    <>
      <PageBanner title={blogPageData.banner.title} />
      <BlogList />
    </>
  );
}
