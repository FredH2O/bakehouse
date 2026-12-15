"use client";

import { motion } from "framer-motion";
import {
  Truck,
  Package,
  ShoppingBag,
  ArrowRight,
  Heart,
  Clock,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const deliveryOptions = [
  {
    icon: Truck,
    title: "Local Delivery",
    description:
      "Enjoy your favourite treats delivered straight to your doorstep. Get in touch to discuss delivery availability.",
    label: "At your doorstep",
  },
  {
    icon: Package,
    title: "Special Orders",
    description:
      "Planning something special? Let us know your occasion and we'll help arrange the perfect order.",
    label: "Made for your moments",
  },
  {
    icon: ShoppingBag,
    title: "Collection",
    description:
      "Prefer to pick up your treats? Arrange a convenient collection time when placing your order.",
    label: "Pick up with ease",
  },
];

export default function DeliveryPage() {
  return (
    <main className="bg-[#faf7f2] text-[#38312c]">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 md:px-12 md:pt-40 md:pb-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center space-y-6"
        >
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            Delivery & Collection
          </span>

          <h1 className="font-serif text-4xl md:text-6xl leading-tight">
            A Little Sweetness,
            <span className="block italic text-[#a77b54]">
              Delivered with Love.
            </span>
          </h1>

          <p className="text-[#756b63] leading-8 text-base md:text-lg max-w-2xl mx-auto">
            From everyday indulgences to unforgettable celebrations, we're here
            to make every order a little more special. Choose delivery or
            arrange a collection at your convenience.
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#eee6dc] px-5 py-3 text-sm text-[#806044]">
            <Heart size={17} />
            Freshly made, thoughtfully prepared
          </div>
        </motion.div>
      </section>

      {/* DELIVERY OPTIONS */}
      <section className="bg-white py-20 px-6 md:py-28">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
              Made Easy for You
            </span>

            <h2 className="font-serif text-3xl md:text-5xl mt-4">
              How Would You Like Your Treats?
            </h2>

            <p className="text-[#756b63] mt-4 max-w-xl mx-auto leading-7">
              However you choose to enjoy them, we'll make sure your order
              receives the care and attention it deserves.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="grid md:grid-cols-3 gap-6"
          >
            {deliveryOptions.map((option) => {
              const Icon = option.icon;

              return (
                <motion.div
                  key={option.title}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="group rounded-2xl p-8 border border-[#eee6dc] bg-[#faf7f2] hover:bg-[#eee6dc] hover:border-[#d6b99b] transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-7 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={25} className="text-[#a77b54]" />
                  </div>

                  <span className="text-xs uppercase tracking-wider text-[#a77b54]">
                    {option.label}
                  </span>

                  <h3 className="font-serif text-2xl mt-3 mb-4">
                    {option.title}
                  </h3>

                  <p className="text-[#756b63] leading-7 text-sm">
                    {option.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* DELIVERY NOTE */}
          <div className="max-w-3xl mx-auto mt-10 flex gap-4 items-start bg-[#faf7f2] rounded-xl p-6">
            <Clock size={21} className="text-[#a77b54] shrink-0 mt-1" />

            <p className="text-sm leading-7 text-[#756b63]">
              Delivery availability, collection arrangements and any associated
              charges can be discussed when placing your order. We recommend
              arranging ahead of special occasions.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
              A Personal Touch
            </span>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Pick Up Something
              <span className="block italic text-[#a77b54]">Wonderful.</span>
            </h2>

            <p className="leading-8 text-[#756b63]">
              Sometimes the sweetest part is picking up something freshly made.
              Arrange a collection time with us when placing your order and
              we'll have everything prepared with care.
            </p>

            <div className="flex gap-4 items-start">
              <ShoppingBag className="text-[#a77b54] shrink-0 mt-1" size={22} />

              <div>
                <h3 className="font-semibold">Easy Collection</h3>

                <p className="text-[#756b63] mt-1 leading-7">
                  Coordinate a convenient collection time directly when
                  ordering.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Heart className="text-[#a77b54] shrink-0 mt-1" size={22} />

              <div>
                <h3 className="font-semibold">Made with Care</h3>

                <p className="text-[#756b63] mt-1 leading-7">
                  Every order is carefully prepared and packaged ready for you
                  to enjoy.
                </p>
              </div>
            </div>

            <Link
              href="/how-to-order"
              className="inline-flex items-center gap-2 text-[#a77b54] font-medium hover:gap-4 transition-all duration-300 pt-3"
            >
              Learn How to Order
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* COLLECTION IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="/images/collection.jpg"
                alt="Beautifully packaged artisan bakery treats"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white rounded-2xl shadow-lg p-5 md:p-7 max-w-[220px]">
              <Heart size={22} className="text-[#a77b54] mb-3" />

              <p className="font-serif text-xl italic">
                A little box of happiness.
              </p>

              <p className="text-xs text-[#756b63] mt-2">
                Prepared with love, just for you.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#eee6dc] px-6 py-20 md:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            Your Sweet Moment Awaits
          </span>

          <h2 className="font-serif text-3xl md:text-5xl">
            Something Special
            <span className="block italic text-[#a77b54]">
              Is Waiting for You.
            </span>
          </h2>

          <p className="text-[#756b63] leading-8">
            From beautiful celebration cakes to little everyday indulgences,
            let's make your next occasion sweeter.
          </p>

          <Link
            href="/ordering"
            className="inline-flex items-center gap-2 bg-[#a77b54] text-white rounded-full px-8 py-4 hover:bg-[#896341] transition-colors"
          >
            How to Order
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
