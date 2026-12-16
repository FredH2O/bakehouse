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
    <div className="min-h-screen bg-amber-50">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-800">
            Bakehouse Desserts
          </p>

          <h1 className="mt-3 font-serif text-4xl text-stone-900 sm:text-5xl">
            Desserts
          </h1>

          <p className="mt-4 text-stone-600">
            A selection of homemade desserts available to order from Bakehouse.
          </p>
        </div>

        {loading && (
          <p className="mt-12 text-center text-stone-600">
            Loading desserts...
          </p>
        )}

        {error && <p className="mt-12 text-center text-red-700">{error}</p>}

        {!loading && !error && (
          <>
            {desserts.map((dessert, index) => (
              <article
                key={dessert.id}
                className="grid items-center gap-8 border-t border-stone-300 py-10 last:border-b md:grid-cols-2 md:gap-14 md:py-14"
              >
                <div className={index % 2 === 1 ? "md:order-2" : "md:order-1"}>
                  <Image
                    src={dessert.image}
                    alt={dessert.name}
                    width={800}
                    height={600}
                    className="h-72 w-full object-cover sm:h-80 rounded-sm"
                  />
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : "md:order-2"}>
                  <p className="text-sm font-semibold tracking-widest text-red-800">
                    0{index + 1}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl text-stone-900 sm:text-4xl">
                    {dessert.name}
                  </h2>

                  <p className="mt-4 max-w-md leading-7 text-stone-600">
                    {dessert.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <p className="font-medium text-stone-500">
                      {dessert.serves}
                    </p>
                    <p className="font-semibold text-stone-900">
                      From €{dessert.price}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            <div className="mt-14 text-center">
              <p className="text-stone-600">
                Not sure which dessert to choose?
              </p>

              <Link
                href="/ordering"
                className="mt-4 inline-block rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
              >
                How to order
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
