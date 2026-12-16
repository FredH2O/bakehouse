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
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {desserts.map((dessert) => (
                <article
                  key={dessert.id}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm"
                >
                  <Image
                    src={dessert.image}
                    alt={dessert.name}
                    width={600}
                    height={400}
                    className="h-56 w-full object-cover"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-serif text-2xl text-stone-900">
                      {dessert.name}
                    </h2>

                    <p className="mt-2 text-sm text-stone-600">
                      {dessert.description}
                    </p>

                    <p className="mt-3 text-sm font-medium text-stone-500">
                      {dessert.serves}
                    </p>

                    <p className="mt-auto pt-5 font-semibold text-stone-900">
                      From €{dessert.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>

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
