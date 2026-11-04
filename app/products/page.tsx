import PageBanner from "@/components/common/PageBanner";
import ProductGrid from "@/components/products/ProductGrid";
import { productsPageData } from "@/data/data";

export default function ProductsPage() {
  return (
    <>
      <PageBanner title={productsPageData.banner.title} />
      <ProductGrid />
    </>
  );
}
