"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Portfolio", link: "/portfolio" },
    { name: "Technologies", link: "/technologies" },
    { name: "ERP", link: "/erp" },
    { name: "Career", link: "/career" },
    { name: "Reviews", link: "/reviews" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <nav className="relative z-50 mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 lg:px-16">

      {/* Logo and Visitors */}
      <div className="flex items-center gap-4">
        <Link href="/" onClick={() => setMenuOpen(false)}>
          <Image
            src="/saftech-logo.png"
            alt="Saftech Logo"
            width={130}
            height={60}
            className="h-auto w-[110px] object-contain sm:w-[130px]"
            priority
          />
        </Link>

        <div className="hidden rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-2 text-xs text-white shadow-md sm:block">
          👁 4,431 Visitors
        </div>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden items-center gap-7 lg:flex">
        {navLinks.map((item) => (
          <Link
            key={item.name}
            href={item.link}
            className="relative py-3 text-[16px] text-gray-600 transition hover:text-blue-600"
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Get in Touch Button */}
      <Link
        href="/contact"
        className="hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 text-white shadow-md transition hover:-translate-y-1 lg:block"
      >
        Get in Touch
      </Link>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-blue-200 bg-white text-2xl text-blue-600 lg:hidden"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-blue-100 bg-white p-5 shadow-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="text-base text-gray-600 transition hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-3 text-center text-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}