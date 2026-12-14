import Gallery from "@/components/Gallery/Gallery";

const ProductsPage = () => {
  return (
    <main className="min-h-screen bg-amber-50/50 pt-20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-amber-700">
            The Collection
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
            A Little Something Sweet
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            From delicate layered cakes to beautifully crafted celebration
            pieces, explore a collection inspired by timeless flavours and
            thoughtful details.
          </p>
        </div>

        {/* Gallery */}
        <Gallery />

        {/* Bottom Note */}
        <div className="mt-16 text-center">
          <p className="text-sm tracking-wide text-stone-500">
            A celebration of flavour, creativity and craftsmanship.
          </p>
        </div>
      </div>
    </main>
  );
};

export default ProductsPage;
