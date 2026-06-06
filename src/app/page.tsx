"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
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
  Menu,
  X,
} from "lucide-react";

/* ══════════════════════════════════════════════
   ADVANCED ANIMATION COMPONENTS
   ══════════════════════════════════════════════ */

// ── Scroll Progress Bar ──
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
}

// ── Staggered Letter Reveal ──
function LetterReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 80, rotateX: -90 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotateX: 0 }
              : { opacity: 0, y: 80, rotateX: -90 }
          }
          transition={{
            duration: 0.6,
            delay: delay + i * 0.035,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="inline-block"
          style={{ perspective: "500px" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

// ── Word-by-word Reveal ──
function WordReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.3em] ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 30, filter: "blur(8px)" }
          }
          transition={{
            duration: 0.5,
            delay: delay + i * 0.06,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ── Fade In When Visible (upgraded with blur) ──
function FadeInWhenVisible({
  children,
  delay = 0,
  direction = "up",
  className = "",
  blur = false,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
  blur?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const directionOffset = {
    up: { y: 60 },
    down: { y: -60 },
    left: { x: 60 },
    right: { x: -60 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        ...directionOffset[direction],
        ...(blur ? { filter: "blur(10px)" } : {}),
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
          : {
              opacity: 0,
              ...directionOffset[direction],
              ...(blur ? { filter: "blur(10px)" } : {}),
            }
      }
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Stagger Container ──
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
        visible: { transition: { staggerChildren: staggerDelay } },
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
        hidden: { opacity: 0, y: 50, scale: 0.92, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Animated Counter ──
function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// ── Parallax Image ──
function ParallaxImage({
  src,
  alt,
  className = "",
  overlay = true,
  speed = 0.3,
}: {
  src: string;
  alt: string;
  className?: string;
  overlay?: boolean;
  speed?: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.1, 1.15]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="w-full h-full object-cover"
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/30 via-transparent to-chocolate-900/60" />
      )}
    </div>
  );
}

// ── Floating Donut SVG ──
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
      animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: "easeInOut" }}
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

// ── Infinite Marquee ──
function InfiniteMarquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-6">
      <motion.div
        className="flex gap-8 whitespace-nowrap animate-marquee"
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-chocolate-300 text-lg font-[family-name:var(--font-playfair)] italic flex items-center gap-4"
          >
            {item}
            <span className="text-golden text-xl">🍩</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ── Magnetic Button ──
function MagneticButton({
  children,
  className = "",
  ...props
}: React.ComponentProps<typeof Button> & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * 0.3);
      y.set((e.clientY - cy) * 0.3);
    },
    [x, y]
  );

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      <Button className={className} {...props}>
        {children}
      </Button>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════ */

const signatureDonuts = [
  { name: "Classic Glazed", description: "The timeless original. Light, airy, and perfectly sweet with a silky glaze that melts on your tongue.", emoji: "🍩", image: "/images/hero-donuts.png" },
  { name: "Strawberry Frosted", description: "Vibrant pink frosting topped with rainbow sprinkles — a fan favorite for all ages.", emoji: "🍓", image: "/images/strawberry-donut.png" },
  { name: "Chocolate Lover's Dream", description: "Rich chocolate frosting layered over a fluffy, cloud-soft base. Pure indulgence.", emoji: "🍫", image: "/images/chocolate-donut.png" },
  { name: "Maple Bar", description: "A generously sized rectangular donut draped in smooth maple glaze — a true morning staple.", emoji: "🍁", image: "/images/maple-bar.png" },
  { name: "Old-Fashioned Cake", description: "Dense, satisfying, and beautifully cracked on the outside with a soft crumb within.", emoji: "🍩", image: "/images/hero-donuts.png" },
  { name: "Cinnamon Twist", description: "Braided, fried to a perfect golden crisp, and rolled in sweet cinnamon sugar.", emoji: "🌀", image: "/images/maple-bar.png" },
  { name: "Jelly-Filled", description: "Pillow soft on the outside with a burst of sweet fruit filling in every bite.", emoji: "🍒", image: "/images/strawberry-donut.png" },
  { name: "Glazed Crullers", description: "Delicately ridged and irresistibly light — crispy edges meet soft centers.", emoji: "🍪", image: "/images/chocolate-donut.png" },
];

const pastries = [
  { name: "Butter Croissants", description: "Flaky, golden layers with a rich, buttery finish.", emoji: "🥐" },
  { name: "Bear Claws", description: "Flaky pastry filled with almond cream and topped with crunchy sliced almonds.", emoji: "🥐" },
  { name: "Cinnamon Rolls", description: "Soft, swirled rolls drenched in warm glaze — comfort in every bite.", emoji: "🥮" },
  { name: "Muffins", description: "Classic blueberry, chocolate chip, and more, baked fresh every morning.", emoji: "🧁" },
  { name: "Danish Pastries", description: "Delicate, fruit-topped pastries with a perfectly crisp finish.", emoji: "🥧" },
];

const beverages = [
  { name: "Classic Drip Coffee", description: "Bold, smooth, and always fresh-brewed. Regular or decaf.", emoji: "☕" },
  { name: "Café Latte", description: "Espresso meets steamed milk for a velvety, satisfying sip.", emoji: "☕" },
  { name: "Iced Coffee", description: "Cool, refreshing, and perfectly caffeinated for warm California mornings.", emoji: "❄️" },
  { name: "Hot Chocolate", description: "Rich and creamy — a favorite for the little ones (and the young at heart!).", emoji: "🍫" },
  { name: "Juices & Cold Drinks", description: "Orange juice, apple juice, and assorted beverages to round out your order.", emoji: "🥤" },
];

const breakfastItems = [
  { name: "Breakfast Sandwiches", description: "Egg, cheese, and your choice of filling on a freshly toasted roll.", emoji: "🥪" },
  { name: "Bagels with Cream Cheese", description: "Toasted to perfection and generously spread.", emoji: "🥯" },
  { name: "Hash Browns", description: "Crispy golden edges, soft inside — the perfect morning side.", emoji: "🥞" },
  { name: "Breakfast Combos", description: "Pick your donut + coffee + breakfast item for an unbeatable morning deal.", emoji: "🎉" },
];

const features = [
  { icon: Sparkles, title: "Freshly Made Daily", description: "Every donut is made from scratch each morning", stat: "100%", statLabel: "Fresh" },
  { icon: HomeIcon, title: "Neighborhood Roots", description: "A trusted local staple on N Tustin Ave", stat: "15+", statLabel: "Years" },
  { icon: Coffee, title: "Full Beverage Menu", description: "Coffee, lattes, juices & more", stat: "10+", statLabel: "Drinks" },
  { icon: Cookie, title: "Diverse Donut Selection", description: "Classics, seasonal specials & unique flavors", stat: "30+", statLabel: "Varieties" },
  { icon: Smile, title: "Welcoming Atmosphere", description: "Friendly service, familiar faces, warm vibes", stat: "5★", statLabel: "Rating" },
  { icon: UtensilsCrossed, title: "Breakfast Options", description: "More than donuts — full morning fare", stat: "12+", statLabel: "Items" },
  { icon: Heart, title: "Community First", description: "Proudly serving Santa Ana since day one", stat: "∞", statLabel: "Love" },
];

const testimonials = [
  { text: "Best donuts in Santa Ana, hands down. The glazed are out of this world fresh every morning!", author: "A Happy Neighbor", rating: 5 },
  { text: "This is my Sunday morning ritual. Coffee and a maple bar from Donut City — nothing better.", author: "Local Regular", rating: 5 },
  { text: "The staff is so friendly and the donuts are always hot and fresh. A true neighborhood gem!", author: "Santa Ana Community Member", rating: 5 },
];

const marqueeItems = [
  "Freshly Glazed", "Strawberry Frosted", "Maple Bar", "Chocolate Dream",
  "Cinnamon Twist", "Jelly-Filled", "Old-Fashioned", "Crullers",
  "Croissants", "Coffee", "Latte", "Breakfast Combo",
];

/* ══════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════ */

export default function DonutCityPage() {
  const heroRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -120]);

  // Nav background on scroll
  const [navScrolled, setNavScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)] overflow-x-hidden">
      <ScrollProgress />

      {/* ══════ NAVIGATION ══════ */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navScrolled
            ? "glass shadow-lg shadow-chocolate-900/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <motion.a
              href="#"
              className="flex items-center gap-2.5"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <motion.span
                className="text-2xl sm:text-3xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                🍩
              </motion.span>
              <span
                className={`font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                  navScrolled ? "text-chocolate-800" : "text-white"
                }`}
              >
                Donut City
              </span>
            </motion.a>

            <div className="hidden md:flex items-center gap-8">
              {["About", "Menu", "Features", "Visit"].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`text-sm font-medium relative transition-colors duration-300 ${
                    navScrolled
                      ? "text-chocolate-600 hover:text-caramel"
                      : "text-white/80 hover:text-white"
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-golden rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </motion.a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <MagneticButton className="bg-caramel hover:bg-chocolate-700 text-white rounded-full px-5 sm:px-6 shadow-lg shadow-caramel/20 hidden sm:inline-flex">
                Order Now
              </MagneticButton>
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className={navScrolled ? "text-chocolate-800" : "text-white"} />
                ) : (
                  <Menu className={navScrolled ? "text-chocolate-800" : "text-white"} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10"
            >
              <div className="px-4 py-4 space-y-3">
                {["About", "Menu", "Features", "Visit"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-chocolate-700 font-medium py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <Button className="w-full bg-caramel hover:bg-chocolate-700 text-white rounded-full">
                  Order Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ══════ HERO SECTION ══════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <ParallaxImage
            src="/images/hero-donuts.png"
            alt="Fresh donuts assortment"
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-chocolate-900/70 via-chocolate-900/50 to-chocolate-900/85" />
        </div>

        {/* Floating donuts */}
        <FloatingDonut className="absolute top-24 left-[8%] opacity-20" size={65} delay={0} />
        <FloatingDonut className="absolute top-44 right-[12%] opacity-15" size={50} delay={1.5} />
        <FloatingDonut className="absolute bottom-36 left-[18%] opacity-10" size={55} delay={3} />
        <FloatingDonut className="absolute bottom-24 right-[8%] opacity-20" size={40} delay={2} />
        <FloatingDonut className="absolute top-[60%] left-[5%] opacity-10" size={30} delay={4} />

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Badge className="bg-golden/20 text-golden border-golden/30 mb-8 px-5 py-2 text-sm backdrop-blur-sm">
              🍩 Santa Ana&apos;s Beloved Since Day One
            </Badge>
          </motion.div>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1]">
            <LetterReveal text="Where Every" delay={0.5} />
            <br />
            <LetterReveal text="Morning" delay={0.8} />
            <br />
            <span className="text-gradient-warm bg-gradient-to-r from-warm-200 via-golden to-warm-400 bg-clip-text text-transparent">
              <LetterReveal text="Tastes Like Home" delay={1.1} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 1.6 }}
            className="text-lg sm:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Santa Ana&apos;s beloved neighborhood donut shop — freshly made,
            always welcoming. Step into Donut City and let the warm aroma of
            freshly made donuts wrap around you like an old friend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <MagneticButton
              size="lg"
              className="bg-golden hover:bg-caramel text-chocolate-900 font-bold rounded-full px-10 py-7 text-lg shadow-2xl shadow-golden/30 animate-pulse-glow"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Visit Us Today
            </MagneticButton>
            <MagneticButton
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 py-7 text-lg backdrop-blur-sm"
            >
              <Cookie className="mr-2 h-5 w-5" />
              Explore Our Menu
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <span className="text-white/40 text-xs uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5 text-white/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════ MARQUEE DIVIDER ══════ */}
      <div className="bg-chocolate-900 py-4 border-y border-chocolate-700/50 overflow-hidden">
        <InfiniteMarquee items={marqueeItems} />
      </div>

      {/* ══════ ABOUT SECTION ══════ */}
      <section id="about" className="relative bg-cream py-24 sm:py-32 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-golden/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-warm-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <FadeInWhenVisible direction="left" blur className="relative">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-golden/20 to-caramel/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <ParallaxImage
                  src="/images/bakery-interior.png"
                  alt="Donut City bakery interior"
                  className="rounded-3xl shadow-2xl relative z-10"
                  overlay={false}
                />
                {/* Floating stats card */}
                <motion.div
                  className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-2xl p-5 shadow-2xl z-20"
                  initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-14 h-14 bg-gradient-to-br from-golden to-caramel rounded-2xl flex items-center justify-center"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Heart className="w-7 h-7 text-white" />
                    </motion.div>
                    <div>
                      <p className="font-bold text-chocolate-800 text-lg">Community First</p>
                      <p className="text-sm text-chocolate-500">Since Day One</p>
                    </div>
                  </div>
                </motion.div>
                {/* Experience badge */}
                <motion.div
                  className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-chocolate-900 text-white rounded-2xl p-4 shadow-xl z-20"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
                >
                  <p className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-golden">
                    <AnimatedCounter target={15} suffix="+" />
                  </p>
                  <p className="text-xs text-chocolate-300">Years Serving</p>
                </motion.div>
              </div>
            </FadeInWhenVisible>

            {/* Text */}
            <div>
              <FadeInWhenVisible delay={0.1} blur>
                <Badge className="bg-golden/10 text-caramel border-golden/20 mb-5">
                  ❤️ About Us
                </Badge>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.2}>
                <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-8 leading-tight">
                  <WordReveal text="More Than a Donut Shop — We're a Neighborhood Tradition" delay={0.3} />
                </h2>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.4} blur>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-6">
                  At Donut City, we believe the best things in life are simple:
                  a perfectly glazed donut, a hot cup of coffee, and a place
                  where everybody knows your name.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.5} blur>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-6">
                  Located at 2156 N Tustin Ave, Santa Ana, CA 92705, we&apos;ve
                  been proud to serve our local community with the kind of care
                  and quality that only a true neighborhood shop can offer.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.6} blur>
                <p className="text-chocolate-600 text-lg leading-relaxed mb-10">
                  We wake up early so you don&apos;t have to. Each morning, our
                  donuts are crafted from scratch — golden, fluffy, and ready to
                  make your day a little sweeter. Welcome to the family. 🍩
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.7}>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Sparkles, label: "Made Fresh Daily" },
                    { icon: Heart, label: "Family Owned" },
                    { icon: Users, label: "Community Loved" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="text-center p-4 bg-white rounded-2xl border border-chocolate-100 shadow-sm"
                      whileHover={{ y: -4, shadow: "lg" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.div
                        className="w-10 h-10 bg-golden/10 rounded-xl flex items-center justify-center mx-auto mb-2"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        <item.icon className="w-5 h-5 text-caramel" />
                      </motion.div>
                      <p className="text-chocolate-700 text-xs sm:text-sm font-medium">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ MENU SECTION ══════ */}
      <section id="menu" className="relative bg-cream py-24 sm:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-golden/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-warm-100/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16" blur>
            <Badge className="bg-golden/10 text-caramel border-golden/20 mb-5">
              🍽️ Our Menu
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-5">
              <WordReveal text="Fresh From Our Kitchen — Made With Love" />
            </h2>
            <p className="text-chocolate-500 text-lg max-w-2xl mx-auto">
              Everything on our menu is crafted fresh daily, because you deserve
              nothing less.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.2}>
            <Tabs defaultValue="donuts" className="w-full">
              <TabsList className="mx-auto flex w-full max-w-2xl mb-12 bg-white/80 backdrop-blur-sm rounded-2xl p-1.5 shadow-lg border border-chocolate-100 h-auto flex-wrap">
                {[
                  { value: "donuts", label: "🍩 Donuts" },
                  { value: "pastries", label: "🥐 Pastries" },
                  { value: "beverages", label: "☕ Beverages" },
                  { value: "breakfast", label: "🥞 Breakfast" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex-1 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-caramel data-[state=active]:to-chocolate-700 data-[state=active]:text-white py-3 px-4 text-sm sm:text-base font-medium transition-all data-[state=active]:shadow-lg data-[state=active]:shadow-caramel/20"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="donuts">
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
                  {signatureDonuts.map((donut) => (
                    <StaggerItem key={donut.name}>
                      <motion.div
                        whileHover={{ y: -10, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Card className="overflow-hidden border-chocolate-100 bg-white hover:shadow-2xl hover:shadow-golden/10 transition-all duration-500 rounded-2xl group">
                          <div className="relative h-52 overflow-hidden shimmer">
                            <motion.img
                              src={donut.image}
                              alt={donut.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <motion.div
                              className="absolute top-3 right-3"
                              whileHover={{ scale: 1.2, rotate: 15 }}
                              transition={{ type: "spring" }}
                            >
                              <span className="text-2xl bg-white/90 rounded-full w-11 h-11 flex items-center justify-center shadow-lg">
                                {donut.emoji}
                              </span>
                            </motion.div>
                          </div>
                          <CardContent className="p-5">
                            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-2 group-hover:text-caramel transition-colors">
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
                <FadeInWhenVisible delay={0.4} className="mt-10 text-center">
                  <Badge variant="outline" className="border-golden/30 text-caramel bg-golden/5 px-5 py-2.5 text-sm">
                    🎉 Ask about our rotating daily specials — something new every day!
                  </Badge>
                </FadeInWhenVisible>
              </TabsContent>

              <TabsContent value="pastries">
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
                  {pastries.map((p) => (
                    <StaggerItem key={p.name}>
                      <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Card className="border-chocolate-100 bg-white hover:shadow-xl transition-all duration-300 rounded-2xl group">
                          <CardContent className="p-6 flex items-start gap-4">
                            <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 15 }} transition={{ type: "spring" }}>
                              {p.emoji}
                            </motion.span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1 group-hover:text-caramel transition-colors">
                                {p.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">{p.description}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>

              <TabsContent value="beverages">
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
                  {beverages.map((b) => (
                    <StaggerItem key={b.name}>
                      <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Card className="border-chocolate-100 bg-white hover:shadow-xl transition-all duration-300 rounded-2xl group">
                          <CardContent className="p-6 flex items-start gap-4">
                            <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 15 }} transition={{ type: "spring" }}>
                              {b.emoji}
                            </motion.span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1 group-hover:text-caramel transition-colors">
                                {b.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">{b.description}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>

              <TabsContent value="breakfast">
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6" staggerDelay={0.08}>
                  {breakfastItems.map((item) => (
                    <StaggerItem key={item.name}>
                      <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Card className="border-chocolate-100 bg-white hover:shadow-xl transition-all duration-300 rounded-2xl group">
                          <CardContent className="p-6 flex items-start gap-4">
                            <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 15 }} transition={{ type: "spring" }}>
                              {item.emoji}
                            </motion.span>
                            <div>
                              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-chocolate-800 mb-1 group-hover:text-caramel transition-colors">
                                {item.name}
                              </h3>
                              <p className="text-chocolate-500 text-sm leading-relaxed">{item.description}</p>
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

      {/* ══════ FEATURES SECTION ══════ */}
      <section id="features" className="relative py-24 sm:py-32 overflow-hidden noise-overlay">
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate-800 via-chocolate-900 to-chocolate-800" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, rgba(245,166,35,0.4) 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16" blur>
            <Badge className="bg-golden/20 text-golden border-golden/30 mb-5">
              ⭐ Why Donut City?
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              <WordReveal text="What Makes Us Special" />
            </h2>
            <p className="text-chocolate-300 text-lg max-w-2xl mx-auto">
              A quick glance at what makes us Santa Ana&apos;s favorite morning destination.
            </p>
          </FadeInWhenVisible>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 sm:gap-6" staggerDelay={0.06}>
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="h-full"
                >
                  <Card className="h-full bg-white/[0.04] backdrop-blur-sm border-white/[0.06] hover:bg-white/[0.08] hover:border-golden/20 transition-all duration-500 rounded-2xl group text-center">
                    <CardContent className="p-5 sm:p-6">
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-golden/20 to-caramel/10 rounded-2xl flex items-center justify-center mx-auto mb-3"
                        whileHover={{ rotate: 10, scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <feature.icon className="w-7 h-7 text-golden" />
                      </motion.div>
                      <p className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-golden mb-0.5">
                        {feature.stat}
                      </p>
                      <p className="text-chocolate-400 text-[10px] sm:text-xs uppercase tracking-wider mb-2">
                        {feature.statLabel}
                      </p>
                      <h3 className="font-[family-name:var(--font-playfair)] text-sm sm:text-base font-bold text-white mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-chocolate-400 text-xs leading-relaxed hidden sm:block">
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

      {/* ══════ TESTIMONIALS SECTION ══════ */}
      <section className="relative bg-cream py-24 sm:py-32 overflow-hidden gradient-mesh">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible className="text-center mb-16" blur>
            <Badge className="bg-golden/10 text-caramel border-golden/20 mb-5">
              💬 Testimonials
            </Badge>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate-900 mb-5">
              <WordReveal text="What Our Neighbors Are Saying" />
            </h2>
          </FadeInWhenVisible>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.12}>
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="h-full"
                >
                  <Card className="bg-white border-chocolate-100 hover:shadow-2xl hover:shadow-golden/10 transition-all duration-500 rounded-2xl h-full group">
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, scale: 0, rotate: -180 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: j * 0.1 + 0.4, type: "spring", stiffness: 200 }}
                          >
                            <Star className="w-5 h-5 fill-golden text-golden" />
                          </motion.div>
                        ))}
                      </div>
                      <p className="text-chocolate-700 text-base leading-relaxed mb-8 italic">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-golden/20 to-caramel/10 rounded-full flex items-center justify-center group-hover:from-golden/30 group-hover:to-caramel/20 transition-all">
                          <Heart className="w-5 h-5 text-caramel" />
                        </div>
                        <div>
                          <span className="text-chocolate-800 font-semibold block">{t.author}</span>
                          <span className="text-chocolate-400 text-xs">Verified Customer</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════ VISIT US SECTION ══════ */}
      <section id="visit" className="relative overflow-hidden">
        <div className="relative">
          <ParallaxImage
            src="/images/coffee-pastry.png"
            alt="Coffee and pastry"
            className="h-[550px] sm:h-[650px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-chocolate-900/95 via-chocolate-900/85 to-chocolate-900/60" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <FadeInWhenVisible direction="left" blur>
                  <Badge className="bg-golden/20 text-golden border-golden/30 mb-5">
                    🗺️ Visit Us
                  </Badge>
                  <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                    <WordReveal text="Come Find Us — Right in the Heart of Santa Ana" />
                  </h2>
                  <p className="text-chocolate-200 text-lg mb-10 max-w-lg leading-relaxed">
                    We&apos;d love to see you! Whether it&apos;s your first
                    visit or your five-hundredth, a warm welcome always awaits at
                    Donut City.
                  </p>
                </FadeInWhenVisible>

                <FadeInWhenVisible direction="right" delay={0.3}>
                  <div className="space-y-4">
                    {[
                      { icon: MapPin, label: "Address", value: "2156 N Tustin Ave, Santa Ana, CA 92705" },
                      { icon: Phone, label: "Phone", value: "(714) 542-5633" },
                      { icon: Clock, label: "Hours", value: "Open early morning — because your day deserves the best start!" },
                    ].map((info, i) => (
                      <motion.div
                        key={info.label}
                        whileHover={{ x: 10, scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="glass-dark rounded-2xl p-5 sm:p-6 group cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <motion.div
                            className="w-12 h-12 bg-golden/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-golden/25 transition-colors"
                            whileHover={{ rotate: 10, scale: 1.1 }}
                          >
                            <info.icon className="w-6 h-6 text-golden" />
                          </motion.div>
                          <div>
                            <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">
                              {info.label}
                            </p>
                            <p className="text-white font-medium text-sm sm:text-base">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </FadeInWhenVisible>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ CTA BANNER ══════ */}
      <section className="relative bg-gradient-to-r from-chocolate-800 via-caramel to-chocolate-800 py-20 sm:py-24 overflow-hidden noise-overlay">
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInWhenVisible blur>
            <motion.div
              className="text-6xl sm:text-7xl mb-8 inline-block"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
            >
              🍩
            </motion.div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              <LetterReveal text="Life is short —" delay={0.2} />
              <br />
              <LetterReveal text="eat the donut." delay={0.6} />
            </h2>
            <p className="text-white/85 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
              Come visit us at 2156 N Tustin Ave, Santa Ana, or give us a call
              at (714) 542-5633. We can&apos;t wait to serve you!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <MagneticButton
                size="lg"
                className="bg-white text-caramel hover:bg-cream font-bold rounded-full px-10 py-7 text-lg shadow-2xl"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Get Directions
              </MagneticButton>
              <MagneticButton
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 rounded-full px-10 py-7 text-lg"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Us Now
              </MagneticButton>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer className="bg-chocolate-900 text-chocolate-300 pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <motion.div
                className="flex items-center gap-2.5 mb-5"
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-3xl">🍩</span>
                <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white">
                  Donut City
                </span>
              </motion.div>
              <p className="text-chocolate-400 leading-relaxed mb-4">
                Your Neighborhood Donut Shop Since Day One. Proudly serving the
                Santa Ana community — one fresh donut at a time. 🧡
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-5">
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
                    <motion.a
                      href={link.href}
                      className="text-chocolate-400 hover:text-golden transition-colors flex items-center gap-2 group"
                      whileHover={{ x: 4 }}
                    >
                      <ArrowRight className="w-3 h-3 group-hover:text-golden transition-colors" />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-5">
                Contact Us
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-golden flex-shrink-0 mt-1" />
                  <span className="text-chocolate-400">2156 N Tustin Ave, Santa Ana, CA 92705</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-golden flex-shrink-0" />
                  <span className="text-chocolate-400">(714) 542-5633</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-golden flex-shrink-0" />
                  <span className="text-chocolate-400">Donuts | Coffee | Pastries | Breakfast</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-chocolate-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-chocolate-500 text-sm">
                © {new Date().getFullYear()} Donut City. All rights reserved. Made with 🧡 in Santa Ana.
              </p>
              <motion.div
                className="flex items-center gap-2 text-chocolate-500 text-sm"
                whileHover={{ scale: 1.05 }}
              >
                <span>Crafted with warmth & freshness</span>
                <motion.span
                  className="text-lg inline-block"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  🍩
                </motion.span>
              </motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
