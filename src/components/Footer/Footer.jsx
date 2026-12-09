import { FaFacebook, FaInstagram, FaCheck } from "react-icons/fa";

const standards = [
  "Quality Ingredients",
  "Made Fresh with Care",
  "Baked to Order",
];

export default function Footer() {
  return (
    <footer className="bg-[#faf7f2] border-t border-[#e9dfd5] text-[#38312c] mt-10">
      <div className="container mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* BRAND */}
          <div className="space-y-4">
            <div className="leading-none">
              <h2 className="text-3xl font-pacifico text-[#8f6650]">
                Bakehouse
              </h2>
              <p className="text-xs tracking-[0.4em] uppercase mt-2 text-[#a77b54]">
                Freshly Baked
              </p>
            </div>

            <p className="italic text-sm text-[#756b63] leading-relaxed">
              "A little sweetness in every moment."
            </p>
          </div>

          {/* OUR STANDARDS */}
          <div className="space-y-4">
            <h3 className="font-semibold uppercase tracking-wider text-sm">
              What We Believe
            </h3>

            <ul className="space-y-3">
              {standards.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-center md:justify-start gap-2 text-sm text-[#756b63]"
                >
                  <FaCheck className="text-[#a77b54] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="space-y-4">
            <h3 className="font-semibold uppercase tracking-wider text-sm">
              Get in Touch
            </h3>

            <div className="space-y-3 text-sm text-[#756b63]">
              <p>10 Market Street, Dublin, Ireland</p>

              <a
                href="mailto:hello@example.com"
                className="block hover:text-[#a77b54] transition-colors"
              >
                hello@example.com
              </a>

              <a
                href="tel:+353850000000"
                className="block hover:text-[#a77b54] transition-colors"
              >
                +353 85 000 0000
              </a>
            </div>
          </div>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="border-t border-[#e9dfd5] mt-12 pt-8 flex flex-col items-center gap-5">
          <h3 className="font-semibold text-sm">Follow Along</h3>

          <div className="flex items-center gap-8">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#a77b54] transition-colors"
            >
              <FaFacebook size={22} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#a77b54] transition-colors"
            >
              <FaInstagram size={22} />
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-[#e9dfd5] mt-8 pt-6 text-center">
          <p className="text-xs text-[#8b8178]">
            © {new Date().getFullYear()} Bakehouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
