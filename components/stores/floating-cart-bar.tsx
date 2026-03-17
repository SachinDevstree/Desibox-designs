"use client"

import { useState } from "react"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { CartSheet } from "@/components/cart-sheet"

export function FloatingCartBar() {
  const { totalItems, totalPrice } = useCart()
  const [cartOpen, setCartOpen] = useState(false)

  if (totalItems === 0) return null

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:p-4 sm:pb-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 sm:h-10 sm:w-10">
              <ShoppingCart className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
              <p className="text-[10px] text-muted-foreground sm:text-xs">
                ${totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
          <Button
            onClick={() => setCartOpen(true)}
            className="shrink-0 gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:gap-2 sm:px-6"
          >
            <span className="hidden xs:inline">View</span> Cart
            <span className="hidden rounded-md bg-primary-foreground/20 px-2 py-0.5 text-xs sm:inline">
              ${totalPrice.toFixed(2)}
            </span>
          </Button>
        </div>
      </div>
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </>
  )
}
