"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUp } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Donuts", href: "/donuts" },
  { label: "Pastries", href: "/pastries" },
  { label: "Beverages", href: "/beverages" },
  { label: "Breakfast", href: "/breakfast" },
  { label: "Catering", href: "/catering" },
  { label: "Book", href: "/booking" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handler = () => {
      setNavScrolled(window.scrollY > 60);
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          navScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-chocolate-900/5"
            : "bg-white/60 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-2.5">
              <motion.span
                className="text-2xl sm:text-3xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                🍩
              </motion.span>
              <span className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-chocolate-800">
                Donut City
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-chocolate-600 hover:text-caramel transition-colors duration-300 relative group"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-0.5 bg-golden rounded-full w-0 group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link href="/booking" className="hidden sm:inline-flex">
                <Button className="bg-caramel hover:bg-chocolate-700 text-white rounded-full px-5 sm:px-6 shadow-lg shadow-caramel/20">
                  Book Now
                </Button>
              </Link>
              <button
                className="lg:hidden p-2 text-chocolate-800"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white/90 backdrop-blur-xl border-t border-chocolate-100"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block text-chocolate-700 font-medium py-2.5 hover:text-caramel transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/booking" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-caramel hover:bg-chocolate-700 text-white rounded-full mt-2">
                    Book Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-chocolate-900 text-white shadow-2xl flex items-center justify-center hover:bg-caramel transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
