const silvanas = [
  "Classic",
  "Ube",
  "Pistachio",
  "Choco",
  "Mango",
  "Coffee",
  "Coco Pandan",
];

function SilvanasSection() {
  return (
    <section className="mx-auto mt-20 max-w-5xl">
      {/* Heading */}
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs tracking-[0.3em] text-rose-500">
          FROZEN BISCUITS
        </p>

        <h2 className="font-pacifico text-4xl text-zinc-800">Silvanas</h2>

        <p className="mt-3 text-sm text-zinc-500">
          Delicious homemade frozen biscuits.
        </p>
      </div>

      {/* Flavours and prices */}
      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
        <h3 className="mb-6 text-xl font-semibold text-zinc-800">
          Available Flavours
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {silvanas.map((flavour) => (
            <div
              key={flavour}
              className="rounded-xl bg-[#FAF6F1] px-4 py-4 text-sm font-medium text-zinc-700"
            >
              {flavour}
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-12">
          <h3 className="mb-6 text-xl font-semibold text-zinc-800">
            Box Prices
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {[
              { size: "10 Pieces", price: "€30" },
              { size: "20 Pieces", price: "€50" },
              { size: "30 Pieces", price: "€65" },
            ].map((box) => (
              <div
                key={box.size}
                className="rounded-2xl border border-rose-100 p-4 text-center"
              >
                <p className="text-xs text-zinc-500 sm:text-sm">{box.size}</p>

                <p className="mt-2 text-2xl font-semibold text-rose-500">
                  {box.price}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ordering information */}
        <div className="mt-10 border-t border-zinc-100 pt-8">
          <h3 className="text-lg font-semibold text-zinc-800">
            Choose Your Own
          </h3>

          <p className="mt-2 text-sm leading-7 text-zinc-500">
            Pick your preferred flavours and quantities. Create your own
            delicious combination!
          </p>
        </div>
      </div>
    </section>
  );
}

export default SilvanasSection;
