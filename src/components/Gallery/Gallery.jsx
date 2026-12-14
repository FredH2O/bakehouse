"use client";

import { useState, useEffect, Fragment } from "react";
import Image from "next/image";
import { motion, easeInOut } from "framer-motion";

const Gallery = () => {
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/data/gallery.json");
        const data = await res.json();
        setGallery(data);
      } catch (error) {
        console.error("Error fetching gallery:", error);
      }
    };

    fetchData();
  }, []);

  // Editorial pattern: hero, portraits, wide shot, repeat
  const cardSizes = [
    "sm:col-span-2 sm:row-span-2", // hero
    "sm:col-span-1 sm:row-span-2", // tall portrait
    "sm:col-span-1 sm:row-span-1",
    "sm:col-span-1 sm:row-span-1",
    "sm:col-span-2 sm:row-span-1", // wide landscape
    "sm:col-span-1 sm:row-span-1",
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[260px] sm:auto-rows-[220px] gap-4">
      {gallery.map((product, index) => (
        <Fragment key={product.id}>
          {/* Text tile after the third card */}
          {index === 3 && (
            <motion.div
              key="text-tile"
              className="flex flex-col justify-center rounded-3xl bg-amber-50 p-6 sm:col-span-1 sm:row-span-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: easeInOut }}
            >
              <h3 className="font-serif text-2xl text-stone-800">
                Baked fresh to order
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                Every cake is made in small batches, just for you.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-block w-fit rounded-full bg-stone-900 px-4 py-2 text-sm text-white transition hover:bg-stone-700"
              >
                Order yours
              </a>
            </motion.div>
          )}

          <motion.div
            key={product.id}
            className={`group relative overflow-hidden rounded-3xl bg-stone-100 shadow-sm ${
              cardSizes[index % cardSizes.length]
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              ease: easeInOut,
              delay: (index % 6) * 0.08,
            }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Price / category tag */}
            {product.price && (
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-stone-800 backdrop-blur">
                From €{product.price}
              </span>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <h2 className="font-serif text-xl font-semibold text-white sm:text-2xl">
                {product.name}
              </h2>
              <p className="mt-1 max-w-md text-sm text-white/80 transition-all duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                {product.description}
              </p>
            </div>
          </motion.div>
        </Fragment>
      ))}
    </div>
  );
};

export default Gallery;
