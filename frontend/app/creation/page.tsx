import { AnnouncementBar } from "@/components/announcementBar";
import { CreationCategories } from "@/components/creationCategory";
import { Header } from "@/components/header";
import { ProductCard } from "@/components/productCard";
import { getProducts } from "@/lib/api/products";
import { Product } from "@/lib/types";

export default async function CreationPage() {
  const products = await getProducts();
  console.log("Produits :", products);
  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />
      <CreationCategories />
      <div className="max-w-[1320px] mx-auto grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product: Product) => (
          <ProductCard link={""} key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
