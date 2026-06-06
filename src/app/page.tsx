"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Coffee,
  Cookie,
  UtensilsCrossed,
  ChevronDown,
  Heart,
  ArrowRight,
  Sparkles,
  Gift,
  Users,
  HomeIcon,
  Smile,
} from "lucide-react";

/* ─────────── Shared Animation Helpers ─────────── */

function FadeInWhenVisible({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const directionOffset = {
    up: { y: 60 },
    down: { y: -60 },
    left: { x: 60 },
    right: { x: -60 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directionOffset[direction] }
      }
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
        hidden: {},
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────── Floating Donut SVG ─────────── */

function FloatingDonut({
  className,
  size = 40,
  delay = 0,
}: {
  className?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{
        y: [0, -15, 0],
        rotate: [0, 10, 0],
      }}
      transition={{
        duration: 5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <circle cx="50" cy="50" r="45" fill="#F5A623" />
      <circle cx="50" cy="50" r="18" fill="#FFF9F0" />
      <circle cx="30" cy="35" r="4" fill="#FB923C" />
      <circle cx="65" cy="30" r="3" fill="#FDBA74" />
      <circle cx="55" cy="60" r="3.5" fill="#EA580C" />
      <circle cx="35" cy="55" r="2.5" fill="#FB923C" />
      <circle cx="70" cy="50" r="3" fill="#F97316" />
    </motion.svg>
  );
}

/* ─────────── Parallax Section ─────────── */

function ParallaxImage({
  src,
  alt,
  speed = 0.3,
  className = "",
  overlay = true,
}: {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
  overlay?: boolean;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="w-full h-full object-cover scale-110"
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/30 via-transparent to-chocolate-900/60" />
      )}
    </div>
  );
}

/* ─────────── Section Divider ─────────── */

function WavyDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1440 80"
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
          fill="currentColor"
          className="text-cream"
        />
      </svg>
    </div>
  );
}

/* ─────────── MENU DATA ─────────── */

const signatureDonuts = [
  {
    name: "Classic Glazed",
    description:
      "The timeless original. Light, airy, and perfectly sweet with a silky glaze that melts on your tongue.",
    emoji: "🍩",
    image: "/images/hero-donuts.png",
  },
  {
    name: "Strawberry Frosted",
    description:
      "Vibrant pink frosting topped with rainbow sprinkles — a fan favorite for all ages.",
    emoji: "🍓",
    image: "/images/strawberry-donut.png",
  },
  {
    name: "Chocolate Lover's Dream",
    description:
      "Rich chocolate frosting layered over a fluffy, cloud-soft base. Pure indulgence.",
    emoji: "🍫",
    image: "/images/chocolate-donut.png",
  },
  {
    name: "Maple Bar",
    description:
      "A generously sized rectangular donut draped in smooth maple glaze — a true morning staple.",
    emoji: "🍁",
    image: "/images/maple-bar.png",
  },
  {
    name: "Old-Fashioned Cake",
    description:
      "Dense, satisfying, and beautifully cracked on the outside with a soft crumb within.",
    emoji: "🍩",
    image: "/images/hero-donuts.png",
  },
  {
    name: "Cinnamon Twist",
    description:
      "Braided, fried to a perfect golden crisp, and rolled in sweet cinnamon sugar.",
    emoji: "🌀",
    image: "/images/maple-bar.png",
  },
  {
    name: "Jelly-Filled",
    description:
      "Pillow soft on the outside with a burst of sweet fruit filling in every bite.",
    emoji: "🍒",
    image: "/images/strawberry-donut.png",
  },
  {
    name: "Glazed Crullers",
    description:
      "Delicately ridged and irresistibly light — crispy edges meet soft centers.",
    emoji: "🍪",
    image: "/images/chocolate-donut.png",
  },
];

const pastries = [
  {
    name: "Butter Croissants",
    description: "Flaky, golden layers with a rich, buttery finish.",
    emoji: "🥐",
  },
  {
    name: "Bear Claws",
    description:
      "Flaky pastry filled with almond cream and topped with crunchy sliced almonds.",
    emoji: "🥐",
  },
  {
    name: "Cinnamon Rolls",
    description:
      "Soft, swirled rolls drenched in warm glaze — comfort in every bite.",
    emoji: "🥮",
  },
  {
    name: "Muffins",
    description:
      "Classic blueberry, chocolate chip, and more, baked fresh every morning.",
    emoji: "🧁",
  },
  {
    name: "Danish Pastries",
    description:
      "Delicate, fruit-topped pastries with a perfectly crisp finish.",
    emoji: "🥧",
  },
];

const beverages = [
  {
    name: "Classic Drip Coffee",
    description: "Bold, smooth, and always fresh-brewed. Regular or decaf.",
    emoji: "☕",
  },
  {
    name: "Café Latte",
    description: "Espresso meets steamed milk for a velvety, satisfying sip.",
    emoji: "☕",
  },
  {
    name: "Iced Coffee",
    description:
      "Cool, refreshing, and perfectly caffeinated for warm California mornings.",
    emoji: "❄️",
  },
  {
    name: "Hot Chocolate",
    description:
      "Rich and creamy — a favorite for the little ones (and the young at heart!).",
    emoji: "🍫",
  },
  {
    name: "Juices & Cold Drinks",
    description:
      "Orange juice, apple juice, and assorted beverages to round out your order.",
    emoji: "🥤",
  },
];

const breakfastItems = [
  {
    name: "Breakfast Sandwiches",
    description:
      "Egg, cheese, and your choice of filling on a freshly toasted roll.",
    emoji: "🥪",
  },
  {
    name: "Bagels with Cream Cheese",
    description: "Toasted to perfection and generously spread.",
    emoji: "🥯",
  },
  {
    name: "Hash Browns",
    description:
      "Crispy golden edges, soft inside — the perfect morning side.",
    emoji: "🥞",
  },
  {
    name: "Breakfast Combos",
    description:
      "Pick your donut + coffee + breakfast item for an unbeatable morning deal.",
    emoji: "🎉",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "Freshly Made Daily",
    description: "Every donut is made from scratch each morning",
  },
  {
    icon: HomeIcon,
    title: "Neighborhood Roots",
    description: "A trusted local staple on N Tustin Ave",
  },
  {
    icon: Coffee,
    title: "Full Beverage Menu",
    description: "Coffee, lattes, juices & more",
  },
  {
    icon: Cookie,
    title: "Diverse Donut Selection",
    description: "Classics, seasonal specials & unique flavors",
  },
  {
    icon: Smile,
    title: "Welcoming Atmosphere",
    description: "Friendly service, familiar faces, warm vibes",
  },
  {
    icon: UtensilsCrossed,
    title: "Breakfast Options",
    description: "More than donuts — full morning fare",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "Proudly serving Santa Ana since day one",
  },
];

const testimonials = [
  {
    text: "Best donuts in Santa Ana, hands down. The glazed are out of this world fresh every morning!",
    author: "A Happy Neighbor",
    rating: 5,
  },
  {
    text: "This is my Sunday morning ritual. Coffee and a maple bar from Donut City — nothing better.",
    author: "Local Regular",
    rating: 5,
  },
  {
    text: "The staff is so friendly and the donuts are always hot and fresh. A true neighborhood gem!",
    author: "Santa Ana Community Member",
    rating: 5,
  },
];

/* ═══════════════ MAIN PAGE ═══════════════ */

export default function DonutCityPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      {/* ────── NAVIGATION ────── */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 glass"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span className="text-2xl">🍩</span>
              <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-chocolate-800">
                Donut City
              </span>
            </motion.div>
            <div className="hidden md:flex items-center gap-8">
              {["About", "Menu", "Features", "Visit"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-chocolate-600 hover:text-caramel transition-colors relative"
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {item}
                  <motion.span
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-caramel rounded-full"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-caramel hover:bg-chocolate-700 text-white rounded-full px-6 shadow-lg shadow-caramel/20">
                Order Now
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* ────── HERO SECTION ────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Background with parallax */}
        <div className="absolute inset-0">
          <ParallaxImage
            src="/images/hero-donuts.png"
            alt="Fresh donuts assortment"
            speed={0.2}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/60 via-chocolate-900/40 to-chocolate-900/80" />
        </div>

        {/* Floating decorative donuts */}
        <FloatingDonut
          className="absolute top-20 left-[10%] opacity-20"
          size={60}
          delay={0}
        />
        <FloatingDonut
          className="absolute top-40 right-[15%] opacity-15"
          size={45}
          delay={1.5}
        />
        <FloatingDonut
          className="absolute bottom-32 left-[20%] opacity-10"
          size={50}
          delay={3}
        />
        <FloatingDonut
          className="absolute bottom-20 right-[10%] opacity-20"
          size={35}
          delay={2}
        />

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Badge className="bg-golden/20 text-golden border-golden/30 mb-6 px-4 py-1.5 text-sm backdrop-blur-sm">
              🍩 Santa Ana&apos;s Beloved Since Day One
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Where Every Morning
            <br />
            <span className="text-gradient-warm bg-gradient-to-r from-warm-300 via-golden to-warm-400 bg-clip-text text-transparent">
              Tastes Like Home
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg sm:text-xl text-warm-100/90 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Santa Ana&apos;s beloved neighborhood donut shop — freshly made,
            always welcoming. Step into Donut City and let the warm aroma of
            freshly made donuts wrap around you like an old friend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-golden hover:bg-caramel text-chocolate-900 font-bold rounded-full px-8 py-6 text-lg shadow-xl shadow-golden/30 animate-pulse-glow"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Visit Us Today
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg backdrop-blur-sm"
              >
                <Cookie className="mr-2 h-5 w-5" />
                Explore Our Menu
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8 text-white/60" />
        </motion.div>
      </section>

      {/* ────── ABOUT SECTION ────── */}
      <section id="about" className="relative bg-cream py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image side */}
            <FadeInWhenVisible direction="left" className="relative">
              <div className="relative">
                <ParallaxImage
                  src="/images/bakery-interior.png"
                  alt="Donut City bakery interior"
                  className="rounded-3xl shadow-2xl"
                  overlay={false}
                />
                <motion.div
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl z-10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-golden/10 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-caramel" />
                    </div>
                    <div>
                      <p className="font-bold text-chocolate-800">
                        Community First
                      </p>
                      <p className="text-sm text-chocolate-500">
                        Since Day One
                      </p>
                    </div>
                  </div>
                </motion.div>
                {/* Decorative element */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-golden/10 rounded-full -z-10" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-warm-100/50 rounded-full -z-10" />
              </div>
            </FadeInWhenVisible>

            {/* Text side */}
            <div>
              <FadeInWhenVisible delay={0.2}>
                <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">
                  ❤️ About Us
                </Badge>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.3}>
                <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-6 leading-tight">
                  More Than a Donut Shop —
                  <br />
                  <span className="text-caramel">
                    We&apos;re a Neighborhood Tradition
                  </span>
                </h2>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.4}>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-6">
                  At Donut City, we believe the best things in life are simple:
                  a perfectly glazed donut, a hot cup of coffee, and a place
                  where everybody knows your name.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.5}>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-6">
                  Located at 2156 N Tustin Ave, Santa Ana, CA 92705, we&apos;ve
                  been proud to serve our local community with the kind of care
                  and quality that only a true neighborhood shop can offer. Our
                  roots run deep here in Santa Ana, and every item we make
                  reflects our commitment to freshness, flavor, and family.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.6}>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-8">
                  We wake up early so you don&apos;t have to. Each morning, our
                  donuts are crafted from scratch — golden, fluffy, and ready to
                  make your day a little sweeter. We&apos;re not just a stop on
                  your commute — we&apos;re part of your routine, your weekends,
                  your memories. Welcome to the family. 🍩
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.7}>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-chocolate-700">
                    <Sparkles className="w-5 h-5 text-golden" />
                    <span className="font-medium">Made Fresh Daily</span>
                  </div>
                  <div className="flex items-center gap-2 text-chocolate-700">
                    <Heart className="w-5 h-5 text-golden" />
                    <span className="font-medium">Family Owned</span>
                  </div>
                  <div className="flex items-center gap-2 text-chocolate-700">
                    <Users className="w-5 h-5 text-golden" />
                    <span className="font-medium">Community Loved</span>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* ────── MENU SECTION ────── */}
      <section id="menu" className="relative bg-cream py-20 sm:py-28">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-golden/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-warm-100/30 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16">
            <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">
              🍽️ Our Menu
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-4">
              Fresh From Our Kitchen —
              <span className="text-caramel"> Made With Love</span>
            </h2>
            <p className="text-chocolate-600 text-lg max-w-2xl mx-auto">
              Everything on our menu is crafted fresh daily, because you deserve
              nothing less.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.2}>
            <Tabs
              defaultValue="donuts"
              className="w-full"
            >
              <TabsList className="mx-auto flex w-full max-w-2xl mb-12 bg-white/80 backdrop-blur-sm rounded-2xl p-1.5 shadow-lg border border-chocolate-100 h-auto flex-wrap">
                <TabsTrigger
                  value="donuts"
                  className="flex-1 rounded-xl data-[state=active]:bg-caramel data-[state=active]:text-white py-3 px-4 text-sm sm:text-base font-medium transition-all data-[state=active]:shadow-md"
                >
                  🍩 Donuts
                </TabsTrigger>
                <TabsTrigger
                  value="pastries"
                  className="flex-1 rounded-xl data-[state=active]:bg-caramel data-[state=active]:text-white py-3 px-4 text-sm sm:text-base font-medium transition-all data-[state=active]:shadow-md"
                >
                  🥐 Pastries
                </TabsTrigger>
                <TabsTrigger
                  value="beverages"
                  className="flex-1 rounded-xl data-[state=active]:bg-caramel data-[state=active]:text-white py-3 px-4 text-sm sm:text-base font-medium transition-all data-[state=active]:shadow-md"
                >
                  ☕ Beverages
                </TabsTrigger>
                <TabsTrigger
                  value="breakfast"
                  className="flex-1 rounded-xl data-[state=active]:bg-caramel data-[state=active]:text-white py-3 px-4 text-sm sm:text-base font-medium transition-all data-[state=active]:shadow-md"
                >
                  🥞 Breakfast
                </TabsTrigger>
              </TabsList>

              {/* Signature Donuts Tab */}
              <TabsContent value="donuts">
                <StaggerContainer
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                  staggerDelay={0.1}
                >
                  {signatureDonuts.map((donut) => (
                    <StaggerItem key={donut.name}>
                      <motion.div
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="overflow-hidden border-chocolate-100 bg-white hover:shadow-xl hover:shadow-golden/10 transition-shadow duration-300 rounded-2xl">
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={donut.image}
                              alt={donut.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 right-3">
                              <span className="text-2xl bg-white/90 rounded-full w-10 h-10 flex items-center justify-center shadow-sm">
                                {donut.emoji}
                              </span>
                            </div>
                          </div>
                          <CardContent className="p-5">
                            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-2">
                              {donut.name}
                            </h3>
                            <p className="text-chocolate-500 text-sm leading-relaxed">
                              {donut.description}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
                <FadeInWhenVisible delay={0.5} className="mt-8 text-center">
                  <Badge
                    variant="outline"
                    className="border-golden/30 text-caramel bg-golden/5 px-4 py-2 text-sm"
                  >
                    🎉 Ask about our rotating daily specials — something new
                    every day!
                  </Badge>
                </FadeInWhenVisible>
              </TabsContent>

              {/* Pastries Tab */}
              <TabsContent value="pastries">
                <StaggerContainer
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  staggerDelay={0.1}
                >
                  {pastries.map((pastry) => (
                    <StaggerItem key={pastry.name}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="border-chocolate-100 bg-white hover:shadow-lg transition-shadow duration-300 rounded-2xl">
                          <CardContent className="p-6 flex items-start gap-4">
                            <span className="text-3xl">{pastry.emoji}</span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1">
                                {pastry.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">
                                {pastry.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>

              {/* Beverages Tab */}
              <TabsContent value="beverages">
                <StaggerContainer
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  staggerDelay={0.1}
                >
                  {beverages.map((bev) => (
                    <StaggerItem key={bev.name}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="border-chocolate-100 bg-white hover:shadow-lg transition-shadow duration-300 rounded-2xl">
                          <CardContent className="p-6 flex items-start gap-4">
                            <span className="text-3xl">{bev.emoji}</span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1">
                                {bev.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">
                                {bev.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>

              {/* Breakfast Tab */}
              <TabsContent value="breakfast">
                <StaggerContainer
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                  staggerDelay={0.1}
                >
                  {breakfastItems.map((item) => (
                    <StaggerItem key={item.name}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="border-chocolate-100 bg-white hover:shadow-lg transition-shadow duration-300 rounded-2xl">
                          <CardContent className="p-6 flex items-start gap-4">
                            <span className="text-3xl">{item.emoji}</span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1">
                                {item.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>
            </Tabs>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* ────── FEATURES SECTION ────── */}
      <section
        id="features"
        className="relative py-20 sm:py-28 overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate-800 via-chocolate-900 to-chocolate-800" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(245,166,35,0.3) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16">
            <Badge className="bg-golden/20 text-golden border-golden/30 mb-4">
              ⭐ Why Donut City?
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              What Makes Us
              <span className="text-golden"> Special</span>
            </h2>
            <p className="text-chocolate-300 text-lg max-w-2xl mx-auto">
              A quick glance at what makes us Santa Ana&apos;s favorite morning
              destination.
            </p>
          </FadeInWhenVisible>

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            staggerDelay={0.08}
          >
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="h-full"
                >
                  <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-golden/30 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-6 text-center">
                      <motion.div
                        className="w-14 h-14 bg-golden/20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <feature.icon className="w-7 h-7 text-golden" />
                      </motion.div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-chocolate-300 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ────── TESTIMONIALS SECTION ────── */}
      <section className="relative bg-cream py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16">
            <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">
              💬 Testimonials
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-4">
              What Our Neighbors
              <span className="text-caramel"> Are Saying</span>
            </h2>
          </FadeInWhenVisible>

          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            staggerDelay={0.15}
          >
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="bg-white border-chocolate-100 hover:shadow-xl hover:shadow-golden/10 transition-all duration-300 rounded-2xl h-full">
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: j * 0.1 + 0.3 }}
                          >
                            <Star className="w-5 h-5 fill-golden text-golden" />
                          </motion.div>
                        ))}
                      </div>
                      <p className="text-chocolate-700 text-base leading-relaxed mb-6 italic">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-golden/20 rounded-full flex items-center justify-center">
                          <Heart className="w-5 h-5 text-caramel" />
                        </div>
                        <span className="text-chocolate-800 font-medium">
                          {t.author}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ────── VISIT US / CTA SECTION ────── */}
      <section id="visit" className="relative overflow-hidden">
        {/* Background parallax image */}
        <div className="relative">
          <ParallaxImage
            src="/images/coffee-pastry.png"
            alt="Coffee and pastry"
            speed={0.15}
            className="h-[500px] sm:h-[600px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-chocolate-900/90 to-chocolate-900/70" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <FadeInWhenVisible direction="left">
                  <Badge className="bg-golden/20 text-golden border-golden/30 mb-4">
                    🗺️ Visit Us
                  </Badge>
                  <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                    Come Find Us —
                    <br />
                    <span className="text-golden">
                      Right in the Heart of Santa Ana
                    </span>
                  </h2>
                  <p className="text-chocolate-200 text-lg mb-8 max-w-lg">
                    We&apos;d love to see you! Whether it&apos;s your first
                    visit or your five-hundredth, a warm welcome always awaits at
                    Donut City.
                  </p>
                </FadeInWhenVisible>

                <FadeInWhenVisible direction="right" delay={0.3}>
                  <div className="space-y-4">
                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-golden/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-golden" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm mb-0.5">Address</p>
                          <p className="text-white font-medium">
                            2156 N Tustin Ave, Santa Ana, CA 92705
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-golden/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-golden" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm mb-0.5">Phone</p>
                          <p className="text-white font-medium">
                            (714) 542-5633
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-golden/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Clock className="w-6 h-6 text-golden" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm mb-0.5">Hours</p>
                          <p className="text-white font-medium">
                            Open early morning — because your day deserves the
                            best start!
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </FadeInWhenVisible>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────── CTA BANNER ────── */}
      <section className="relative bg-gradient-to-r from-caramel via-golden to-caramel py-16 sm:py-20 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-white/5 rounded-full" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInWhenVisible>
            <motion.div
              className="text-5xl mb-6"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              🍩
            </motion.div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Life is short — eat the donut.
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Come visit us at 2156 N Tustin Ave, Santa Ana, or give us a call
              at (714) 542-5633. We can&apos;t wait to serve you!
            </p>
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-white text-caramel hover:bg-cream font-bold rounded-full px-8 py-6 text-lg shadow-xl"
                >
                  <MapPin className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us Now
                </Button>
              </motion.div>
            </motion.div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* ────── FOOTER ────── */}
      <footer className="bg-chocolate-900 text-chocolate-300 pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🍩</span>
                <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white">
                  Donut City
                </span>
              </div>
              <p className="text-chocolate-400 leading-relaxed mb-4">
                Your Neighborhood Donut Shop Since Day One. Proudly serving the
                Santa Ana community — one fresh donut at a time. 🧡
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {[
                  { label: "About Us", href: "#about" },
                  { label: "Our Menu", href: "#menu" },
                  { label: "Why Us", href: "#features" },
                  { label: "Visit Us", href: "#visit" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-chocolate-400 hover:text-golden transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="w-3 h-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
                Contact Us
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-golden flex-shrink-0" />
                  <span className="text-chocolate-400">
                    2156 N Tustin Ave, Santa Ana, CA 92705
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-golden flex-shrink-0" />
                  <span className="text-chocolate-400">(714) 542-5633</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-golden flex-shrink-0" />
                  <span className="text-chocolate-400">
                    Freshly Made Donuts | Coffee | Pastries | Breakfast
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-chocolate-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-chocolate-500 text-sm">
                © {new Date().getFullYear()} Donut City. All rights reserved.
                Made with 🧡 in Santa Ana.
              </p>
              <motion.div
                className="flex items-center gap-2 text-chocolate-500 text-sm"
                whileHover={{ scale: 1.05 }}
              >
                <span>Crafted with warmth & freshness</span>
                <span className="text-lg">🍩</span>
              </motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
