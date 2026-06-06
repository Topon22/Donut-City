"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { BookingForm } from "@/components/shared/booking-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles } from "lucide-react";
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
const breakfastItems = [
  {
    name: "Breakfast Sandwiches",
    description: "Egg, cheese, and your choice of filling on a freshly toasted roll. Hearty and satisfying.",
    emoji: "🥪",
    popular: true,
  },
  {
    name: "Bagels with Cream Cheese",
    description: "Toasted to perfection and generously spread. Choose from plain, everything, or sesame.",
    emoji: "🥯",
    popular: false,
  },
  {
    name: "Hash Browns",
    description: "Crispy golden edges, soft inside — the perfect morning side to any breakfast.",
    emoji: "🥞",
    popular: true,
  },
  {
    name: "Breakfast Combos",
    description: "Pick your donut + coffee + breakfast item for an unbeatable morning deal. Best value!",
    emoji: "🎉",
    popular: true,
  },
];

export default function BreakfastPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* ── Hero ── */}
        <ParallaxHero src="/images/bakery-interior.png" alt="Breakfast at Donut City" />
        <div className="relative -mt-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Morning Fuel</Badge>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate-900 mb-4">
                Breakfast Menu
              </h1>
              <p className="text-chocolate-600 text-lg sm:text-xl max-w-2xl mx-auto">
                Start your morning right with hearty breakfast options — from sandwiches to combo
                deals that pair perfectly with your favorite donut.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>

        {/* ── Breakfast Grid ── */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {breakfastItems.map((item, i) => (
                <FadeInWhenVisible key={item.name} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <Card className="bg-white border-chocolate-100 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl overflow-hidden h-full">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-warm-100 to-golden/20 flex items-center justify-center text-2xl flex-shrink-0">
                            {item.emoji}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-900">
                                {item.name}
                              </h3>
                              {item.popular && (
                                <Badge className="bg-golden text-white text-[10px] font-bold px-2 py-0.5">
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <p className="text-chocolate-600 text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </div>

            {/* Combo Highlight */}
            <FadeInWhenVisible delay={0.3} className="mt-8">
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="relative bg-gradient-to-r from-caramel to-chocolate-700 rounded-2xl p-6 sm:p-8 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 grid-pattern" />
                </div>
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl flex-shrink-0">
                    <Sparkles className="w-8 h-8 text-golden" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white mb-1">
                      Best Value: Breakfast Combo
                    </h3>
                    <p className="text-chocolate-200 text-sm">
                      1 Donut + 1 Coffee + 1 Breakfast Item — the perfect morning trio at an unbeatable price.
                    </p>
                  </div>
                  <Link href="/booking">
                    <Button className="bg-golden hover:bg-warm-400 text-chocolate-900 font-semibold rounded-full px-6 shadow-lg">
                      Order Now
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* ── Booking Section ── */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-warm-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInWhenVisible className="text-center mb-10">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Reserve</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900 mb-3">
                Grab Your Morning Spot
              </h2>
              <p className="text-chocolate-600 text-lg">
                Reserve a table for your morning breakfast routine.
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.15}>
              <BookingForm service="Breakfast" />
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
                Rise, Shine & Dine
              </h2>
              <p className="text-chocolate-300 text-lg mb-8 max-w-2xl mx-auto">
                The most important meal of the day deserves the best start. Join us for breakfast!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/booking">
                  <Button className="bg-golden hover:bg-caramel text-chocolate-900 font-semibold rounded-full px-8 py-3 text-base shadow-lg animate-pulse-glow">
                    Book a Table <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/beverages">
                  <Button
                    variant="outline"
                    className="border-chocolate-400 text-chocolate-200 hover:bg-chocolate-800 rounded-full px-8 py-3 text-base"
                  >
                    See Our Drinks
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
