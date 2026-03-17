import Link from "next/link"
import Image from "next/image"
import { Star, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { stores } from "@/lib/data"

export function FeaturedStores() {
  const featured = stores.filter((s) => s.featured)

  return (
    <section className="bg-background py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Popular Near You
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Restaurants and stores with fastest delivery</p>
          </div>
          <Button asChild variant="ghost" className="hidden text-primary hover:text-primary/80 md:flex">
            <Link href="/stores">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((store) => (
            <Link
              key={store.id}
              href={`/stores/${store.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3">
                  <span className="rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                    {store.type === "restaurant" ? "Restaurant" : "Grocery"}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-foreground">{store.name}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{store.cuisine}</p>
                <div className="mt-3 flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    {store.rating}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {store.deliveryTime}
                  </span>
                  <span className="text-muted-foreground">
                    {store.deliveryFee === 0 ? "Free delivery" : `$${store.deliveryFee.toFixed(2)} delivery`}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Button asChild variant="outline">
            <Link href="/stores">
              View All Stores <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
