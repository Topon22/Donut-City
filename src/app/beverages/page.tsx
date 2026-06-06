"use client";

import React, { useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { BookingForm } from "@/components/shared/booking-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Coffee, Snowflake, CupSoda } from "lucide-react";
import Link from "next/link";

/* ── FadeInWhenVisible ── */
function FadeInWhenVisible({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Parallax Hero ── */
function ParallaxHero({ src, alt }: { src: string; alt: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={src} alt={alt} className="w-full h-full object-cover scale-110" />
      </motion.div>
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-chocolate-900/60 via-chocolate-900/40 to-chocolate-900/80"
      />
    </div>
  );
}

/* ── Data ── */
const beverages = [
  {
    name: "Classic Drip Coffee",
    description: "Bold, smooth, and always fresh-brewed. Available in regular or decaf.",
    icon: Coffee,
    temperature: "hot",
    popular: true,
  },
  {
    name: "Café Latte",
    description: "Espresso meets steamed milk for a velvety, satisfying sip.",
    icon: Coffee,
    temperature: "hot",
    popular: true,
  },
  {
    name: "Iced Coffee",
    description: "Cool, refreshing, and perfectly caffeinated for warm California mornings.",
    icon: Snowflake,
    temperature: "cold",
    popular: false,
  },
  {
    name: "Hot Chocolate",
    description: "Rich and creamy — a favorite for the little ones and the young at heart!",
    icon: Coffee,
    temperature: "hot",
    popular: false,
  },
  {
    name: "Juices & Cold Drinks",
    description: "Orange juice, apple juice, and assorted beverages to round out your order.",
    icon: CupSoda,
    temperature: "cold",
    popular: false,
  },
];

export default function BeveragesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* ── Hero ── */}
        <ParallaxHero src="/images/coffee-pastry.png" alt="Fresh coffee and pastries at Donut City" />
        <div className="relative -mt-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Freshly Brewed</Badge>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate-900 mb-4">
                Coffee & Beverages
              </h1>
              <p className="text-chocolate-600 text-lg sm:text-xl max-w-2xl mx-auto">
                The perfect companion to your morning donut. Freshly brewed, always satisfying.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>

        {/* ── Beverage Cards ── */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {beverages.map((bev, i) => {
                const Icon = bev.icon;
                return (
                  <FadeInWhenVisible key={bev.name} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ scale: 1.01, y: -2 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="flex-shrink-0 w-full sm:w-48 h-32 sm:h-auto relative overflow-hidden">
                          <img
                            src="/images/coffee-pastry.png"
                            alt={bev.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 sm:bg-gradient-to-r sm:from-transparent sm:to-white/40" />
                        </div>
                        <div className="flex-1 p-5 sm:p-6 flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              bev.temperature === "hot"
                                ? "bg-warm-100 text-warm-600"
                                : "bg-blue-50 text-blue-500"
                            }`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-900">
                                {bev.name}
                              </h3>
                              {bev.popular && (
                                <Badge className="bg-golden text-white text-[10px] font-bold px-2 py-0.5">
                                  Popular
                                </Badge>
                              )}
                              <Badge
                                variant="outline"
                                className={`text-[10px] px-2 py-0.5 ${
                                  bev.temperature === "hot"
                                    ? "border-warm-300 text-warm-600"
                                    : "border-blue-300 text-blue-500"
                                }`}
                              >
                                {bev.temperature === "hot" ? "☕ Hot" : "❄️ Cold"}
                              </Badge>
                            </div>
                            <p className="text-chocolate-600 text-sm leading-relaxed">{bev.description}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </FadeInWhenVisible>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Booking Section ── */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-warm-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInWhenVisible className="text-center mb-10">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Reserve</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900 mb-3">
                Coffee & Conversation
              </h2>
              <p className="text-chocolate-600 text-lg">
                Reserve a cozy spot and enjoy the best coffee in Santa Ana.
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.15}>
              <BookingForm service="Beverages" />
            </FadeInWhenVisible>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-chocolate-900 via-chocolate-800 to-chocolate-900" />
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(at 30% 30%, rgba(245,166,35,0.3) 0%, transparent 50%), radial-gradient(at 70% 70%, rgba(212,134,11,0.2) 0%, transparent 50%)",
            }}
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeInWhenVisible>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Life Begins After Coffee
              </h2>
              <p className="text-chocolate-300 text-lg mb-8 max-w-2xl mx-auto">
                Pair your favorite brew with a fresh donut for the ultimate morning experience.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/booking">
                  <Button className="bg-golden hover:bg-caramel text-chocolate-900 font-semibold rounded-full px-8 py-3 text-base shadow-lg animate-pulse-glow">
                    Book a Table <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/donuts">
                  <Button
                    variant="outline"
                    className="border-chocolate-400 text-chocolate-200 hover:bg-chocolate-800 rounded-full px-8 py-3 text-base"
                  >
                    See Our Donuts
                  </Button>
                </Link>
              </div>
            </FadeInWhenVisible>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
