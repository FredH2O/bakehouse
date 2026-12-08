"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  CreditCard,
  CakeSlice,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  Instagram,
  Facebook,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Tell Us What You'd Like",
    description:
      "Send us your order details, including what you'd like to order and your preferred collection or delivery date.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "We'll Confirm Your Order",
    description:
      "We'll check availability and confirm your order details and total cost.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Pay Your 50% Deposit",
    description:
      "A 50% deposit is required to secure and confirm your booking. Your order is only secured once the deposit has been received.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Your Order Is Prepared",
    description:
      "Once your order is confirmed, we'll prepare it for your scheduled pickup or delivery.",
    icon: CakeSlice,
  },
];

const orderChannels = ["Facebook Messenger", "Instagram DM", "WhatsApp"];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function HowToOrderPage() {
  return (
    <main className="bg-[#faf7f2] text-[#38312c]">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 md:px-12 md:pt-40">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center space-y-6"
        >
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            A little guide
          </span>

          <h1 className="font-serif text-4xl md:text-6xl leading-tight">
            How to
            <span className="block italic text-[#a77b54]">Order With Us.</span>
          </h1>

          <p className="text-[#756b63] leading-8 text-base md:text-lg">
            Ordering from us is simple! Follow these four easy steps and we'll
            take care of the rest.
          </p>
        </motion.div>
      </section>

      {/* ORDERING STEPS */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
              The process
            </span>

            <h2 className="font-serif text-3xl md:text-5xl mt-4">
              Four Simple Steps
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="bg-[#faf7f2] rounded-2xl p-7"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-serif text-3xl text-[#d6b99b]">
                      {step.number}
                    </span>

                    <Icon size={25} className="text-[#a77b54]" />
                  </div>

                  <h3 className="font-serif text-xl mb-3">{step.title}</h3>

                  <p className="text-sm leading-7 text-[#756b63]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-10 flex gap-3 items-start bg-[#eee6dc] rounded-xl p-5">
            <CheckCircle2 size={21} className="text-[#a77b54] shrink-0 mt-1" />
            <p className="text-sm leading-7 text-[#756b63]">
              Please remember that your order is only secured once your 50%
              deposit has been received.
            </p>
          </div>
        </div>
      </section>

      {/* PICKUP LOCATION */}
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
              Collection
            </span>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Find Us in
              <span className="block italic text-[#a77b54]">Lucan.</span>
            </h2>

            <p className="text-[#756b63] leading-8">
              Your order will be ready for collection on your scheduled
              collection date.
            </p>

            <div className="flex gap-4 items-start">
              <MapPin size={23} className="text-[#a77b54] shrink-0 mt-1" />

              <div>
                <h3 className="font-semibold">LEKSBAKEHOUSE</h3>
                <p className="text-[#756b63] leading-7 mt-2">
                  2 Sarsfield Terrace,
                  <br />
                  Lower Main Street,
                  <br />
                  Lucan, K78 X721
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=LEKSBAKEHOUSE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#a77b54] font-medium hover:gap-4 transition-all"
            >
              Find us on Google Maps
              <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#eee6dc] rounded-3xl p-10 md:p-14 text-center"
          >
            <MapPin size={42} className="text-[#a77b54] mx-auto mb-6" />

            <h3 className="font-serif text-3xl mb-4">Ready for Collection</h3>

            <p className="text-[#756b63] leading-8">
              Pickup will be available on your scheduled collection date. We
              look forward to seeing you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#eee6dc] px-6 py-20 md:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-6"
        >
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            Let's make something special
          </span>

          <h2 className="font-serif text-3xl md:text-5xl">
            Ready to
            <span className="block italic text-[#a77b54]">
              Place Your Order?
            </span>
          </h2>

          <p className="text-[#756b63] leading-8">
            Get in touch with us today. We'd love to hear from you!
          </p>

          {/* CONTACT DETAILS */}
          <div className="grid sm:grid-cols-2 gap-4 pt-6">
            <a
              href="mailto:leksbakehouse@gmail.com"
              className="bg-[#faf7f2] rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <Mail size={24} className="text-[#a77b54] mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-sm text-[#756b63]">leksbakehouse@gmail.com</p>
            </a>

            <a
              href="tel:+353833604333"
              className="bg-[#faf7f2] rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <Phone size={24} className="text-[#a77b54] mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-sm text-[#756b63]">+353 83 360 4333</p>
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="pt-8 space-y-4">
            <h3 className="font-serif text-2xl">Follow Us</h3>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.instagram.com/_leksbakehouse"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#a77b54] text-white px-6 py-3 hover:bg-[#896341] transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>

              <a
                href="https://www.facebook.com/p/Leks-Bakehouse-61556922004415/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#a77b54] text-white px-6 py-3 hover:bg-[#896341] transition-colors"
              >
                <Facebook size={18} />
                Facebook
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
