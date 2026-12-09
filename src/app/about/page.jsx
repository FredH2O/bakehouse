import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-[#faf7f2] text-[#38312c]">
      {/* HERO / INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 md:px-12 md:py-44">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/about.jpg"
              alt="Freshly prepared cakes and desserts"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
              Welcome to Bakehouse
            </span>

            <h1 className="text-4xl md:text-6xl font-serif leading-tight">
              A Little About
              <span className="block italic text-[#a77b54]">Our Bakehouse</span>
            </h1>

            <p className="text-lg leading-relaxed text-[#756b63]">
              Every great dessert starts with a little imagination, good
              ingredients and a genuine love for baking.
            </p>

            <p className="leading-8 text-[#756b63]">
              Bakehouse was created around a simple idea: to make delicious
              homemade treats that bring a little something special to everyday
              moments and big celebrations.
            </p>

            <p className="leading-8 text-[#756b63]">
              From classic favourites to traditional Filipino desserts, there's
              always something worth discovering. We enjoy bringing familiar
              flavours together with a fresh touch, creating desserts that look
              just as good as they taste.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-white py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            Our story
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
            A Passion for Something Sweet
          </h2>

          <div className="space-y-6 leading-8 text-[#756b63]">
            <p>
              What began as a love for experimenting with recipes gradually grew
              into something bigger. Countless batches, new flavour combinations
              and plenty of time in the kitchen helped shape what Bakehouse is
              today.
            </p>

            <p>
              We believe the best desserts are made with patience and attention
              to detail. From preparing the ingredients to adding the finishing
              touches, every part of the process matters.
            </p>

            <p>
              Along the way, we discovered just how much joy a homemade dessert
              can bring. Whether it's a birthday, a family gathering or simply a
              weekend treat, there's always a good reason to enjoy something
              sweet.
            </p>
          </div>
        </div>
      </section>

      {/* OUR JOURNEY */}
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            The journey
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4">
            From Homemade Treats to Bakehouse
          </h2>
        </div>

        <div className="space-y-6 leading-8 text-[#756b63] max-w-3xl mx-auto">
          <p>
            Like many good ideas, Bakehouse started small. It began with
            homemade desserts shared with friends and loved ones, with every new
            recipe bringing an opportunity to learn something different.
          </p>

          <p>
            As more people discovered the desserts, the little baking project
            began to grow. New flavours were introduced, recipes were refined
            and more celebrations became part of the journey.
          </p>

          <p>
            Eventually, it was time to give that passion a name and a place of
            its own.
          </p>

          <div className="border-l-4 border-[#c49a70] pl-6 py-4 my-10">
            <span className="text-sm uppercase tracking-widest text-[#a77b54]">
              A new chapter
            </span>

            <h3 className="text-3xl font-serif mt-2 mb-3">
              Welcome to Bakehouse.
            </h3>

            <p>
              Today, Bakehouse is all about sharing good food, creating
              memorable desserts and making life's special moments a little
              sweeter.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#eee6dc] py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            What matters to us
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
            Made with Care
          </h2>

          <div className="space-y-6 leading-8 text-[#756b63]">
            <p>
              Good baking is about getting the little things right. Quality
              ingredients, carefully prepared recipes and attention to every
              detail all make a difference.
            </p>

            <p>
              We enjoy creating a variety of desserts, from traditional
              favourites to something a little different. Every order gives us
              another opportunity to share what we love doing.
            </p>

            <p className="font-serif text-2xl italic text-[#a77b54]">
              Good ingredients, thoughtful baking and something sweet for every
              occasion.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE BAKE */}
      <section className="max-w-3xl mx-auto px-6 py-20 md:py-28 text-center">
        <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
          Fresh from the kitchen
        </span>

        <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
          A Little Something for Everyone
        </h2>

        <div className="space-y-6 leading-8 text-[#756b63]">
          <p>
            From celebration cakes and creamy desserts to Filipino favourites
            like Sans Rival and Silvanas, there's plenty to explore at
            Bakehouse.
          </p>

          <p>
            Whether you're planning a special occasion or treating yourself to
            something nice, we'd love to be part of it.
          </p>

          <p>Because life's little moments deserve something sweet.</p>
        </div>

        <div className="mt-12">
          <p className="font-serif text-3xl italic text-[#a77b54]">
            Made with care,
          </p>

          <p className="text-sm uppercase tracking-widest text-[#756b63] mt-4">
            The Bakehouse Team
          </p>
        </div>
      </section>
    </div>
  );
}
