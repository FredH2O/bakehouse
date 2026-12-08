"use client";

import { motion } from "framer-motion";
import { Truck, MapPin, Clock, House, ArrowRight, Info } from "lucide-react";
import Link from "next/link";

const deliveryRates = [
  { distance: "Lucan area", price: 15, local: true },
  { distance: "6–10 km", price: 20 },
  { distance: "11–15 km", price: 25 },
  { distance: "16–20 km", price: 30 },
  { distance: "21–25 km", price: 35 },
  { distance: "26–30 km", price: 40 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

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
            Freshly Baked,
            <span className="block italic text-[#a77b54]">
              Delivered with Love.
            </span>
          </h1>

          <p className="text-[#756b63] leading-8 text-base md:text-lg max-w-2xl mx-auto">
            Enjoy your LEKSBAKEHOUSE treats from the comfort of your home.
            Whether you choose delivery or collection, we're looking forward to
            making something special for you.
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#eee6dc] px-5 py-3 text-sm text-[#806044]">
            <Truck size={18} />
            Weekend delivery available
          </div>
        </motion.div>
      </section>

      {/* DELIVERY RATES */}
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
              Delivered to your door
            </span>

            <h2 className="font-serif text-3xl md:text-5xl mt-4">
              Our Delivery Rates
            </h2>

            <p className="text-[#756b63] mt-4">
              Delivery charges are based on your distance from Lucan Village.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {deliveryRates.map((rate) => (
              <motion.div
                key={rate.distance}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className={`rounded-2xl p-7 border ${
                  rate.local
                    ? "bg-[#eee6dc] border-[#d6b99b]"
                    : "bg-[#faf7f2] border-[#eee6dc]"
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <MapPin size={21} className="text-[#a77b54]" />

                  {rate.local && (
                    <span className="text-xs uppercase tracking-wider text-[#a77b54] font-semibold">
                      Local area
                    </span>
                  )}
                </div>

                <p className="text-[#756b63] text-sm">{rate.distance}</p>

                <h3 className="font-serif text-4xl mt-2">€{rate.price}</h3>
              </motion.div>
            ))}
          </motion.div>

          {/* DELIVERY NOTE */}
          <div className="max-w-3xl mx-auto mt-10 flex gap-4 items-start bg-[#faf7f2] rounded-xl p-5">
            <Info size={21} className="text-[#a77b54] shrink-0 mt-1" />

            <p className="text-sm leading-7 text-[#756b63]">
              Delivery fees exclude toll charges. Additional charges may apply
              depending on your exact location and route.
            </p>
          </div>

          <p className="text-center text-sm text-[#a77b54] mt-8">
            Saturday & Sunday delivery
          </p>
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
              Prefer to collect?
            </span>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              A Little Pick-Up,
              <span className="block italic text-[#a77b54]">
                A Lot of Love.
              </span>
            </h2>

            <p className="leading-8 text-[#756b63]">
              You're welcome to collect your order directly from our home-based
              kitchen in Lucan.
            </p>

            <div className="flex gap-4 items-start">
              <Clock className="text-[#a77b54] shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-semibold">Collection Days</h3>
                <p className="text-[#756b63] mt-1">Monday – Sunday</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <House className="text-[#a77b54] shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-semibold">Weekend Collection</h3>
                <p className="text-[#756b63] mt-1">
                  Saturdays & Sundays: 8:00 AM – 12:00 PM only.
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-[#756b63]">
              For weekday collections, please contact us in advance to arrange a
              suitable time.
            </p>
          </motion.div>

          {/* COLLECTION LOCATION CARD */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#eee6dc] rounded-3xl p-8 md:p-12 text-center space-y-6"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-white flex items-center justify-center">
              <MapPin size={28} className="text-[#a77b54]" />
            </div>

            <h3 className="font-serif text-3xl">Find Us in Lucan</h3>

            <p className="text-[#756b63] leading-7">
              Simply search LEKSBAKEHOUSE on Google Maps for easy directions.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=LEKSBAKEHOUSE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#a77b54] text-white rounded-full px-7 py-3 hover:bg-[#896341] transition-colors"
            >
              Get Directions
              <ArrowRight size={17} />
            </a>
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
          <h2 className="font-serif text-3xl md:text-5xl">
            Something Special
            <span className="block italic text-[#a77b54]">
              Is Waiting for You.
            </span>
          </h2>

          <p className="text-[#756b63] leading-8">
            We look forward to baking something special for you!
          </p>

          <Link
            href="/how-to-order"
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
