const cakes = [
  { flavour: "Classic", six: "€65", eight: "€90" },
  { flavour: "Ube", six: "€65", eight: "€95" },
  { flavour: "Mango", six: "€70", eight: "€95" },
  { flavour: "Coco Pandan", six: "€65", eight: "€95" },
  { flavour: "Coffee", six: "€65", eight: "€110" },
  { flavour: "Choco", six: "€70", eight: "€95" },
  { flavour: "Hazelnut", six: "€90", eight: "—" },
  { flavour: "Pistachio", six: "€90", eight: "—" },
];

export default function CakePricesPage() {
  return (
    <div className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-3xl">
        {/* Page heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm tracking-[0.3em] text-rose-500">
            BAKEHOUSE
          </p>

          <h1 className="font-pacifico text-4xl text-zinc-800">Cake Prices</h1>

          <p className="mt-3 text-sm text-zinc-500">
            Explore our selection of homemade cakes.
          </p>
        </div>

        {/* Cake category */}
        <div className="rounded-2xl bg-white/70 p-6 shadow-sm sm:p-10">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold text-zinc-800">Sans Rival</h2>

            <p className="mt-2 text-sm text-zinc-500">Nut Meringue Cake</p>
          </div>

          {/* Price table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-rose-200 text-sm text-zinc-500">
                  <th className="py-4 font-medium">Flavour</th>
                  <th className="py-4 text-center font-medium">6”</th>
                  <th className="py-4 text-center font-medium">8”</th>
                </tr>
              </thead>

              <tbody>
                {cakes.map((cake) => (
                  <tr
                    key={cake.flavour}
                    className="border-b border-zinc-100 last:border-0"
                  >
                    <td className="py-4 font-medium text-zinc-700">
                      {cake.flavour}
                    </td>

                    <td className="py-4 text-center text-zinc-600">
                      {cake.six}
                    </td>

                    <td className="py-4 text-center text-zinc-600">
                      {cake.eight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
