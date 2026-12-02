import { Suspense } from "react";
import Catalog from "@/components/Catalog";
import ProductPageFooter from "@/components/ProductPageFooter";
import ProductPageHeader from "@/components/ProductPageHeader";
import { getProducts } from "@/lib/sheet";

export default async function Home() {
  const products = await getProducts();
  return (
    <div className="product-page">
      <ProductPageHeader />
      <Suspense fallback={null}>
        <Catalog products={products} />
      </Suspense>
      <ProductPageFooter />
    </div>
  );
}
