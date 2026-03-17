"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Star, Clock, Search, Filter, Store as StoreIcon } from "lucide-react"
import { stores } from "@/lib/data"

const filters = ["All", "Restaurant", "Grocery"]

export function StoresListing() {
  const [search, setSearch] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = stores.filter((store) => {
    const matchesSearch =
      store.name.toLowerCase().includes(search.toLowerCase()) ||
      store.cuisine.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      activeFilter === "All" ||
      store.type === activeFilter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <StoreIcon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            All Stores
          </h1>
          <p className="text-sm text-muted-foreground">
            {stores.length} restaurants and grocery stores near you
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search stores or cuisines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Store Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((store) => (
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
              {store.featured && (
                <div className="absolute right-3 top-3">
                  <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                    Featured
                  </span>
                </div>
              )}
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
                  {store.deliveryFee === 0
                    ? "Free delivery"
                    : `$${store.deliveryFee.toFixed(2)} delivery`}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 flex flex-col items-center justify-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <StoreIcon className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="mt-4 text-base font-medium text-foreground">No stores found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter
          </p>
        </div>
      )}
    </div>
  )
}
