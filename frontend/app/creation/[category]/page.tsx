import { Suspense } from "react";
import { AnnouncementBar } from "@/components/announcementBar";
import { CreationCategories } from "@/components/creationCategory";
import { Header } from "@/components/header";
import { ProductCard } from "@/components/productCard";
import { getProductsByCategory } from "@/lib/api/products";
import { Product } from "@/lib/types";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function ProductCategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Chargement de la catégorie...</p>}>
      <CategoryPageContent params={params} />
    </Suspense>
  );
}
async function CategoryPageContent({ params }: Props) {
  const { category } = await params;

  const products: Product[] = await getProductsByCategory(category);
  console.log("Produits de la catégorie :", products);
  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />
      <CreationCategories />
      <div className="max-w-[1320px] mx-auto grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product: any) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
