"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, X, ShoppingBag } from "lucide-react";

import { NavLink } from "./navLink";
import { HeaderIcon } from "./headerIcon";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 backdrop-blur">
      <div className="mx-auto flex h-24 max-w-[1450px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="relative h-20 w-32 shrink-0">
          <Image
            src="/images/logo.png"
            alt="Mes Boucles et Moi"
            fill
            priority
            className="object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          <NavLink href="/">Accueil</NavLink>
          <NavLink href="/collection-signature">Collection</NavLink>
          <NavLink href="/creation">Création</NavLink>
          <NavLink href="/personnalisation">Personnalisation</NavLink>
          <NavLink href="/a-propos">À propos</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <HeaderIcon
            label="Mes favoris"
            className="hidden sm:inline-flex"
            badge={0}
          >
            <Heart />
          </HeaderIcon>

          <Link
            href="/panier"
            aria-label="Mon panier"
            className="relative flex h-10 w-10 items-center justify-center"
          >
            <ShoppingBag className="h-6 w-6 stroke-[1.4]" />
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {menuOpen && (
          <nav className="absolute left-0 top-full z-[110] w-full border-t border-[#f3d9dd] bg-[#fffaf7] shadow-lg lg:hidden">
            <div className="flex flex-col items-center gap-1 px-6 py-5">
              {[
                ["/", "Accueil"],
                ["/collection-signature", "Collection"],
                ["/personnalisation", "Personnalisation"],
                ["/creation", "Création"],
                ["/a-propos", "À propos"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="w-full rounded-lg px-4 py-3 text-center transition hover:bg-[#fcebee]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
