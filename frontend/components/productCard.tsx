import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string | null;
  //reviews: number;
  link: string;
  collection_slug: string | null;
};

export function ProductCard({
  id,
  name,
  price,
  image,
  //reviews,
  collection_slug,
}: ProductCardProps) {
  return (
    <article className="max-w-xs group relative overflow-hidden rounded-lg border border-[#eeddd5] bg-[#fffaf7]">
      <button
        type="button"
        aria-label={`Ajouter ${name} aux favoris`}
        className="absolute right-2 top-2 z-10 rounded-full p-1 transition hover:bg-white"
      >
        <Heart className="h-4 w-4 stroke-[1.4] text-[#62554f]" />
      </button>

      <Link href={`/produit/${id}`}>
        <div className="relative aspect-[1.08/1] overflow-hidden bg-[#f4ebe5]">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain transition duration-500 group-hover:scale-105"
            />
          ) : null}
        </div>

        <div className="px-3 py-3 text-center">
          <h3 className="font-serif text-sm">{name}</h3>
          <p className="mt-2 text-xs">{price} €</p>

          <div className="mt-1 flex items-center justify-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-3 w-3 fill-[#e79b12] text-[#e79b12]"
                />
              ))}
            </div>
            {/* <span className="text-[10px] text-[#4a4644]">({reviews})</span> */}
          </div>
        </div>
      </Link>
    </article>
  );
}
