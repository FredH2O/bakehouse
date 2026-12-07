"use client";

import { useState } from "react";
import BurgerMenu from "./BurgerMenu";
import { X } from "lucide-react";
import Link from "next/link";
import { navLinks } from "./navData";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="mr-5">
      <BurgerMenu handleClick={toggleMenu} />

      {isMenuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 z-20 bg-black/50 transition-opacity duration-300 lg:hidden"
        ></div>
      )}
      {/* mobile nav here */}
      <div
        className={`fixed lg:hidden h-full top-0 left-0 px-20 py-10 bg-slate-800 border-r z-30 border-sky-200 transition-transform duration-150 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-5 right-5 text-white"
          onClick={closeMenu}
        >
          <X />
        </button>

        <ul className="flex flex-col gap-3">
          {navLinks.map((navigation) => (
            <li key={navigation.title}>
              {navigation.children ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((current) =>
                        current === navigation.title ? null : navigation.title,
                      )
                    }
                    aria-expanded={openDropdown === navigation.title}
                    className="w-full text-center py-2 px-3 text-white"
                  >
                    {navigation.title} ↓
                  </button>

                  {openDropdown === navigation.title && (
                    <ul className="flex flex-col gap-2 mt-2">
                      {navigation.children.map((child) => (
                        <li key={child.title}>
                          <Link
                            href={child.link}
                            onClick={closeMenu}
                            className="block text-center py-2 text-slate-300 hover:text-white"
                          >
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link
                  href={navigation.link}
                  onClick={closeMenu}
                  className="block text-center py-2 px-3 text-white"
                >
                  {navigation.title}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* desktop navigation */}
      <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
        {navLinks.map((navigation) => (
          <li key={navigation.title} className="relative">
            {navigation.children ? (
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((current) =>
                    current === navigation.title ? null : navigation.title,
                  )
                }
                className="inline-flex whitespace-nowrap items-center gap-2 py-3 text-sm font-medium tracking-wider text-slate-800 hover:text-rose-700 transition-colors duration-200"
              >
                {navigation.title}
                <span>↓</span>
              </button>
            ) : (
              <Link
                href={navigation.link}
                className="inline-block whitespace-nowrap py-3 text-sm font-medium tracking-wider text-slate-800 hover:text-rose-700 transition-colors duration-200"
              >
                {navigation.title}
              </Link>
            )}

            {navigation.children && openDropdown === navigation.title && (
              <ul className="absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-md border border-rose-100 bg-white py-2 shadow-xl">
                {navigation.children.map((child) => (
                  <li key={child.title}>
                    <Link
                      href={child.link}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-5 py-3 text-sm tracking-wide text-slate-700 hover:bg-rose-50 hover:text-rose-700 transition-colors duration-200"
                    >
                      {child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
