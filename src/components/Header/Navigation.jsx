"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import BurgerMenu from "./BurgerMenu";
import { X } from "lucide-react";
import Link from "next/link";
import { navLinks } from "./navData";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <BurgerMenu handleClick={toggleMenu} />

      {/* Mobile Navigation - Portal */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] w-screen h-dvh overflow-y-auto bg-slate-800/95 backdrop-blur-lg lg:hidden
              transition-transform duration-300 ease-in-out
              ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Close Button */}
            <button
              type="button"
              className="absolute top-6 right-6 z-10 text-white"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>

            {/* Mobile Links */}
            <ul className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-20">
              {navLinks.map((navigation) => (
                <li key={navigation.title}>
                  {navigation.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((current) =>
                            current === navigation.title
                              ? null
                              : navigation.title,
                          )
                        }
                        aria-expanded={openDropdown === navigation.title}
                        className="py-2 text-xl text-white"
                      >
                        {navigation.title} ↓
                      </button>

                      {openDropdown === navigation.title && (
                        <ul className="mt-3 flex flex-col items-center gap-3">
                          {navigation.children.map((child) => (
                            <li key={child.title}>
                              <Link
                                href={child.link}
                                onClick={closeMenu}
                                className="text-base text-slate-300 hover:text-white"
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
                      className="block py-2 text-xl text-white hover:text-rose-300"
                    >
                      {navigation.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}

      {/* Desktop Navigation */}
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
    </>
  );
};

export default Navigation;
