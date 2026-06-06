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
import { ArrowRight } from "lucide-react";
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

/* ── TiltCard ── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 300, damping: 30 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([latestX, latestY]) =>
      `radial-gradient(circle at ${latestX}% ${latestY}%, rgba(255,255,255,0.12) 0%, transparent 60%)`
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - rect.left) / rect.width - 0.5);
      y.set((e.clientY - rect.top) / rect.height - 0.5);
      glareX.set(((e.clientX - rect.left) / rect.width) * 100);
      glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [x, y, glareX, glareY]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
  }, [x, y, glareX, glareY]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      {children}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ background: glareBackground }}
      />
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
const pastries = [
  {
    name: "Butter Croissants",
    description: "Flaky, golden layers with a rich, buttery finish. Baked to perfection every morning.",
    image: "/images/coffee-pastry.png",
    popular: true,
  },
  {
    name: "Bear Claws",
    description: "Flaky pastry filled with almond cream and topped with crunchy sliced almonds.",
    image: "/images/bakery-interior.png",
    popular: false,
  },
  {
    name: "Cinnamon Rolls",
    description: "Soft, swirled rolls drenched in warm glaze — comfort in every bite.",
    image: "/images/coffee-pastry.png",
    popular: true,
  },
  {
    name: "Muffins",
    description: "Classic blueberry, chocolate chip, and more — baked fresh every morning.",
    image: "/images/bakery-interior.png",
    popular: false,
  },
  {
    name: "Danish Pastries",
    description: "Delicate, fruit-topped pastries with a perfectly crisp finish.",
    image: "/images/coffee-pastry.png",
    popular: false,
  },
];

export default function PastriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* ── Hero ── */}
        <ParallaxHero src="/images/bakery-interior.png" alt="Fresh pastries at Donut City bakery" />
        <div className="relative -mt-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Freshly Baked</Badge>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate-900 mb-4">
                Pastries & Croissants
              </h1>
              <p className="text-chocolate-600 text-lg sm:text-xl max-w-2xl mx-auto">
                Butter, flour, and a whole lot of love. Our pastries are baked fresh every morning
                for the perfect start to your day.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>

        {/* ── Pastry Grid ── */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastries.map((pastry, i) => (
                <FadeInWhenVisible key={pastry.name} delay={i * 0.1}>
                  <TiltCard className="relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300 group">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={pastry.image}
                        alt={pastry.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-chocolate-900/40 via-transparent to-transparent" />
                      {pastry.popular && (
                        <motion.div
                          initial={{ scale: 0, rotate: -12 }}
                          animate={{ scale: 1, rotate: -12 }}
                          transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 200 }}
                          className="absolute top-3 right-3"
                        >
                          <Badge className="bg-golden text-white shadow-lg text-xs font-bold px-2.5 py-1">
                            Popular
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-900 mb-2">
                        {pastry.name}
                      </h3>
                      <p className="text-chocolate-600 text-sm leading-relaxed">{pastry.description}</p>
                    </div>
                  </TiltCard>
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </section>

        {/* ── Booking Section ── */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-warm-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInWhenVisible className="text-center mb-10">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">Reserve</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900 mb-3">
                Reserve Your Favorites
              </h2>
              <p className="text-chocolate-600 text-lg">
                Pre-order your pastries for pickup — they sell out fast!
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.15}>
              <BookingForm service="Pastries" />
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
                Warm Pastries, Warm Smiles
              </h2>
              <p className="text-chocolate-300 text-lg mb-8 max-w-2xl mx-auto">
                Every bite is a little piece of heaven. Come taste the freshness!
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
