import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Birthdays",
    description: "Make their special day even sweeter with a beautiful cake.",
    image: "/images/birthday.jpg",
    href: "/cake-prices",
  },
  {
    title: "Celebrations",
    description: "Something special for life's most memorable moments.",
    image: "/images/celebration.jpg",
    href: "/cake-prices",
  },
  {
    title: "Gifting",
    description: "Share a little sweetness with someone you love.",
    image: "/images/gifting.jpg",
    href: "/desserts",
  },
];

export default function OccasionsSection() {
  return (
    <section className="bg-[#FAF6F1] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.3em] text-rose-500">
            CELEBRATE SOMETHING SWEET
          </p>

          <h2 className="font-pacifico text-3xl text-zinc-800 md:text-5xl">
            Made for Every Occasion
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-zinc-500 md:text-base">
            A little sweetness makes every moment special. From birthdays to
            celebrations, we've got something for every occasion.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-zinc-800">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/ordering"
            className="group rounded-full bg-rose-500 px-8 py-3 text-sm font-medium text-white transition hover:bg-rose-600 inline-flex justify-center items-center"
          >
            Explore Our Collection
            <ArrowRight
              size={18}
              color="white"
              className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>{" "}
        </div>
      </div>
    </section>
  );
}
