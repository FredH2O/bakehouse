"use client";

import { useEffect, useState } from "react";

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
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-serif text-4xl text-stone-900">Desserts</h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        A selection of cakes and desserts available to order from Bakehouse.
      </p>

      {loading && <p className="mt-10 text-stone-600">Loading desserts...</p>}

      {error && <p className="mt-10 text-red-700">{error}</p>}

      {!loading && !error && (
        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {desserts.map((dessert) => (
            <article
              key={dessert.id}
              className="rounded-3xl bg-amber-50 p-6 shadow-sm"
            >
              <h2 className="font-serif text-2xl text-stone-900">
                {dessert.name}
              </h2>

              <p className="mt-2 text-sm text-stone-600">
                {dessert.description}
              </p>

              <p className="mt-5 font-semibold text-stone-900">
                From €{dessert.price}
              </p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
