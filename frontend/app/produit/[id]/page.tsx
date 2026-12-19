import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";
import ProductDetails from "@/components/productDetails";
import { getProduct } from "@/lib/api/products";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function productDetailsPage({ params }: Props) {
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
