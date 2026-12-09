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

const steps = [
  {
    number: "01",
    title: "Tell Us What You'd Like",
    description:
      "Send us the details of your order, including your chosen dessert and preferred collection date.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "We'll Confirm the Details",
    description:
      "We'll check availability, go through your order and confirm the total price.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Secure Your Booking",
    description:
      "Once everything is agreed, we'll confirm your booking and arrange payment details.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Freshly Prepared for You",
    description:
      "Your desserts will be carefully prepared and ready for your agreed collection date.",
    icon: CakeSlice,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function HowToOrderPage() {
  return (
    <div className="bg-[#faf7f2] text-[#38312c]">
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
            Ordering your favourite treats is easy. Follow these four simple
            steps and we'll take care of the rest.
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
              We'll keep you updated throughout the process so you know exactly
              what to expect.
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
              Collection
            </span>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Your Treats,
              <span className="block italic text-[#a77b54]">
                Ready to Enjoy.
              </span>
            </h2>

            <p className="text-[#756b63] leading-8">
              Once your order is ready, you can collect it at the agreed
              location and time. We'll make sure everything is prepared with
              care.
            </p>

            <div className="flex gap-4 items-start">
              <MapPin size={23} className="text-[#a77b54] shrink-0 mt-1" />

              <div>
                <h3 className="font-semibold">Bakehouse Collection</h3>

                <p className="text-[#756b63] leading-7 mt-2">
                  Dublin, Ireland
                  <br />
                  Collection details provided when ordering.
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dublin%2C+Ireland"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#a77b54] font-medium hover:gap-4 transition-all"
            >
              Explore Dublin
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
              Every order is prepared for its scheduled collection. Just let us
              know when you'd like to stop by!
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
            Have something sweet in mind? Get in touch and let's make it happen.
          </p>

          {/* CONTACT DETAILS */}
          <div className="grid sm:grid-cols-2 gap-4 pt-6">
            <a
              href="mailto:hello@example.com"
              className="bg-[#faf7f2] rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <Mail size={24} className="text-[#a77b54] mx-auto mb-3" />

              <h3 className="font-semibold mb-2">Email Us</h3>

              <p className="text-sm text-[#756b63]">hello@example.com</p>
            </a>

            <a
              href="tel:+353850000000"
              className="bg-[#faf7f2] rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <Phone size={24} className="text-[#a77b54] mx-auto mb-3" />

              <h3 className="font-semibold mb-2">Call Us</h3>

              <p className="text-sm text-[#756b63]">+353 85 000 0000</p>
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="pt-8 space-y-4">
            <h3 className="font-serif text-2xl">Follow Along</h3>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded-full bg-[#a77b54] text-white px-6 py-3 hover:bg-[#896341] transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center gap-2 rounded-full bg-[#a77b54] text-white px-6 py-3 hover:bg-[#896341] transition-colors"
              >
                <Facebook size={18} />
                Facebook
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
