import { Search, ShoppingCart, Truck, Check } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Browse & Discover",
    description: "Explore restaurants and grocery stores near you, or use AI to find exactly what you need.",
  },
  {
    icon: ShoppingCart,
    title: "Add to Cart",
    description: "Pick individual items or let AI add all ingredients for a recipe with one click.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Track your order in real-time as it arrives at your door in minutes.",
  },
  {
    icon: Check,
    title: "Enjoy",
    description: "Savor your meal, try new recipes, and let Desibox handle the rest.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="text-center">
          <h2
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            How Desibox Works
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            From browse to bite in just a few steps
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="absolute -left-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                {index + 1}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
