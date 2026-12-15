"use client";

import { useState } from "react";
import Image from "next/image";
import SilvanasSection from "@/components/SilvanasSection/SilvanasSection";

const cakes = [
  { flavour: "Classic", six: "€65", eight: "€90" },
  { flavour: "Ube", six: "€65", eight: "€95" },
  { flavour: "Mango", six: "€70", eight: "€95" },
  { flavour: "Coco Pandan", six: "€65", eight: null },
  { flavour: "Coffee", six: "€65", eight: "€110" },
  { flavour: "Choco", six: "€70", eight: "€95" },
  { flavour: "Hazelnut", six: "€90", eight: null },
  { flavour: "Pistachio", six: "€90", eight: null },
];

export default function CakePricesPage() {
  const [selectedFlavour, setSelectedFlavour] = useState("Ube");
  const [selectedSize, setSelectedSize] = useState("eight");

  const selectedCake = cakes.find((cake) => cake.flavour === selectedFlavour);

  const selectedPrice = selectedCake[selectedSize];

  return (
    <main className="min-h-screen bg-[#FAF6F1] px-5 py-40 sm:px-8">
      {/* Page heading */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <p className="mb-4 text-xs tracking-[0.35em] text-rose-500">
          FRESHLY BAKED WITH LOVE
        </p>

        <h1 className="font-pacifico text-4xl text-zinc-800 sm:text-5xl">
          Our Cake Collection
        </h1>

        <p className="mt-4 text-sm text-zinc-500 sm:text-base">
          A little sweetness for every celebration.
        </p>
      </div>

      {/* Sans Rival */}
      <section className="mx-auto max-w-5xl">
        {/* Cake introduction */}
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-[280px] md:min-h-[420px]">
            <Image
              src="/images/sans-rival.jpg"
              alt="Homemade Sans Rival cake"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="mb-3 text-xs tracking-[0.25em] text-rose-500">
              OUR SIGNATURE CAKE
            </p>

            <h2 className="font-pacifico text-3xl text-zinc-800">Sans Rival</h2>

            <p className="mt-4 text-sm leading-7 text-zinc-500">
              A delicious Filipino classic made with layers of nut meringue and
              creamy filling. Perfect for sharing and celebrating special
              moments.
            </p>

            <div className="mt-8 border-t border-rose-100 pt-5">
              <p className="text-xs tracking-widest text-zinc-400">
                AVAILABLE IN
              </p>

              <p className="mt-2 font-medium text-zinc-700">6 inch & 8 inch</p>
            </div>
          </div>
        </div>

        {/* Interactive selection */}
        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-semibold text-zinc-800">
              Make it yours
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Choose your favourite flavour and cake size.
            </p>
          </div>

          {/* Flavour selection */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-zinc-700">
              01. Choose your flavour
            </h4>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {cakes.map((cake) => (
                <button
                  key={cake.flavour}
                  onClick={() => {
                    setSelectedFlavour(cake.flavour);
                    // checks if cake is null/falsy value then return six
                    if (!cake.eight) {
                      setSelectedSize("six");
                    }
                  }}
                  className={`rounded-xl border px-3 py-4 text-sm font-medium transition ${
                    selectedFlavour === cake.flavour
                      ? "border-rose-400 bg-rose-50 text-rose-600"
                      : "border-zinc-200 text-zinc-600 hover:border-rose-300"
                  }`}
                >
                  {cake.flavour}
                </button>
              ))}
            </div>
          </div>

          {/* Size selection */}
          <div className="mt-10">
            <h4 className="mb-4 text-sm font-semibold text-zinc-700">
              02. What size would you like?
            </h4>

            <div className="grid grid-cols-2 gap-4">
              {["six", "eight"].map((size) => {
                const price = selectedCake[size];
                const isSelected = selectedSize === size;

                return (
                  <button
                    key={size}
                    disabled={!price}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? "border-rose-400 bg-rose-50"
                        : "border-zinc-200 hover:border-rose-300"
                    } disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    <p className="text-sm text-zinc-500">
                      {size === "six" ? "6 inch" : "8 inch"}
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-zinc-800">
                      {price || "Unavailable"}
                    </p>

                    {isSelected && (
                      <span className="mt-2 block text-xs text-rose-500">
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selection summary */}
          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-[#FAF6F1] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs tracking-widest text-zinc-400">
                YOUR SELECTION
              </p>

              <p className="mt-2 font-semibold text-zinc-800">
                {selectedFlavour} Sans Rival ·{" "}
                {selectedSize === "six" ? '6"' : '8"'}
              </p>
            </div>

            <p className="text-3xl font-semibold text-rose-500">
              {selectedPrice}
            </p>
          </div>
          <p className="mt-6 text-center text-xs leading-6 text-zinc-500">
            Please note that prices may occasionally change due to fluctuations
            in ingredient and material costs. Should any price adjustments
            affect your order, we'll always contact you beforehand for your
            approval. You'll have the option to proceed with the updated price
            or cancel your order.
          </p>
        </div>
      </section>
      <SilvanasSection />
    </main>
  );
}
