"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { BookingForm } from "@/components/shared/booking-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  Navigation,
  Star,
} from "lucide-react";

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

/* ── FAQ Item ── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-chocolate-100"
      whileTap={{ scale: 0.995 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-[family-name:var(--font-playfair)] text-base sm:text-lg font-semibold text-chocolate-900 pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-chocolate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-chocolate-600 text-sm leading-relaxed pb-5">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Data ── */
const faqs = [
  {
    question: "Do I need a reservation to visit Donut City?",
    answer:
      "No reservation is required for regular visits! However, for large groups, catering orders, or special events, we recommend booking ahead so we can prepare the best experience for you.",
  },
  {
    question: "What are your hours of operation?",
    answer:
      "We're open Monday through Friday from 5:00 AM to 2:00 PM, and Saturday through Sunday from 6:00 AM to 3:00 PM. Come early for the best selection!",
  },
  {
    question: "How far in advance should I book catering?",
    answer:
      "For catering orders, we recommend at least 48 hours advance notice. For large events (50+ people), please give us a week's notice so we can ensure everything is perfect.",
  },
  {
    question: "Do you offer delivery for catering orders?",
    answer:
      "Yes! We offer free local delivery within Santa Ana for our Party Pack and Grand Celebration packages. For smaller orders, delivery is available for a small fee.",
  },
  {
    question: "Can I customize my donut order?",
    answer:
      "Absolutely! We offer custom donut tags, specific flavor selections, and even branded donuts for corporate events. Just let us know your preferences when booking.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes, we have a convenient parking lot right in front of our shop on N Tustin Ave. Street parking is also available nearby.",
  },
];

export default function BookingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-inter)]">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* ── Hero ── */}
        <div ref={heroRef} className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <img
              src="/images/bakery-interior.png"
              alt="Donut City interior"
              className="w-full h-full object-cover scale-110"
            />
          </motion.div>
          <motion.div
            style={{ opacity: heroOpacity }}
            className="absolute inset-0 bg-gradient-to-b from-chocolate-900/70 via-chocolate-900/50 to-chocolate-900/85"
          />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">
                  Reservations
                </Badge>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
              >
                Reserve Your Experience
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-chocolate-200 text-lg sm:text-xl max-w-xl mx-auto px-4"
              >
                Book a table, order catering, or plan your next event at Donut City.
              </motion.p>
            </div>
          </div>
        </div>

        {/* ── Booking + Info ── */}
        <section className="py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
              {/* Left: Info */}
              <div className="lg:col-span-2 space-y-6">
                <FadeInWhenVisible>
                  <div>
                    <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-chocolate-900 mb-6">
                      Visit Us
                    </h2>

                    {/* Location Card */}
                    <Card className="bg-white border-chocolate-100 shadow-md rounded-2xl mb-4">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3 mb-3">
                          <MapPin className="w-5 h-5 text-golden mt-0.5 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-chocolate-900 text-sm">Location</h3>
                            <p className="text-chocolate-600 text-sm">1234 N Tustin Ave, Santa Ana, CA 92705</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full border-caramel/30 text-caramel hover:bg-caramel/5 rounded-full text-sm"
                        >
                          <Navigation className="w-4 h-4 mr-2" />
                          Get Directions
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Hours Card */}
                    <Card className="bg-white border-chocolate-100 shadow-md rounded-2xl mb-4">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3 mb-3">
                          <Clock className="w-5 h-5 text-golden mt-0.5 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-chocolate-900 text-sm mb-1">Hours</h3>
                            <div className="text-chocolate-600 text-sm space-y-1">
                              <p>Mon – Fri: 5:00 AM – 2:00 PM</p>
                              <p>Sat – Sun: 6:00 AM – 3:00 PM</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
                          <span className="text-green-600 text-xs font-medium">Open Now</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Phone Card */}
                    <Card className="bg-white border-chocolate-100 shadow-md rounded-2xl">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-golden mt-0.5 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-chocolate-900 text-sm">Phone</h3>
                            <p className="text-chocolate-600 text-sm">(714) 555-1234</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </FadeInWhenVisible>

                {/* Map Placeholder */}
                <FadeInWhenVisible delay={0.1}>
                  <Card className="bg-chocolate-50 border-chocolate-100 rounded-2xl overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-chocolate-100 to-chocolate-200 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-8 h-8 text-chocolate-400 mx-auto mb-2" />
                        <p className="text-chocolate-500 text-sm font-medium">Interactive Map</p>
                        <p className="text-chocolate-400 text-xs">1234 N Tustin Ave, Santa Ana</p>
                      </div>
                    </div>
                  </Card>
                </FadeInWhenVisible>

                {/* Rating */}
                <FadeInWhenVisible delay={0.15}>
                  <div className="bg-gradient-to-r from-golden/10 to-caramel/5 rounded-2xl p-5 text-center">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-golden text-golden" />
                      ))}
                    </div>
                    <p className="text-chocolate-800 font-semibold text-sm">
                      4.9 Rating on Google
                    </p>
                    <p className="text-chocolate-500 text-xs mt-1">
                      Based on 500+ reviews
                    </p>
                  </div>
                </FadeInWhenVisible>
              </div>

              {/* Right: Booking Form */}
              <div className="lg:col-span-3">
                <FadeInWhenVisible delay={0.1}>
                  <BookingForm service="General" />
                </FadeInWhenVisible>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ Section ── */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-warm-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInWhenVisible className="text-center mb-10">
              <Badge className="bg-golden/10 text-caramel border-golden/20 mb-4">FAQ</Badge>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-chocolate-900">
                Common Questions
              </h2>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.1}>
              <Card className="bg-white border-chocolate-100 shadow-md rounded-2xl">
                <CardContent className="p-6 sm:p-8">
                  {faqs.map((faq, i) => (
                    <FAQItem key={i} question={faq.question} answer={faq.answer} />
                  ))}
                </CardContent>
              </Card>
            </FadeInWhenVisible>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
