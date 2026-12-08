import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-[#faf7f2] text-[#38312c]">
      {/* HERO / THE BAKER */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 md:px-12 py-20 md:py-44">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/about.png"
              alt="Lek, founder and baker of Leks Bakehouse"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
              The baker
            </span>

            <h1 className="text-4xl md:text-6xl font-serif leading-tight">
              The Story Behind
              <span className="block italic text-[#a77b54]">
                Leks Bakehouse
              </span>
            </h1>

            <p className="text-lg leading-relaxed text-[#756b63]">
              Welcome to Leks Bakehouse — a little bakehouse built from a
              lifelong love of food, a sweet tooth, and plenty of trial and
              error.
            </p>

            <p className="leading-8 text-[#756b63]">
              I'm Lek, the self-taught baker behind Leks Bakehouse. My love for
              food started as a child, growing up in the kitchen with my grandma
              and mom. I was always their little helper, and that's where my
              passion for cooking and baking began.
            </p>

            <p className="leading-8 text-[#756b63]">
              I still enjoy making savoury dishes, but if there's one thing I
              can never say no to, it's dessert. From meringues to chocolate
              fudge brownies, I've always had a sweet tooth. But my absolute
              favourites have always been Filipino desserts, especially Silvanas
              and Sans Rival.
            </p>
          </div>
        </div>
      </section>

      {/* WHERE IT STARTED */}
      <section className="bg-white py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            A little history
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
            Where It All Started
          </h2>

          <div className="space-y-6 leading-8 text-[#756b63]">
            <p>
              I moved to Ireland in 2015 and started working as a private carer.
              While caring for a lovely lady, I found myself enjoying baking
              even more. I would bake cakes for her birthdays and loved creating
              something homemade that she could enjoy.
            </p>

            <p>
              As she had diabetes, I was always mindful of what I was baking and
              tried to make treats with care.
            </p>

            <p>
              One day, I decided to make my favourite Filipino dessert — Sans
              Rival. My first attempts were definitely not perfect — my family
              and friends told me it was too buttery! 😂
            </p>

            <p>
              So I kept experimenting, changing recipes and techniques until I
              finally created the Sans Rival I was happy with. Their
              encouragement gave me the confidence to start sharing my desserts
              with others.
            </p>
          </div>
        </div>
      </section>

      {/* THE BUSINESS JOURNEY */}
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            The journey
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4">
            From Goodies by Beshies to Leks Bakehouse
          </h2>
        </div>

        <div className="space-y-6 leading-8 text-[#756b63] max-w-3xl mx-auto">
          <p>
            In 2019, some of my friends who also loved baking joined me, and
            together we created a little Facebook baking page called Goodies by
            Beshies. We started selling Filipino desserts and, for a few years,
            it went really well.
          </p>

          <p>
            But as life got busier with work and family, my friends eventually
            had less time for baking. Before long, I was the only one left in
            the group. 😅
          </p>

          <p>So I decided it was time to start something of my own.</p>

          <div className="border-l-4 border-[#c49a70] pl-6 py-4 my-10">
            <span className="text-sm uppercase tracking-widest text-[#a77b54]">
              2023
            </span>

            <h3 className="text-3xl font-serif mt-2 mb-3">
              Leks Bakehouse was born.
            </h3>

            <p>
              What started as a hobby and a love for making desserts for family
              and friends became a little business where I could share the
              treats I love with even more people.
            </p>
          </div>
        </div>
      </section>

      {/* FAMILY TEAM */}
      <section className="bg-[#eee6dc] py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
            Behind the scenes
          </span>

          <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
            More Than Just Me
          </h2>

          <div className="space-y-6 leading-8 text-[#756b63]">
            <p>Of course, I couldn't do it without my unofficial team! 😂</p>

            <p>
              My Mom is my right-hand helper and official dishwasher, especially
              when making Silvanas. My Dad and Brother help with orders and
              deliveries, while my Fiancé is always ready for last-minute
              errands, deliveries, washing dishes — basically whatever needs
              doing!
            </p>

            <p>I'm so lucky!</p>

            <p className="font-serif text-2xl italic text-[#a77b54]">
              Nobody submitted a CV. Nobody attended an interview. They simply
              got a job at Leks Bakehouse! 😂
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE BAKE */}
      <section className="max-w-3xl mx-auto px-6 py-20 md:py-28 text-center">
        <span className="uppercase tracking-[0.3em] text-sm text-[#a77b54]">
          Made with love
        </span>

        <h2 className="text-3xl md:text-5xl font-serif mt-4 mb-8">
          What We Bake
        </h2>

        <div className="space-y-6 leading-8 text-[#756b63]">
          <p>
            From celebration cakes to Filipino favourites, every dessert is made
            with care, from the first whisk to the final decoration.
          </p>

          <p>
            For me, baking is about more than making something beautiful. It's
            about creating something delicious, bringing people together, and
            becoming part of someone's special memories.
          </p>

          <p>
            From a little girl helping in the kitchen to building my own
            bakehouse in Ireland, this journey has been filled with passion,
            patience, plenty of butter, and lots of love.
          </p>
        </div>

        <div className="mt-12">
          <p className="font-serif text-3xl italic text-[#a77b54]">
            With love,
          </p>

          <p className="font-[family-name:var(--font-signature)] text-6xl text-[#a77b54]">
            Lek
          </p>

          <p className="text-sm uppercase tracking-widest text-[#756b63] mt-2">
            Founder & Baker, Leks Bakehouse
          </p>
        </div>
      </section>
    </main>
  );
}
