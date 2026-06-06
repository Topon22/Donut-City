"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, Users, CheckCircle2 } from "lucide-react";

interface BookingFormProps {
  service?: string;
}

export function BookingForm({ service = "General" }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    serviceType: service,
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <Card className="bg-white border-chocolate-100 shadow-xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 sm:p-10 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </motion.div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-chocolate-900 mb-2">
              Booking Confirmed!
            </h3>
            <p className="text-chocolate-600 text-sm">
              Thank you! We&apos;ll get back to you shortly to confirm your reservation.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card className="bg-white border-chocolate-100 shadow-xl rounded-2xl overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-golden via-caramel to-warm-400" />
      <CardContent className="p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <CalendarDays className="w-5 h-5 text-caramel" />
          <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-chocolate-900">
            Reserve Your Spot
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-chocolate-700 text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-chocolate-700 text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-chocolate-700 text-sm font-medium">
                Phone
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(714) 555-1234"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="guests" className="text-chocolate-700 text-sm font-medium">
                Guests
              </Label>
              <Select
                value={formData.guests}
                onValueChange={(val) => setFormData({ ...formData, guests: val })}
              >
                <SelectTrigger className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {["1", "2", "3-4", "5-10", "10+"].map((n) => (
                    <SelectItem key={n} value={n}>
                      <span className="flex items-center gap-2">
                        <Users className="w-3 h-3" /> {n} {n === "1" ? "Guest" : "Guests"}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-chocolate-700 text-sm font-medium">
                Preferred Date
              </Label>
              <Input
                id="date"
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-chocolate-700 text-sm font-medium">
                Preferred Time
              </Label>
              <Select
                value={formData.time}
                onValueChange={(val) => setFormData({ ...formData, time: val })}
              >
                <SelectTrigger className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "6:00 AM",
                    "7:00 AM",
                    "8:00 AM",
                    "9:00 AM",
                    "10:00 AM",
                    "11:00 AM",
                    "12:00 PM",
                    "1:00 PM",
                  ].map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service" className="text-chocolate-700 text-sm font-medium">
              Service Type
            </Label>
            <Select
              value={formData.serviceType}
              onValueChange={(val) => setFormData({ ...formData, serviceType: val })}
            >
              <SelectTrigger className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50">
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent>
                {["Donuts", "Pastries", "Beverages", "Breakfast", "Catering", "General"].map(
                  (s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-chocolate-700 text-sm font-medium">
              Special Requests
            </Label>
            <Textarea
              id="notes"
              placeholder="Any dietary requirements, special occasions, etc."
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="border-chocolate-200 focus:border-caramel focus:ring-caramel/20 bg-cream/50 resize-none"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-caramel hover:bg-chocolate-700 text-white rounded-full py-3 text-base font-semibold shadow-lg shadow-caramel/20 transition-all duration-300"
          >
            Confirm Reservation
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
