
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { FaXTwitter, FaThreads } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#203f9e] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1550px] grid-cols-1 gap-12 px-6 py-16 sm:px-10 lg:grid-cols-4 lg:gap-10">

        {/* Company Info */}
        <div>
          <div className="flex h-[130px] w-[130px] items-center justify-center rounded-xl bg-white p-3">
            <img
              src="/saftech-logo.png"
              alt="SAF TECH Logo"
              className="w-full object-contain"
            />
          </div>

          <p className="mt-2 max-w-[350px] text-lg leading-7 text-blue-200">
            Empowering businesses with scalable and innovative tech solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-7 text-2xl font-bold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4 text-lg text-blue-200">

            <Link href="/" className="transition hover:text-white">
              Home
            </Link>

            <Link href="/about" className="transition hover:text-white">
              About
            </Link>

            <Link href="/reviews" className="transition hover:text-white">
              Reviews
            </Link>

            <Link href="/career" className="transition hover:text-white">
              Career
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>

            <Link href="/portfolio" className="transition hover:text-white">
              Portfolio
            </Link>

            <Link href="/technologies" className="transition hover:text-white">
              Technologies
            </Link>

          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-7 text-2xl font-bold">
            Contact Us
          </h3>

          <div className="flex flex-col gap-5 text-lg text-blue-200">

            <a
              href="mailto:contact@saftech.in"
              className="transition hover:text-white"
            >
              contact@saftech.in
            </a>

            <a
              href="mailto:inquiry.saftech@gmail.com"
              className="transition hover:text-white"
            >
              inquiry.saftech@gmail.com
            </a>

            <a
              href="tel:8758700490"
              className="transition hover:text-white"
            >
              8758700490
            </a>

            <a
              href="tel:8347868659"
              className="transition hover:text-white"
            >
              8347868659
            </a>

            <p className="pt-3 leading-8">
              1st Floor, Bhavani Plaza, Bhavnagar Highway Road,
              DHANDHUKA, Ahmedabad
            </p>

          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="mb-7 text-2xl font-bold">
            Follow Us
          </h3>

          <div className="flex flex-wrap items-center gap-5">

            {/* WhatsApp */}
            <a
              href="https://wa.me/918758700490"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-[#00c853] text-2xl transition hover:scale-105"
            >
              <FaWhatsapp />
            </a>

            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-[#1877f2] text-2xl transition hover:scale-105"
            >
              <FaFacebookF />
            </a>

            {/* X */}
            <a
              href="#"
              aria-label="X"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-black text-2xl transition hover:scale-105"
            >
              <FaXTwitter />
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-[#0a43d9] text-2xl transition hover:scale-105"
            >
              <FaLinkedinIn />
            </a>

            {/* Threads */}
            <a
              href="#"
              aria-label="Threads"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-black text-2xl transition hover:scale-105"
            >
              <FaThreads />
            </a>

            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-[65px] w-[48px] items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-2xl transition hover:scale-105"
            >
              <FaInstagram />
            </a>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-[1550px] flex-col gap-5 px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">

          {/* Copyright */}
          <p className="text-base text-blue-200">
            © 2026 SAF TECH – All rights reserved.
          </p>

          {/* Policies */}
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-base text-blue-200">

            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms-of-service" className="transition hover:text-white">
              Terms of Service
            </Link>

            <Link href="/payment-policy" className="transition hover:text-white">
              Payment Policy
            </Link>

            <Link href="/refund-policy" className="transition hover:text-white">
              Refund Policy
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
