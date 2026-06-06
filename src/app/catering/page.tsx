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
import { ArrowRight, Check, Star, Heart, Users, Gift, Sparkles } from "lucide-react";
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
function ParallaxHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src="/images/hero-donuts.png" alt="Catering donuts from Donut City" className="w-full h-full object-cover scale-110" />
      </motion.div>
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-chocolate-900/70 via-chocolate-900/50 to-chocolate-900/85"
      />
    </div>
  );
}

/* ── Data ── */
const packages = [
  {
    name: "Office Morning",
    feeds: 10,
    price: "$49.99",
    features: [
      "15 Assorted Donuts",
      "1 Box of Pastries",
      "1 Carafe of Coffee",
      "Napkins & Plates Included",
      "Free Local Delivery",
    ],
    icon: Users,
    highlight: false,
  },
  {
    name: "Party Pack",
    feeds: 25,
    price: "$99.99",
    features: [
      "30 Assorted Donuts",
      "2 Boxes of Pastries",
      "2 Carafes of Coffee",
      "Juice for 25 People",
      "Full Setup & Delivery",
      "Custom Donut Tags",
    ],
    icon: Gift,
    highlight: true,
  },
  {
    name: "Grand Celebration",
    feeds: 50,
    price: "$189.99",
    features: [
      "60 Assorted Donuts",
      "4 Boxes of Pastries",
      "4 Carafes of Coffee",
      "Full Beverage Station",
      "Premium Setup & Decor",
      "Custom Branding Available",
      "Dedicated Server",
    ],
    icon: Sparkles,
    highlight: false,
  },
];

const testimonials = [
  {
    text: "We ordered the Party Pack for our team meeting and everyone loved it! The donuts were fresh and the coffee was perfect.",
    author: "Tech Startup CEO",
    rating: 5,
  },
  {
    text: "Donut City catered our daughter's birthday and it was a hit! The kids loved the sprinkles and the adults loved the quality.",
    author: "Happy Parent",
    rating: 5,
  },
  {
    text: "Our office orders from Donut City every Friday. Reliable, fresh, and always puts a smile on everyone's face.",
    author: "Office Manager",
    rating: 5,
  },
];

export default function CateringPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* ── Hero ── */}
        <ParallaxHero />
        <div className="relative -mt-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Events & Catering</Badge>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate-900 mb-4">
                Catering That Delights
              </h1>
              <p className="text-chocolate-600 text-lg sm:text-xl max-w-2xl mx-auto">
                From office meetings to grand celebrations — we bring the freshness and flavor
                straight to your event.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>

        {/* ── Packages ── */}
        <section className="py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {packages.map((pkg, i) => {
                const Icon = pkg.icon;
                return (
                  <FadeInWhenVisible key={pkg.name} delay={i * 0.12}>
                    <motion.div
                      whileHover={{ scale: 1.03, y: -6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="h-full"
                    >
                      <Card
                        className={`h-full rounded-2xl overflow-hidden border-2 transition-shadow duration-300 ${
                          pkg.highlight
                            ? "border-golden shadow-xl shadow-golden/10 bg-white"
                            : "border-chocolate-100 shadow-md hover:shadow-xl bg-white"
                        }`}
                      >
                        {pkg.highlight && (
                          <div className="bg-gradient-to-r from-golden to-caramel text-white text-center py-2 text-sm font-bold">
                            Most Popular
                          </div>
                        )}
                        <CardContent className="p-6 sm:p-8">
                          <div className="flex items-center gap-3 mb-4">
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                pkg.highlight
                                  ? "bg-golden/20 text-caramel"
                                  : "bg-chocolate-50 text-chocolate-600"
                              }`}
                            >
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-chocolate-900">
                                {pkg.name}
                              </h3>
                              <p className="text-chocolate-400 text-xs">Feeds {pkg.feeds} people</p>
                            </div>
                          </div>

                          <div className="mb-6">
                            <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-chocolate-900">
                              {pkg.price}
                            </span>
                          </div>

                          <ul className="space-y-3 mb-8">
                            {pkg.features.map((feature) => (
                              <li key={feature} className="flex items-start gap-2.5">
                                <Check
                                  className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                                    pkg.highlight ? "text-golden" : "text-chocolate-400"
                                  }`}
                                />
                                <span className="text-chocolate-700 text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>

                          <Link href="/booking" className="block">
                            <Button
                              className={`w-full rounded-full py-3 font-semibold ${
                                pkg.highlight
                                  ? "bg-caramel hover:bg-chocolate-700 text-white shadow-lg shadow-caramel/20"
                                  : "bg-chocolate-100 hover:bg-chocolate-200 text-chocolate-800"
                              }`}
                            >
                              Select Package
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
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
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Get Started</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900 mb-3">
                Request a Catering Quote
              </h2>
              <p className="text-chocolate-600 text-lg">
                Tell us about your event and we&apos;ll create a custom package just for you.
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.15}>
              <BookingForm service="Catering" />
            </FadeInWhenVisible>
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInWhenVisible className="text-center mb-12">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Testimonials</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900">
                What Our Clients Say
              </h2>
            </FadeInWhenVisible>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <FadeInWhenVisible key={t.author} delay={i * 0.1}>
                  <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="bg-white border-chocolate-100 shadow-md rounded-2xl h-full">
                      <CardContent className="p-6">
                        <div className="flex gap-0.5 mb-3">
                          {Array.from({ length: t.rating }).map((_, j) => (
                            <Star key={j} className="w-4 h-4 fill-golden text-golden" />
                          ))}
                        </div>
                        <p className="text-chocolate-700 text-sm leading-relaxed mb-4 italic">
                          &ldquo;{t.text}&rdquo;
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-golden/20 to-caramel/10 rounded-full flex items-center justify-center">
                            <Heart className="w-3.5 h-3.5 text-caramel" />
                          </div>
                          <span className="text-chocolate-800 text-sm font-semibold">{t.author}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </div>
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
                Make Your Event Unforgettable
              </h2>
              <p className="text-chocolate-300 text-lg mb-8 max-w-2xl mx-auto">
                Fresh donuts and warm smiles — the perfect recipe for any gathering.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/booking">
                  <Button className="bg-golden hover:bg-caramel text-chocolate-900 font-semibold rounded-full px-8 py-3 text-base shadow-lg animate-pulse-glow">
                    Get a Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/donuts">
                  <Button
                    variant="outline"
                    className="border-chocolate-400 text-chocolate-200 hover:bg-chocolate-800 rounded-full px-8 py-3 text-base"
                  >
                    View Our Menu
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
