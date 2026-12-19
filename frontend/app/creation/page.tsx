import { Suspense } from "react";
import { AnnouncementBar } from "@/components/announcementBar";
import { CreationCategories } from "@/components/creationCategory";
import { Header } from "@/components/header";
import { ProductCard } from "@/components/productCard";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/lib/types";

export default function CreationPage() {
  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />

      <Suspense fallback={<p>Chargement des catégories...</p>}>
        <CreationCategories />
      </Suspense>

      <Suspense fallback={<p>Chargement des créations...</p>}>
        <ProductsList />
      </Suspense>
    </main>
  );
}

async function ProductsList() {
  const products: Product[] = await getProducts();

  return (
    <div className="max-w-[1320px] mx-auto grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard link="" key={product.id} {...product} />
      ))}
    </div>
  );
}
