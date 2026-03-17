"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Sparkles, ChevronLeft, ChevronRight, Plus, TrendingUp, Clock, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import type { Product } from "@/lib/data"

interface AISuggestionsBarProps {
  storeName: string
  products: Product[]
}

interface Suggestion {
  id: string
  type: "popular" | "reorder" | "personalized"
  title: string
  reason: string
  products: Product[]
}

// Generate AI suggestions based on products and simulated user history
function generateSuggestions(products: Product[]): Suggestion[] {
  const suggestions: Suggestion[] = []

  // Popular items suggestion
  const popularProducts = products.slice(0, 3)
  if (popularProducts.length > 0) {
    suggestions.push({
      id: "popular",
      type: "popular",
      title: "Trending Now",
      reason: "Most ordered this week",
      products: popularProducts,
    })
  }

  // Reorder suggestion (simulated based on product categories)
  const mainCourseItems = products.filter((p) => 
    p.category === "Main Course" || p.category === "Biryani"
  ).slice(0, 2)
  if (mainCourseItems.length > 0) {
    suggestions.push({
      id: "reorder",
      type: "reorder",
      title: "Order Again",
      reason: "Based on your history",
      products: mainCourseItems,
    })
  }

  // Personalized suggestion
  const starterItems = products.filter((p) => 
    p.category === "Starters" || p.category === "Snacks"
  ).slice(0, 2)
  if (starterItems.length > 0) {
    suggestions.push({
      id: "personalized",
      type: "personalized",
      title: "You Might Like",
      reason: "Recommended for you",
      products: starterItems,
    })
  }

  // Quick combo suggestion
  const comboProducts = [
    products.find((p) => p.category === "Main Course" || p.category === "Biryani"),
    products.find((p) => p.category === "Breads" || p.category === "Sides"),
    products.find((p) => p.category === "Drinks"),
  ].filter(Boolean) as Product[]

  if (comboProducts.length >= 2) {
    suggestions.push({
      id: "combo",
      type: "personalized",
      title: "Perfect Combo",
      reason: "Complete your meal",
      products: comboProducts,
    })
  }

  return suggestions
}

export function AISuggestionsBar({ storeName, products }: AISuggestionsBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set())
  const { addItem } = useCart()

  const suggestions = generateSuggestions(products)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  const handleAddItem = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      storeName,
    })
    setAddedProducts((prev) => new Set(prev).add(product.id))
    // Reset the added state after 2 seconds
    setTimeout(() => {
      setAddedProducts((prev) => {
        const next = new Set(prev)
        next.delete(product.id)
        return next
      })
    }, 2000)
  }

  const handleAddAll = (productsToAdd: Product[]) => {
    productsToAdd.forEach((product) => {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        storeName,
      })
    })
    productsToAdd.forEach((p) => {
      setAddedProducts((prev) => new Set(prev).add(p.id))
    })
    setTimeout(() => {
      setAddedProducts(new Set())
    }, 2000)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "popular":
        return <TrendingUp className="h-3.5 w-3.5" />
      case "reorder":
        return <Clock className="h-3.5 w-3.5" />
      default:
        return <Heart className="h-3.5 w-3.5" />
    }
  }

  if (suggestions.length === 0) return null

  return (
    <div className="border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
        {/* Header */}
        <div className="mb-2 flex items-center justify-between sm:mb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 sm:h-7 sm:w-7">
              <Sparkles className="h-3.5 w-3.5 text-primary sm:h-4 sm:w-4" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-foreground sm:text-sm">AI Picks for You</h3>
              <p className="hidden text-xs text-muted-foreground sm:block">Personalized recommendations</p>
            </div>
          </div>
          <div className="hidden gap-1 sm:flex">
            <button
              onClick={() => scroll("left")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Suggestions Carousel - Snap scroll on mobile */}
        <div
          ref={scrollRef}
          className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 scrollbar-hide sm:-mx-0 sm:gap-4 sm:px-0"
        >
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="w-64 shrink-0 snap-start rounded-2xl border border-border bg-card p-3 shadow-sm sm:w-72 sm:p-4"
            >
              {/* Suggestion Header */}
              <div className="mb-2 flex items-center justify-between sm:mb-3">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-6 sm:w-6">
                    {getTypeIcon(suggestion.type)}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground sm:text-sm">{suggestion.title}</p>
                    <p className="text-[9px] text-muted-foreground sm:text-[10px]">{suggestion.reason}</p>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="space-y-1.5 sm:space-y-2">
                {suggestion.products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-2 rounded-xl bg-muted/50 p-1.5 sm:gap-3 sm:p-2"
                  >
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg sm:h-10 sm:w-10">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-medium text-foreground sm:text-xs">{product.name}</p>
                      <p className="text-[10px] font-semibold text-primary sm:text-xs">${product.price.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => handleAddItem(product)}
                      disabled={addedProducts.has(product.id)}
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all sm:h-7 sm:w-7 ${
                        addedProducts.has(product.id)
                          ? "bg-green-500 text-white"
                          : "bg-primary/10 text-primary active:bg-primary active:text-primary-foreground sm:hover:bg-primary sm:hover:text-primary-foreground"
                      }`}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {addedProducts.has(product.id) ? (
                        <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {/* Add All Button */}
              <Button
                size="sm"
                variant="outline"
                className="mt-2 w-full gap-1.5 text-[10px] sm:mt-3 sm:text-xs"
                onClick={() => handleAddAll(suggestion.products)}
              >
                <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Add All (${suggestion.products.reduce((sum, p) => sum + p.price, 0).toFixed(2)})
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
