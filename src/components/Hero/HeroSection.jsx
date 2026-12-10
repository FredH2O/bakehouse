"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F1E9] text-[#34231F]">
      {/* Decorative background detail */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#E8D8CD]/40 blur-3xl" />

      <div className="relative mx-auto grid min-h-[93vh] max-w-[1440px] items-center gap-12 px-6 pb-16 pt-32 md:px-12 lg:grid-cols-2 lg:gap-16 lg:px-20">
        {/* Left: Editorial content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 max-w-xl"
        >
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#9A625C]">
            The Art of Something Sweet
          </p>

          <h1 className="font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-7xl xl:text-[82px]">
            Every Moment
            <br />
            Deserves a
            <span className="mt-1 block font-pacifico text-[#974F5B]">
              Sweeter Ending.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-8 text-[#74635B] sm:text-lg">
            Beautiful cakes, delightful desserts and little moments of
            sweetness, made to bring people together.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/cake-prices"
              className="rounded-full bg-[#702D3C] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#702D3C]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#55212E]"
            >
              Discover Our Collection
            </Link>

            <Link
              href="/how-to-order"
              className="border-b border-[#702D3C]/40 pb-1 text-sm font-semibold text-[#702D3C] transition hover:border-[#702D3C]"
            >
              How to Order ↗
            </Link>
          </div>

          {/* Brand signature */}
          <div className="mt-14 flex items-center gap-4">
            <div className="h-px w-12 bg-[#B78C7E]" />
            <p className="text-xs tracking-[0.18em] text-[#8B756B]">
              CAKES · DESSERTS · CELEBRATIONS
            </p>
          </div>
        </motion.div>

        {/* Right: Hero photography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="relative h-[430px] overflow-hidden rounded-t-[48%] rounded-b-2xl sm:h-[540px] lg:h-[620px]">
            <Image
              src="/images/hero-desserts.jpg"
              alt="Beautiful selection of Leks Bakehouse cakes and desserts"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-1000 hover:scale-105"
            />
          </div>

          {/* Floating signature seal */}
          <div className="absolute -bottom-7 -left-5 flex h-28 w-28 rotate-[-12deg] flex-col items-center justify-center rounded-full border border-[#B78C7E] bg-[#F7F1E9] shadow-lg sm:-left-10 sm:h-32 sm:w-32">
            <span className="font-pacifico text-xl text-[#702D3C]">
              Made with
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#702D3C]">
              Love ♡
            </span>
          </div>

          {/* Small decorative detail */}
          <div className="absolute -right-3 top-12 hidden h-20 w-20 rounded-full border border-[#B78C7E]/50 lg:block" />
        </motion.div>
      </div>

      {/* Bottom brand strip */}
      <div className="border-t border-[#DCCBC0]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:px-12 sm:text-left lg:px-20">
          <p className="text-xs tracking-[0.2em] text-[#8B756B]">
            A LITTLE LUXURY IN EVERY SLICE.
          </p>
          <p className="text-xs tracking-[0.15em] text-[#8B756B]">
            WELCOME TO BAKEHOUSE
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
