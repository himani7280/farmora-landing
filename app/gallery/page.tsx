import PageBanner from "@/components/common/PageBanner";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { galleryPageData } from "@/data/data";

export default function GalleryPage() {
  return (
    <>
      <PageBanner title={galleryPageData.banner.title} />
      <GalleryGrid />
    </>
  );
}
