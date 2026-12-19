import { getCategories } from "@/lib/api/categories";
import { Category } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export async function CreationCategories() {
  const categories = await getCategories();
  return (
    <section className=" px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-7 text-center">
          <h2 className="font-script text-4xl text-[#30384a]">Les créations</h2>

          <p className="mt-1 font-serif text-xs text-[#6f7180] sm:text-sm">
            Découvrez toutes nos créations faites main avec amour.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-3 sm:gap-8">
          {categories.map((category: Category) => (
            <Link
              key={category.name}
              href={`/creation/${category.slug}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#efcdbf] bg-[#fffdfb] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md sm:h-20 sm:w-20">
                {category.image && (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    unoptimized
                    className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <span className="mt-2 font-serif text-xs text-[#333846] sm:text-sm">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
