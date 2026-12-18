import Link from "next/link";

import { Header } from "@/components/header";
import { AnnouncementBar } from "@/components/announcementBar";
import { HeroSection } from "@/components/heroSection";

const collections = [
  {
    name: "Lila",
    description: "Douceur et délicatesse",
    image: "/images/collections/lila.jpg",
    slug: "lila",
  },
  {
    name: "Shadow",
    description: "Caractère et élégance",
    image: "/images/collections/shadow.jpg",
    slug: "shadow",
  },
  {
    name: "Marley",
    description: "Originalité et personnalité",
    image: "/images/collections/marley.jpg",
    slug: "marley",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-[#182132]">
      <AnnouncementBar />
      <Header />
      <HeroSection />

      {/* COLLECTION SIGNATURE */}
      <section
        id="collection-signature"
        className="relative bg-transparent px-4 py-10 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm uppercase tracking-[0.25em] text-[#b77b80]">
              Mes univers
            </p>

            <h2 className="font-serif text-3xl text-[#bd6475] sm:text-4xl">
              Collection Signature
            </h2>

            <div className="mx-auto my-4 h-px w-20 bg-[#d9a5a8]" />

            <p className="font-serif text-lg italic text-[#4c4145]">
              Trois univers, trois personnalités, une même signature.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {collections.map((collection) => (
              <Link
                key={collection.name}
                href={`/collection-signature/${collection.slug}`}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={collection.image}
                    alt={`Collection ${collection.name}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-5 pt-12 text-center text-white">
                  <h3 className="font-serif text-2xl italic">
                    {collection.name}
                  </h3>
                  <p className="mt-1 text-sm">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/collection-signature"
              className="inline-flex items-center gap-3 rounded-full bg-[#c9667a] px-8 py-3 text-white transition hover:bg-[#a94e63]"
            >
              Découvrir la Collection Signature →
            </Link>
          </div>
        </div>
      </section>

      {/* LES CRÉATIONS */}
      <section
        id="creations"
        className="relative bg-transparent px-4 py-16 sm:px-6 lg:px-10"
      >
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/creations/creations-presentoir.jpg"
              alt="Créations artisanales Mes Boucles et Moi"
              className="max-h-[420px] min-h-[280px] w-full object-cover"
            />
          </div>

          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl text-[#bd6475] sm:text-4xl">
              Les créations
            </h2>

            <div className="mx-auto my-4 h-px w-20 bg-[#d9a5a8]" />

            <h3 className="mb-5 font-serif text-2xl italic text-[#754b52]">
              Inspirez-vous, puis imaginez le vôtre ✨
            </h3>

            <p className="text-base leading-8 text-[#55484b]">
              Découvrez les créations Mes Boucles et Moi et choisissez le modèle
              qui vous ressemble. Une autre couleur ? Une finition dorée ou
              argentée ? Une association différente ? La plupart des créations
              sont réalisées à la demande et peuvent être personnalisées selon
              vos envies.
            </p>

            <Link
              href="/creation"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c9667a] px-8 py-3 text-white transition hover:bg-[#a94e63]"
            >
              Découvrir les créations →
            </Link>
          </div>
        </div>
      </section>

      {/* PERSONNALISATION */}
      <section
        id="personnalisation"
        className="bg-transparent px-4 py-16 sm:px-6 lg:px-10"
      >
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/personnalisation/atelier.jpg"
              alt="Matériaux et couleurs pour personnaliser un bijou"
              className="max-h-[420px] min-h-[280px] w-full object-cover"
            />
          </div>

          <div className="text-center">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[#b77b80]">
              Votre imagination
            </p>

            <h2 className="font-serif text-3xl text-[#bd6475] sm:text-4xl">
              Personnalisation
            </h2>

            <div className="mx-auto my-4 h-px w-20 bg-[#d9a5a8]" />

            <h3 className="mb-5 font-serif text-2xl italic text-[#754b52]">
              Un bijou qui vous ressemble
            </h3>

            <p className="leading-8 text-[#55484b]">
              Une couleur, une forme, une idée… Créons ensemble le bijou qui
              vous ressemble. Adaptez une création existante, choisissez vos
              couleurs, vos finitions dorées ou argentées, ou imaginons ensemble
              une création plus personnelle.
            </p>

            <Link
              href="/personnalisation"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c9667a] px-8 py-3 text-white transition hover:bg-[#a94e63]"
            >
              Imaginer mon bijou →
            </Link>
          </div>
        </div>
      </section>

      {/* LES ENGAGEMENTS */}
      <section className="border-y border-[#e9d8d4] px-4 py-8">
        <div className="mx-auto grid max-w-[1300px] grid-cols-2 gap-6 text-center sm:grid-cols-3 lg:grid-cols-5">
          {[
            ["✧", "ARGENT 925", "de qualité"],
            ["♡", "FAIT MAIN", "avec passion"],
            ["✎", "PERSONNALISATION", "sur mesure"],
            ["✿", "CRÉATIONS UNIQUES", "en petites séries"],
            ["◇", "ENTREPRISE", "française"],
          ].map(([icon, title, description]) => (
            <div key={title}>
              <span className="text-3xl text-[#a66c74]">{icon}</span>
              <h3 className="mt-2 text-xs font-semibold tracking-wide text-[#754b52]">
                {title}
              </h3>
              <p className="text-sm text-[#8d7779]">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
