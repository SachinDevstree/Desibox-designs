import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CalendarDays, Mic, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    title: "AI Meal Planner",
    description: "Get personalized weekly meal plans based on your calorie goals. Buy all ingredients with one click.",
    icon: CalendarDays,
    href: "/meal-planner",
    image: "/images/meal-planner.jpg",
    tag: "Plan Smart",
  },
  {
    title: "Voice Order",
    description: "Browse any store and place orders using just your voice. Ask for recipes and buy ingredients instantly.",
    icon: Mic,
    href: "/voice-order",
    image: "/images/voice-order.jpg",
    tag: "Hands Free",
  },
  {
    title: "Snap & Cook",
    description: "Upload a food photo and get the recipe with ingredients. See calories and buy everything in one click.",
    icon: Camera,
    href: "/photo-recipe",
    image: "/images/photo-recipe.jpg",
    tag: "Photo Magic",
  },
]

export function AiFeaturesSection() {
  return (
    <section className="bg-foreground py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Powered by AI
          </span>
          <h2
            className="mt-4 text-3xl font-bold text-background md:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="text-balance">Three ways AI makes ordering smarter</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-background/60">
            Desibox uses AI to help you plan meals, order by voice, and discover recipes from photos.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group relative overflow-hidden rounded-2xl border border-background/10 bg-background/5 transition-all hover:border-primary/40 hover:bg-background/10"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                    {feature.tag}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-background">{feature.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-background/60">{feature.description}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                  Try it now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
