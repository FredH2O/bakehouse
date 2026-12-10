import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

const MainHeader = () => {
  return (
    <header
      className="
      fixed top-4 left-1/2 -translate-x-1/2
      z-50 w-[calc(100%-2rem)] max-w-6xl
      flex items-center justify-between
      rounded-2xl border border-white/30
      bg-white/70 backdrop-blur-md shadow-lg
      px-5 py-3
    "
    >
      {/* BRAND */}
      <Link href="/" className="flex items-center gap-3 shrink-0">
        <div className="relative w-12 h-12 shrink-0">
          <Image
            src="/images/logo.png"
            alt="Bakehouse logo"
            fill
            priority
            sizes="48px"
            className="object-contain rounded-full"
          />
        </div>

        <div>
          <h2 className="font-pacifico text-xl md:text-2xl text-zinc-800">
            Bakehouse
          </h2>
          <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-500">
            Freshly baked with care
          </p>
        </div>
      </Link>

      {/* NAVIGATION */}
      <Navigation />
    </header>
  );
};

export default MainHeader;
