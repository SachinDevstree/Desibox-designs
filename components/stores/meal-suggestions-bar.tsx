"use client"

import { useState } from "react"
import { Sparkles, ChevronDown, ChevronUp, ShoppingCart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart, type CartItem } from "@/components/cart-provider"

interface MealSuggestion {
  name: string
  matchedItems: string[]
  missingItems: { name: string; price: number }[]
  totalCalories: number
}

function getMealSuggestions(cartItems: CartItem[]): MealSuggestion[] {
  const itemNames = cartItems.map((i) => i.name.toLowerCase())
  const suggestions: MealSuggestion[] = []

  // Butter Chicken Combo
  const hasButterChicken = itemNames.some((n) => n.includes("butter chicken"))
  const hasNaan = itemNames.some((n) => n.includes("naan"))
  const hasRice = itemNames.some((n) => n.includes("rice"))
  const hasLassi = itemNames.some((n) => n.includes("lassi"))

  if (hasButterChicken || hasNaan) {
    const matched: string[] = []
    const missing: { name: string; price: number }[] = []
    if (hasButterChicken) matched.push("Butter Chicken")
    else missing.push({ name: "Butter Chicken", price: 15.99 })
    if (hasNaan) matched.push("Garlic Naan")
    else missing.push({ name: "Garlic Naan", price: 3.49 })
    if (hasLassi) matched.push("Mango Lassi")
    else missing.push({ name: "Mango Lassi", price: 4.99 })
    suggestions.push({
      name: "Classic Butter Chicken Meal",
      matchedItems: matched,
      missingItems: missing,
      totalCalories: 930,
    })
  }

  // Biryani Combo
  const hasBiryani = itemNames.some((n) => n.includes("biryani"))
  const hasRaita = itemNames.some((n) => n.includes("raita"))

  if (hasBiryani || hasRaita) {
    const matched: string[] = []
    const missing: { name: string; price: number }[] = []
    if (hasBiryani) matched.push("Biryani")
    else missing.push({ name: "Chicken Biryani", price: 16.99 })
    if (hasRaita) matched.push("Raita")
    else missing.push({ name: "Raita", price: 3.99 })
    if (hasLassi) matched.push("Mango Lassi")
    else missing.push({ name: "Mango Lassi", price: 4.99 })
    suggestions.push({
      name: "Hyderabadi Biryani Feast",
      matchedItems: matched,
      missingItems: missing,
      totalCalories: 890,
    })
  }

  // Paneer Meal
  const hasPaneer = itemNames.some((n) => n.includes("paneer"))
  const hasDal = itemNames.some((n) => n.includes("dal"))

  if (hasPaneer || hasDal) {
    const matched: string[] = []
    const missing: { name: string; price: number }[] = []
    if (hasPaneer) matched.push("Paneer Tikka")
    else missing.push({ name: "Paneer Tikka", price: 13.99 })
    if (hasDal) matched.push("Dal Makhani")
    else missing.push({ name: "Dal Makhani", price: 12.99 })
    if (hasNaan) matched.push("Garlic Naan")
    else missing.push({ name: "Garlic Naan", price: 3.49 })
    suggestions.push({
      name: "Vegetarian Delight Platter",
      matchedItems: matched,
      missingItems: missing,
      totalCalories: 960,
    })
  }

  // Grocery cooking combo
  const hasSpice = itemNames.some((n) => n.includes("masala") || n.includes("turmeric"))
  const hasGhee = itemNames.some((n) => n.includes("ghee"))
  const hasFlour = itemNames.some((n) => n.includes("flour") || n.includes("chickpea"))

  if (hasSpice || hasGhee || hasRice) {
    const matched: string[] = []
    const missing: { name: string; price: number }[] = []
    if (hasSpice) matched.push("Spices")
    else missing.push({ name: "Garam Masala", price: 5.49 })
    if (hasRice) matched.push("Basmati Rice")
    else missing.push({ name: "Basmati Rice (5 lb)", price: 8.99 })
    if (hasGhee) matched.push("Ghee")
    else missing.push({ name: "Ghee (32 oz)", price: 12.99 })
    suggestions.push({
      name: "Home-Style Biryani Kit",
      matchedItems: matched,
      missingItems: missing,
      totalCalories: 580,
    })
  }

  return suggestions
}

export function MealSuggestionsBar() {
  const { items } = useCart()
  const [expanded, setExpanded] = useState(false)

  const suggestions = getMealSuggestions(items)

  if (items.length === 0 || suggestions.length === 0) return null

  return (
    <div className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between py-3"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              AI Meal Suggestions
            </span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {suggestions.length} {suggestions.length === 1 ? "meal" : "meals"} possible
            </span>
          </div>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {expanded && (
          <div className="grid gap-3 pb-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((suggestion) => (
              <SuggestionCard key={suggestion.name} suggestion={suggestion} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SuggestionCard({ suggestion }: { suggestion: MealSuggestion }) {
  const { addItem } = useCart()

  const addMissing = () => {
    suggestion.missingItems.forEach((item) => {
      addItem({
        id: `suggested-${item.name.toLowerCase().replace(/\s/g, "-")}`,
        name: item.name,
        price: item.price,
        storeName: "Suggested",
      })
    })
  }

  const missingTotal = suggestion.missingItems.reduce((sum, i) => sum + i.price, 0)

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between">
        <h4 className="text-sm font-semibold text-foreground">{suggestion.name}</h4>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          ~{suggestion.totalCalories} cal
        </span>
      </div>

      {/* Matched Items */}
      {suggestion.matchedItems.length > 0 && (
        <div className="mt-2">
          <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            In your cart
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {suggestion.matchedItems.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1 rounded-md bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-700 dark:text-green-400"
              >
                <ShoppingCart className="h-3 w-3" />
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Items */}
      {suggestion.missingItems.length > 0 && (
        <div className="mt-2">
          <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Add to complete
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {suggestion.missingItems.map((item) => (
              <span
                key={item.name}
                className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
              >
                {item.name} (${item.price.toFixed(2)})
              </span>
            ))}
          </div>
          <Button
            size="sm"
            onClick={addMissing}
            className="mt-3 h-8 w-full gap-1.5 rounded-lg bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Missing Items (+${missingTotal.toFixed(2)})
          </Button>
        </div>
      )}

      {suggestion.missingItems.length === 0 && (
        <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-medium text-green-700 dark:text-green-400">
          <ShoppingCart className="h-3.5 w-3.5" />
          Complete meal in your cart
        </div>
      )}
    </div>
  )
}
