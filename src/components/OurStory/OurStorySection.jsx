"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Wheat } from "lucide-react";

const OurStorySection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F1E5DF] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-12 lg:grid-cols-2">
        {/* Layered Photography */}
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-[540px] py-10"
        >
          {/* Decorative background */}
          <div className="absolute left-8 top-8 h-[85%] w-[85%] rounded-full bg-[#E8D4CA]/60 blur-3xl" />

          {/* Rear image */}
          <div className="absolute left-0 top-16 h-[380px] w-[65%] -rotate-6 overflow-hidden rounded-xl border-[8px] border-white shadow-xl sm:h-[440px]">
            <Image
              src="/images/our-story-section-image.jpg"
              alt="Eggs and flour being mixed to prepare fresh cake batter"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Front image */}
          <div className="relative z-10 ml-auto h-[430px] w-[70%] rotate-2 overflow-hidden rounded-xl border-[8px] border-white shadow-2xl sm:h-[510px]">
            <Image
              src="/images/our-story-background.jpg"
              alt="Fresh baking ingredients"
              fill
              sizes="(max-width: 768px) 65vw, 35vw"
              className="object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-4 left-0 z-20 flex h-28 w-28 rotate-[-10deg] flex-col items-center justify-center rounded-full border border-[#B78C7E] bg-[#F7F1E9] shadow-lg sm:h-32 sm:w-32">
            <Wheat className="mb-1 h-7 w-7 text-[#702D3C]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#702D3C]">
              ARTISAN
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-[#702D3C]">
              BAKING
            </span>
          </div>
        </motion.div>

        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative z-10"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#9A625C]">
            Our Story
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[#34231F] md:text-6xl xl:text-7xl">
            A Passion for
            <span className="mt-2 block font-pacifico text-[#974F5B]">
              Something Sweet.
            </span>
          </h2>

          <div className="my-8 h-px w-20 bg-[#B78C7E]" />

          <p className="max-w-lg text-base leading-8 text-[#74635B] md:text-lg">
            Every great cake begins with a little inspiration and a lot of love.
            From beautiful celebration cakes to delightful everyday treats, we
            believe the sweetest moments are the ones shared with others.
          </p>

          <p className="mt-5 max-w-lg text-base leading-8 text-[#74635B] md:text-lg">
            Thoughtfully created, beautifully presented and made to bring a
            little extra sweetness to life's special moments.
          </p>

          <p className="mt-9 font-pacifico text-2xl text-[#702D3C]">
            Sweet moments, beautifully made.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStorySection;
