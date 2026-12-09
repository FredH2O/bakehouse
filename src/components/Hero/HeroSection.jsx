"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-desserts.jpg"
        alt="A selection of freshly prepared cakes and desserts"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Image overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 lg:px-12">
        <motion.div
          className="max-w-3xl text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-rose-200">
            A Little Something Sweet
          </p>

          <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-8xl">
            Made to Be
            <span className="block font-pacifico font-normal text-rose-300">
              Savoured.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
            Discover a collection of delightful cakes and desserts, thoughtfully
            prepared for life's sweetest moments.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/cake-prices"
              className="rounded-full bg-rose-500 px-8 py-4 text-center font-semibold text-white shadow-lg transition duration-300 hover:bg-rose-600"
            >
              Explore Our Desserts
            </Link>

            <Link
              href="/how-to-order"
              className="rounded-full border border-white/70 px-8 py-4 text-center font-semibold text-white transition duration-300 hover:bg-white hover:text-zinc-900"
            >
              How to Order
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
