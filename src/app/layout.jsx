import "./globals.css";

import Footer from "@/components/Footer/Footer";
import MainHeader from "@/components/Header/Header";
import Particles from "@/components/Particles";

import { Poppins, Pacifico, Modak, Dancing_Script } from "next/font/google";

// Fonts
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
});

const modak = Modak({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-modak",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-signature",
});

// SEO Metadata
const siteUrl = "https://bakehouse-project.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Bakehouse | Homemade Cakes & Desserts",
    template: "%s | Bakehouse",
  },

  description:
    "Discover a little sweetness in every moment with Bakehouse. Explore our collection of cakes and freshly made desserts.",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title: "Bakehouse | Homemade Cakes & Desserts",
    description:
      "Explore a collection of delicious cakes and desserts, freshly made with care.",
    url: siteUrl,
    siteName: "Bakehouse",
    locale: "en_IE",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Bakehouse | Homemade Cakes & Desserts",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IE"
      className={`${poppins.variable} ${pacifico.variable} ${modak.variable} ${dancingScript.variable}`}
    >
      <body className="relative isolate flex min-h-screen flex-col bg-gradient-to-br from-pink-100 to-rose-200 font-poppins text-zinc-600">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black/10"
        >
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={120}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={false}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>

        {/* Website content */}
        <div className="relative z-10 flex min-h-screen flex-1 flex-col">
          <MainHeader />

          <main className="flex-1">{children}</main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
