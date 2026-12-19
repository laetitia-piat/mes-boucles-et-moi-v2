import { Suspense } from "react";

import Image from "next/image";
import Link from "next/link";

import { AnnouncementBar } from "@/components/announcementBar";
import { Header } from "@/components/header";
import { getCollections } from "@/lib/api/collections";
import type { Collection } from "@/lib/types";

const collectionPresentation: Record<
  string,
  {
    subtitle: string;
    image: string;
    colors: string[];
  }
> = {
  lila: {
    subtitle: "Une touche de douceur",
    image: "/images/collections/lila.jpg",
    colors: ["Rose poudré", "Mauve", "Ivoire"],
  },
  shadow: {
    subtitle: "L'élégance avec du caractère",
    image: "/images/collections/shadow.jpg",
    colors: ["Noir", "Doré", "Vert"],
  },
  marley: {
    subtitle: "La couleur en liberté",
    image: "/images/collections/marley.jpg",
    colors: ["Marron", "Doré"],
  },
};

async function CollectionSignatureContent() {
  const collections: Collection[] = await getCollections();
  console.log("collections", collections);
  const orderedCollections = [...collections]
    .filter((collection) => collection.is_active)
    .sort((a, b) => {
      const order = ["lila", "shadow", "marley"];
      return order.indexOf(a.slug) - order.indexOf(b.slug);
    });

  return (
    <main className="min-h-screen overflow-hidden text-[#182132]">
      <AnnouncementBar />
      <Header />

      {/* INTRODUCTION */}
      <section className="px-4 pb-14 pt-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#b77b80]">
            Mes Boucles et Moi
          </p>

          <h1 className="font-serif text-4xl text-[#bd6475] sm:text-5xl">
            Collection Signature
          </h1>

          <div className="mx-auto my-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-[#d9a5a8]" />
            <span className="text-xl text-[#bd6475]">♡</span>
            <span className="h-px w-16 bg-[#d9a5a8]" />
          </div>

          <p className="font-serif text-xl italic text-[#754b52] sm:text-2xl">
            Trois univers, trois personnalités, une même signature.
          </p>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#55484b]">
            Bienvenue dans l'univers des collections permanentes Mes Boucles et
            Moi. Lila, Shadow et Marley racontent chacune une histoire et
            dévoilent une identité qui leur est propre.
            <br />
            Laissez-vous guider par vos envies et découvrez la collection qui
            vous ressemble.
          </p>
        </div>
      </section>

      {/* SOMMAIRE DES COLLECTIONS */}
      <section className="px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-3 sm:gap-8">
          {orderedCollections.map((collection) => {
            const presentation = collectionPresentation[collection.slug];
            const image = collection.image || presentation?.image;

            if (!presentation) return null;

            return (
              <a
                key={collection.id}
                href={`#${collection.slug}`}
                className="group text-center"
              >
                <div className="mx-auto mb-3 aspect-square max-w-[190px] overflow-hidden rounded-full border border-[#dfc2bc] p-1">
                  <Image
                    src={image}
                    alt={`Collection ${collection.name}`}
                    width={400}
                    height={400}
                    unoptimized
                    className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <h2 className="font-serif text-lg italic text-[#754b52] sm:text-2xl">
                  {collection.name}
                </h2>

                <span className="mt-1 inline-block text-xs text-[#a66c74] transition group-hover:underline">
                  Découvrir ↓
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* PRÉSENTATION DES COLLECTIONS */}
      {orderedCollections.map((collection, index) => {
        const presentation = collectionPresentation[collection.slug];

        if (!presentation) return null;

        const image = collection.image || presentation.image;

        return (
          <section
            key={collection.id}
            id={collection.slug}
            className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10"
          >
            <div className="mx-auto max-w-[1250px]">
              <div className="mb-10 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.25em] text-[#b77b80]">
                  Collection {String(index + 1).padStart(2, "0")}
                </p>

                <h2 className="font-serif text-4xl italic text-[#bd6475] sm:text-5xl">
                  {collection.name}
                </h2>

                <div className="mx-auto my-4 h-px w-20 bg-[#d9a5a8]" />

                <p className="font-serif text-lg text-[#754b52] sm:text-xl">
                  {presentation.subtitle}
                </p>
              </div>

              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* PHOTO */}
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={image}
                    alt={`Bijoux de la collection ${collection.name}`}
                    width={1000}
                    height={800}
                    unoptimized
                    className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-[1.02]"
                  />
                </div>

                {/* TEXTE */}
                <div className="px-2 py-4 sm:px-8">
                  <h3 className="font-serif text-2xl italic text-[#754b52]">
                    L'univers {collection.name}
                  </h3>

                  <p className="mt-6 leading-8 text-[#55484b]">
                    {collection.description}
                  </p>

                  <p className="mt-5 leading-8 text-[#55484b]">
                    Chaque création est pensée pour apporter une touche
                    personnelle à votre style. Retrouvez les modèles de cette
                    collection et laissez-vous inspirer par leurs formes et
                    leurs associations.
                  </p>

                  {/* COULEURS */}
                  <div className="mt-7">
                    <p className="mb-3 text-sm font-medium uppercase tracking-wider text-[#a66c74]">
                      L'univers de couleurs
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {presentation.colors.map((color) => (
                        <span
                          key={color}
                          className="rounded-full border border-[#dfc2bc] px-4 py-2 text-sm text-[#754b52]"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/collection-signature/${collection.slug}`}
                    className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#c9667a] px-8 py-3 text-white transition hover:bg-[#a94e63]"
                  >
                    Découvrir la collection {collection.name}
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CONCLUSION */}
      <section className="px-4 py-20 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <span className="text-3xl text-[#bd6475]">♡</span>

          <h2 className="mt-4 font-serif text-3xl italic text-[#bd6475] sm:text-4xl">
            Et si votre bijou racontait votre histoire ?
          </h2>

          <p className="mt-5 leading-8 text-[#55484b]">
            Une création vous plaît ? Vous pouvez la conserver telle quelle ou
            lui apporter votre touche personnelle. Couleurs, finitions et
            associations : imaginons ensemble le bijou qui vous ressemble.
          </p>

          <Link
            href="/personnalisation"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#c9667a] px-8 py-3 text-[#a94e63] transition hover:bg-[#c9667a] hover:text-white"
          >
            Personnaliser mon bijou
            <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
export default function CollectionSignaturePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center text-[#754b52]">
          Chargement des collections...
        </main>
      }
    >
      <CollectionSignatureContent />
    </Suspense>
  );
}
