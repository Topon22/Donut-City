"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Heart } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "Donuts", href: "/donuts" },
  { label: "Pastries", href: "/pastries" },
  { label: "Beverages", href: "/beverages" },
  { label: "Breakfast", href: "/breakfast" },
  { label: "Catering", href: "/catering" },
  { label: "Book a Table", href: "/booking" },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-chocolate-900 text-chocolate-200 wave-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <span className="text-2xl">🍩</span>
              <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white">
                Donut City
              </span>
            </Link>
            <p className="text-chocolate-400 text-sm leading-relaxed mb-6">
              Santa Ana&apos;s beloved neighborhood donut shop. Freshly made donuts, pastries,
              coffee &amp; breakfast — crafted with warmth, tradition, and freshness every single day.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Instagram", "Yelp"].map((platform) => (
                <motion.a
                  key={platform}
                  href="#"
                  className="w-10 h-10 rounded-full bg-chocolate-800 flex items-center justify-center text-chocolate-400 hover:text-golden hover:bg-chocolate-700 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={platform}
                >
                  <span className="text-xs font-bold">{platform[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-chocolate-400 hover:text-golden transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
              Visit Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-golden mt-0.5 flex-shrink-0" />
                <span className="text-chocolate-400 text-sm">
                  1234 N Tustin Ave, Santa Ana, CA 92705
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-golden flex-shrink-0" />
                <span className="text-chocolate-400 text-sm">(714) 555-1234</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-golden mt-0.5 flex-shrink-0" />
                <div className="text-chocolate-400 text-sm">
                  <p>Mon–Fri: 5:00 AM – 2:00 PM</p>
                  <p>Sat–Sun: 6:00 AM – 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-chocolate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-chocolate-500 text-xs">
            &copy; {new Date().getFullYear()} Donut City. All rights reserved.
          </p>
          <p className="text-chocolate-500 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in Santa Ana
          </p>
        </div>
      </div>
    </footer>
  );
}
