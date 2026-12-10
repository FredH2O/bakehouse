"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CupSoda } from "lucide-react";

const products = [
  {
    title: "Celebration Cakes",
    description: "Beautiful cakes for life's special moments.",
    image: "/images/collection-cakes.jpg",
    href: "/cake-prices",
  },
  {
    title: "Cupcakes",
    description: "Small treats, big happiness.",
    image: "/images/collection-cupcakes.jpg",
    href: "/cake-prices",
  },
  {
    title: "Desserts",
    description: "Indulgent delights for every craving.",
    image: "/images/collection-desserts.jpg",
    href: "/cake-prices",
  },
];

const SignatureCollection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F1E9] py-24 lg:py-32">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#EBCBC4]/50 blur-[2px]" />

      <div className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#EBCBC4]/50 blur-[2px]" />

      {/* Main Content */}
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-6 md:px-12 lg:grid-cols-[0.85fr_2fr] lg:gap-12 xl:px-20">
        {/* Section Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#702D3C]">
            Our Signature Collection
          </p>

          <h2 className="font-serif text-5xl leading-[1.1] text-[#34231F] md:text-6xl xl:text-7xl">
            Our Signature
            <span className="block">Collection</span>
          </h2>

          <p className="mt-7 font-pacifico text-3xl leading-relaxed text-[#974F5B] md:text-4xl">
            Crafted with love,
            <br />
            made to delight.
          </p>

          <div className="my-7 h-px w-24 bg-[#B78C7E]" />

          <p className="max-w-sm text-base leading-8 text-[#74635B] md:text-lg">
            From classic favourites to unique creations, explore our handcrafted
            cakes and desserts.
          </p>

          <Link
            href="/cake-prices"
            className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#702D3C] px-8 py-4 font-medium text-white shadow-lg shadow-[#702D3C]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#55212E]"
          >
            View Our Menu
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </motion.div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
            >
              <Link
                href={product.href}
                className="group block h-full overflow-hidden rounded-[24px] border border-[#E8D8CD] bg-[#FCF8F3] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#702D3C]/10"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Product Information */}
                <div className="flex flex-col items-center px-4 py-7 text-center">
                  <h3 className="font-serif text-xl text-[#34231F] md:text-2xl">
                    {product.title}
                  </h3>

                  <p className="mt-3 max-w-[210px] text-sm leading-6 text-[#74635B]">
                    {product.description}
                  </p>

                  {/* Explore Link */}
                  <span className="mt-6 inline-flex items-center gap-2 border-b border-[#702D3C]/50 pb-1 text-sm font-medium text-[#702D3C]">
                    Explore
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto mt-20 flex max-w-xl flex-col items-center px-6"
      >
        <div className="flex w-full items-center gap-5">
          <div className="h-px flex-1 bg-[#B78C7E]" />

          <CupSoda size={23} strokeWidth={1.4} className="text-[#702D3C]" />

          <div className="h-px flex-1 bg-[#B78C7E]" />
        </div>

        <p className="mt-5 text-center text-[10px] font-semibold tracking-[0.25em] text-[#702D3C] sm:text-xs sm:tracking-[0.35em]">
          A LITTLE SWEETNESS IN EVERY BITE
        </p>
      </motion.div>
    </section>
  );
};

export default SignatureCollection;
