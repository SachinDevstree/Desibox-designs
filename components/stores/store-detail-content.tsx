"use client"

import { useState, useMemo, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Star,
  Clock,
  MapPin,
  ArrowLeft,
  Search,
  Plus,
  Minus,
  Flame,
  Truck,
  ChevronRight,
  Sparkles,
  Zap,
  X,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { StoreMealPlanner } from "@/components/stores/store-meal-planner"
import { AISuggestionsBar } from "@/components/stores/ai-suggestions-bar"
import { type Store, type Product, getProductSections, getCategoriesFromProducts } from "@/lib/data"

interface StoreDetailContentProps {
  store: Store
  products: Product[]
}

export function StoreDetailContent({ store, products }: StoreDetailContentProps) {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { addItem, items, updateQuantity, removeItem } = useCart()
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const sections = useMemo(() => getProductSections(products), [products])
  const categories = useMemo(() => getCategoriesFromProducts(products), [products])

  const productsByCategory = useMemo(() => {
    const grouped: Record<string, Product[]> = {}
    products.forEach((p) => {
      if (!grouped[p.category]) grouped[p.category] = []
      grouped[p.category].push(p)
    })
    return grouped
  }, [products])

  const filteredProducts = useMemo(() => {
    if (!search && !activeCategory) return null
    return products.filter((product) => {
      const matchesSearch = !search || product.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = !activeCategory || product.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [products, search, activeCategory])

  const getCartQuantity = (productId: string) => {
    const item = items.find((i) => i.id === productId)
    return item?.quantity || 0
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setActiveCategory(null)
    setSearch("")
    setSidebarOpen(false)
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const scrollToCategory = (category: string) => {
    setActiveCategory(category)
    setActiveSection(null)
    setSearch("")
    setSidebarOpen(false)
    sectionRefs.current[`cat-${category}`]?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const getSectionIcon = (icon: string) => {
    switch (icon) {
      case "sparkles": return <Sparkles className="h-4 w-4" />
      case "star": return <Star className="h-4 w-4" />
      case "flame": return <Flame className="h-4 w-4" />
      case "zap": return <Zap className="h-4 w-4" />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Compact Header */}
      <div className="sticky top-0 z-30 border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2 sm:gap-4 sm:px-4 sm:py-3 lg:px-6">
          <Link
            href="/stores"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:h-10 sm:w-10"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl sm:h-12 sm:w-12">
              <Image src={store.image} alt={store.name} fill className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-bold text-foreground sm:text-base" style={{ fontFamily: "var(--font-heading)" }}>
                {store.name}
              </h1>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground sm:gap-3 sm:text-xs">
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-primary text-primary" />
                  {store.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {store.deliveryTime}
                </span>
                <span className="hidden items-center gap-1 sm:flex">
                  <Truck className="h-3 w-3" />
                  ${store.deliveryFee.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative hidden w-64 lg:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setActiveCategory(null); setActiveSection(null) }}
              className="w-full rounded-full border border-border bg-muted/50 py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <StoreMealPlanner storeName={store.name} products={products} />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Search */}
        <div className="border-t border-border px-3 py-2 lg:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setActiveCategory(null); setActiveSection(null) }}
              className="w-full rounded-full border border-border bg-muted/50 py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* AI Suggestions */}
      <AISuggestionsBar storeName={store.name} products={products} />

      {/* Main Layout */}
      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="sticky top-[120px] hidden h-[calc(100vh-120px)] w-56 shrink-0 overflow-y-auto border-r border-border bg-card p-4 lg:block xl:w-64">
          <SidebarContent
            sections={sections}
            categories={categories}
            activeSection={activeSection}
            activeCategory={activeCategory}
            onSectionClick={scrollToSection}
            onCategoryClick={scrollToCategory}
            getSectionIcon={getSectionIcon}
          />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <aside className="absolute bottom-0 left-0 top-0 w-72 overflow-y-auto bg-card p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">Menu</h2>
                <button onClick={() => setSidebarOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SidebarContent
                sections={sections}
                categories={categories}
                activeSection={activeSection}
                activeCategory={activeCategory}
                onSectionClick={scrollToSection}
                onCategoryClick={scrollToCategory}
                getSectionIcon={getSectionIcon}
              />
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6">
          {/* Search/Filter Results */}
          {filteredProducts !== null ? (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">
                  {search ? `Search: "${search}"` : activeCategory}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setActiveCategory(null) }}>
                  Clear
                </Button>
              </div>
              {filteredProducts.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      storeName={store.name}
                      quantity={getCartQuantity(product.id)}
                      onAdd={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, storeName: store.name })}
                      onIncrement={() => updateQuantity(product.id, getCartQuantity(product.id) + 1)}
                      onDecrement={() => { const qty = getCartQuantity(product.id); if (qty <= 1) removeItem(product.id); else updateQuantity(product.id, qty - 1) }}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState message="No products found" />
              )}
            </div>
          ) : (
            <>
              {/* Section Carousels */}
              {sections.map((section) => (
                <div
                  key={section.id}
                  ref={(el) => { sectionRefs.current[section.id] = el }}
                  className="mb-8 scroll-mt-36"
                >
                  <SectionHeader title={section.title} icon={getSectionIcon(section.icon)} onViewAll={() => scrollToSection(section.id)} />
                  <div className="mt-3 flex gap-3 overflow-x-auto pb-2 scrollbar-hide sm:mt-4">
                    {section.products.map((product) => (
                      <div key={product.id} className="w-44 shrink-0 sm:w-52">
                        <ProductCard
                          product={product}
                          storeName={store.name}
                          quantity={getCartQuantity(product.id)}
                          onAdd={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, storeName: store.name })}
                          onIncrement={() => updateQuantity(product.id, getCartQuantity(product.id) + 1)}
                          onDecrement={() => { const qty = getCartQuantity(product.id); if (qty <= 1) removeItem(product.id); else updateQuantity(product.id, qty - 1) }}
                          compact
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Category Sections */}
              {categories.map((category) => (
                <div
                  key={category}
                  ref={(el) => { sectionRefs.current[`cat-${category}`] = el }}
                  className="mb-8 scroll-mt-36"
                >
                  <SectionHeader title={category} count={productsByCategory[category]?.length} />
                  <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 xl:grid-cols-3">
                    {productsByCategory[category]?.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        storeName={store.name}
                        quantity={getCartQuantity(product.id)}
                        onAdd={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, storeName: store.name })}
                        onIncrement={() => updateQuantity(product.id, getCartQuantity(product.id) + 1)}
                        onDecrement={() => { const qty = getCartQuantity(product.id); if (qty <= 1) removeItem(product.id); else updateQuantity(product.id, qty - 1) }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

// Sidebar Content Component
function SidebarContent({
  sections,
  categories,
  activeSection,
  activeCategory,
  onSectionClick,
  onCategoryClick,
  getSectionIcon,
}: {
  sections: { id: string; title: string; icon: string }[]
  categories: string[]
  activeSection: string | null
  activeCategory: string | null
  onSectionClick: (id: string) => void
  onCategoryClick: (category: string) => void
  getSectionIcon: (icon: string) => React.ReactNode
}) {
  return (
    <nav className="space-y-6">
      {/* Featured Sections */}
      {sections.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Highlights</h3>
          <ul className="space-y-1">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => onSectionClick(section.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span className={activeSection === section.id ? "text-primary-foreground" : "text-primary"}>
                    {getSectionIcon(section.icon)}
                  </span>
                  {section.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Categories */}
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Categories</h3>
        <ul className="space-y-1">
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => onCategoryClick(category)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {category}
                <ChevronRight className="h-4 w-4 opacity-50" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

// Section Header Component
function SectionHeader({ title, icon, count, onViewAll }: { title: string; icon?: React.ReactNode; count?: number; onViewAll?: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon && <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-8 sm:w-8">{icon}</span>}
        <h2 className="text-base font-bold text-foreground sm:text-lg" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>
        {count !== undefined && <span className="text-xs text-muted-foreground">({count})</span>}
      </div>
      {onViewAll && (
        <button onClick={onViewAll} className="flex items-center gap-1 text-xs font-medium text-primary hover:underline sm:text-sm">
          View All <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

// Empty State Component
function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <Search className="h-7 w-7 text-muted-foreground" />
      </div>
      <p className="mt-4 text-base font-medium text-foreground">{message}</p>
      <p className="mt-1 text-sm text-muted-foreground">Try a different search term or category</p>
    </div>
  )
}

// Product Card Component
interface ProductCardProps {
  product: Product
  storeName: string
  quantity: number
  onAdd: () => void
  onIncrement: () => void
  onDecrement: () => void
  compact?: boolean
}

function ProductCard({ product, quantity, onAdd, onIncrement, onDecrement, compact }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const badgeStyles: Record<string, string> = {
    festive: "bg-amber-500 text-white",
    featured: "bg-primary text-primary-foreground",
    popular: "bg-orange-500 text-white",
    new: "bg-emerald-500 text-white",
  }

  if (compact) {
    return (
      <div className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md">
        <div className="relative aspect-square overflow-hidden">
          {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-muted" />}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-300 group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImageLoaded(true)}
          />
          {product.badge && (
            <span className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeStyles[product.badge]}`}>
              {product.badge === "new" ? "New" : product.badge === "popular" ? "Popular" : product.badge === "festive" ? "Festive" : "Featured"}
            </span>
          )}
          {product.discount && (
            <span className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">
              -{product.discount}%
            </span>
          )}
        </div>
        <div className="p-2.5 sm:p-3">
          <h3 className="truncate text-xs font-semibold text-foreground sm:text-sm">{product.name}</h3>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-bold text-foreground sm:text-base">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-[10px] text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            {quantity === 0 ? (
              <button
                onClick={onAdd}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button onClick={onDecrement} className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-foreground">
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-5 text-center text-xs font-bold">{quantity}</span>
                <button onClick={onIncrement} className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group flex gap-3 rounded-xl border border-border bg-card p-2.5 transition-all hover:shadow-md sm:gap-4 sm:rounded-2xl sm:p-3">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg sm:h-28 sm:w-28">
        {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-muted" />}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-300 group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
        />
        {product.badge && (
          <span className={`absolute left-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold sm:text-[10px] ${badgeStyles[product.badge]}`}>
            {product.badge === "new" ? "New" : product.badge === "popular" ? "Popular" : product.badge === "festive" ? "Festive" : "Featured"}
          </span>
        )}
        {product.calories && (
          <div className="absolute bottom-1 left-1 flex items-center gap-0.5 rounded-full bg-foreground/70 px-1.5 py-0.5 text-[9px] font-medium text-card backdrop-blur-sm">
            <Flame className="h-2.5 w-2.5" />
            {product.calories}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <p className="text-[10px] font-medium text-primary sm:text-xs">{product.category}</p>
          <h3 className="mt-0.5 truncate text-sm font-semibold text-foreground">{product.name}</h3>
          {product.description && (
            <p className="mt-0.5 line-clamp-2 text-[10px] text-muted-foreground sm:text-xs">{product.description}</p>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold text-foreground sm:text-base">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-[10px] text-muted-foreground line-through sm:text-xs">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          {quantity === 0 ? (
            <Button size="sm" onClick={onAdd} className="h-7 gap-1 rounded-lg px-2.5 text-xs sm:h-8 sm:px-3">
              <Plus className="h-3.5 w-3.5" />
              Add
            </Button>
          ) : (
            <div className="flex items-center gap-1">
              <button onClick={onDecrement} className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-foreground sm:h-8 sm:w-8">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-5 text-center text-sm font-bold">{quantity}</span>
              <button onClick={onIncrement} className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:h-8 sm:w-8">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
