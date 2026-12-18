import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative z-0 mb-10 overflow-hidden ">
      <div className="relative mx-auto grid  max-w-[1450px] items-center px-4 py-10 sm:px-6 lg:min-h-[350px] lg:grid-cols-2 lg:px-10">
        <Image
          src="/images/headBanner.png"
          alt="Mes Boucles et Moi"
          fill
          priority
          className="object-contain"
        />
      </div>
    </section>
  );
}
