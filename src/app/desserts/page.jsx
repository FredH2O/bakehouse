"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function DessertsPage() {
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDesserts = async () => {
      try {
        const res = await fetch("/data/desserts.json");

        if (!res.ok) {
          throw new Error("Could not load desserts");
        }

        const data = await res.json();
        setDesserts(data);
      } catch (err) {
        console.error(err);
        setError("Sorry, the desserts could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchDesserts();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#34231F]">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#9A625C]">
            Bakehouse Desserts
          </p>

          <h1 className="mt-3 font-serif text-4xl text-[#34231F] sm:text-5xl">
            Desserts
          </h1>

          <p className="mb-6 mt-10 text-sm font-light italic text-[#74635B]">
            A selection of homemade desserts available to order from Bakehouse.
          </p>
        </div>

        {loading && (
          <p className="mt-12 text-center font-light text-[#74635B]">
            Loading desserts...
          </p>
        )}

        {error && <p className="mt-12 text-center text-[#702D3C]">{error}</p>}

        {!loading && !error && (
          <>
            {desserts.map((dessert, index) => (
              <article
                key={dessert.id}
                className="grid items-center gap-8 border-t border-[#DCCBC0] py-10 last:border-b md:grid-cols-2 md:gap-14 md:py-14"
              >
                <div className={index % 2 === 1 ? "md:order-2" : "md:order-1"}>
                  <Image
                    src={dessert.image}
                    alt={dessert.name}
                    width={800}
                    height={600}
                    className="h-72 w-full rounded-sm object-cover sm:h-80"
                  />
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : "md:order-2"}>
                  <p className="text-sm font-medium tracking-widest text-[#9A625C]">
                    0{index + 1}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl text-[#34231F] sm:text-4xl">
                    {dessert.name}
                  </h2>

                  <p className="mt-4 max-w-md font-light leading-7 text-[#74635B]">
                    {dessert.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <p className="font-light text-[#8B756B]">
                      {dessert.serves}
                    </p>

                    <p className="font-semibold text-[#34231F]">
                      From €{dessert.price}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            <div className="mx-auto mt-20 max-w-2xl border-t border-[#DCCBC0] px-6 pt-14 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A625C]">
                Still deciding?
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#34231F] sm:text-4xl">
                Not sure which dessert to choose?
              </h2>

              <p className="mx-auto mt-4 max-w-xl font-light leading-7 text-[#74635B]">
                Tell us about your celebration and we can help you pick
                something that fits the occasion.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                <Link
                  href="/ordering"
                  className="rounded-full bg-[#702D3C] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#702D3C]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#55212E]"
                >
                  How to order
                </Link>

                <Link
                  href="/cake-prices"
                  className="border-b border-[#702D3C]/40 pb-1 text-sm font-semibold text-[#702D3C] transition hover:border-[#702D3C]"
                >
                  View cake prices
                </Link>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
