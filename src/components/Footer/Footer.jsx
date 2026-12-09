import { FaFacebook, FaInstagram, FaCheck } from "react-icons/fa";

const certifications = [
  "HACCP 1, 2 & 3",
  "ALLERGEN AWARENESS",
  "HSE REGISTERED",
];

export default function Footer() {
  return (
    <footer className="bg-zinc-100 border-t border-zinc-200 text-zinc-700 mt-10">
      <div className="container mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Brand */}
          <div className="space-y-4">
            <div className="leading-none">
              <h2 className="text-3xl font-pacifico text-zinc-900">Leks</h2>
              <p className="text-2xl font-bold tracking-wider uppercase">
                bakehouse
              </p>
              <p className="text-xs tracking-[0.4em] uppercase mt-1">Dublin</p>
            </div>

            <p className="italic text-sm text-zinc-600 leading-relaxed">
              "Sweet Creation Worth Celebrating"
            </p>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <h3 className="font-semibold text-zinc-900 uppercase tracking-wider text-sm">
              Our Standards
            </h3>

            <ul className="space-y-3">
              {certifications.map((title) => (
                <li
                  key={title}
                  className="flex items-center justify-center md:justify-start gap-2 text-sm"
                >
                  <FaCheck className="text-green-600 shrink-0" />
                  {title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-zinc-900 uppercase tracking-wider text-sm">
              Get in Touch
            </h3>

            <div className="space-y-3 text-sm text-zinc-600">
              <p>
                2 Sarsfield Terrace, Lower Main Street, Lucan, Dublin, Co.
                Dublin, K78 X721
              </p>

              <a
                href="mailto:leksbakehouse@gmail.com"
                className="block hover:text-pink-600 transition-colors"
              >
                leksbakehouse@gmail.com
              </a>

              <a
                href="tel:+353833604333"
                className="block hover:text-pink-600 transition-colors"
              >
                +353 83 360 4333
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-zinc-200 mt-10 pt-8 flex flex-col items-center gap-5">
          <h3 className="font-semibold text-zinc-900">Follow us:</h3>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <a
              href="https://www.facebook.com/profile.php?id=61556922004415"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-600 transition-colors"
            >
              <FaFacebook size={20} />
              <span className="text-sm font-medium">Leks Bakehouse</span>
            </a>

            <a
              href="https://www.instagram.com/_leksbakehouse"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-pink-600 transition-colors"
            >
              <FaInstagram size={20} />
              <span className="text-sm font-medium">@leksbakehouse</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-zinc-200 mt-8 pt-6 text-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Leks Bakehouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
