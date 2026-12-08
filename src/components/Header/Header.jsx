import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

const MainHeader = () => {
  return (
    <header
      className="
  fixed top-4 left-1/2 -translate-x-1/2
  z-50
  w-[calc(100%-2.5rem)] max-w-6xl
  flex items-center justify-between
  rounded-2xl
  border border-white/30
  bg-white/70
  backdrop-blur-md
  shadow-lg
  px-6 py-3"
    >
      <div className="flex gap-3 items-center w-full">
        <Link href="/">
          <Image
            className="rounded-full hover:bg-rose-200 duration-500"
            width={60}
            height={60}
            src="/images/leks-bakehouse-logo.png"
            alt="Logo"
          />
        </Link>
        <div className="w-full md:text-left text-center">
          <h2 className="font-pacifico text-2xl">Lek's Bakehouse</h2>
        </div>
      </div>
      <div className="">
        <Navigation />
      </div>
    </header>
  );
};

export default MainHeader;
