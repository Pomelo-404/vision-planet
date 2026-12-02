import ProductPageFooter from "@/components/ProductPageFooter";
import ProductPageHeader from "@/components/ProductPageHeader";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="product-page">
      <ProductPageHeader />
      {children}
      <ProductPageFooter />
    </div>
  );
}
