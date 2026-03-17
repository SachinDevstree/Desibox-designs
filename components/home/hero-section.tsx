"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, Clock, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-food.jpg"
          alt="Delicious food spread"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-6 lg:py-28">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AI-Powered Delivery
          </div>

          <h1
            className="text-4xl font-bold leading-tight tracking-tight text-background md:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="text-balance">Your favorite food & groceries, delivered</span>{" "}
            <span className="text-primary">instantly</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-background/70 md:text-lg">
            Plan meals with AI, order by voice, or snap a photo to cook. Desibox brings the smartest way to order food and groceries.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/stores">
                Order Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-background/20 bg-transparent text-background hover:bg-background/10 hover:text-background">
              <Link href="/meal-planner">
                Try Meal Planner
              </Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { icon: Clock, text: "25 min avg delivery" },
              { icon: Truck, text: "Free delivery on $25+" },
              { icon: Sparkles, text: "3 AI features" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-background/60">
                <Icon className="h-4 w-4 text-primary" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
