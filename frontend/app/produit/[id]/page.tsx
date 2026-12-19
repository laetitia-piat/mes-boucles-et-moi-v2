import { Suspense } from "react";
import { connection } from "next/server";
import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";
import ProductDetails from "@/components/productDetails";
import { getProduct } from "@/lib/api/products";

type Props = {
  params: Promise<{ id: string }>;
};

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Chargement du produit...</p>}>
      <ProductDetailsPage params={params} />
    </Suspense>
  );
}

async function ProductDetailsPage({ params }: Props) {
  await connection();

  const { id } = await params;
  const product = await getProduct(Number(id));

  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />
      <ProductDetails product={product} />
    </main>
  );
}
