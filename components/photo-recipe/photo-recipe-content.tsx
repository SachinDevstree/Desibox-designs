"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Camera, Upload, Flame, Clock, Users, ShoppingCart, Sparkles, X, ChefHat, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"

interface RecipeResult {
  name: string
  calories: number
  prepTime: string
  servings: number
  description: string
  steps: string[]
  ingredients: { name: string; price: number; id: string }[]
}

const sampleRecipe: RecipeResult = {
  name: "Butter Chicken (Murgh Makhani)",
  calories: 490,
  prepTime: "45 min",
  servings: 4,
  description: "A rich and creamy North Indian curry made with tender chicken pieces simmered in a spiced tomato-butter sauce. One of India's most beloved dishes worldwide.",
  steps: [
    "Marinate chicken in yogurt, lemon juice, and spices for 30 minutes",
    "Grill or pan-fry the chicken until charred and cooked through",
    "In a separate pan, melt butter and saute onions, garlic, and ginger",
    "Add tomato puree, cream, and spices. Simmer for 15 minutes",
    "Add the grilled chicken to the sauce and cook for 10 more minutes",
    "Garnish with cream, butter, and fresh cilantro. Serve with naan or rice",
  ],
  ingredients: [
    { name: "Chicken Breast (1 lb)", price: 7.99, id: "pr-1" },
    { name: "Butter (4 oz)", price: 3.49, id: "pr-2" },
    { name: "Heavy Cream (8 oz)", price: 2.99, id: "pr-3" },
    { name: "Tomato Puree", price: 1.99, id: "pr-4" },
    { name: "Yogurt (8 oz)", price: 2.99, id: "pr-5" },
    { name: "Garam Masala", price: 5.49, id: "pr-6" },
    { name: "Kashmiri Red Chili", price: 3.99, id: "pr-7" },
    { name: "Ginger-Garlic Paste", price: 2.49, id: "pr-8" },
    { name: "Basmati Rice (2 lb)", price: 4.99, id: "pr-9" },
    { name: "Naan Bread (4pc)", price: 4.99, id: "pr-10" },
  ],
}

export function PhotoRecipeContent() {
  const [preview, setPreview] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [recipe, setRecipe] = useState<RecipeResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { addItem } = useCart()

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
      setRecipe(null)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) handleFile(file)
  }

  const handleAnalyze = () => {
    setAnalyzing(true)
    setTimeout(() => {
      setRecipe(sampleRecipe)
      setAnalyzing(false)
    }, 2000)
  }

  const handleBuyAll = () => {
    if (!recipe) return
    recipe.ingredients.forEach((item) => {
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        storeName: "Spice Bazaar",
        image: "/images/meal-planner.jpg",
      })
    })
  }

  const handleReset = () => {
    setPreview(null)
    setRecipe(null)
    setAnalyzing(false)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <Camera className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Snap & Cook
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload a food photo to get the recipe and ingredients
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Upload Area */}
        <div>
          {!preview ? (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex min-h-[350px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card transition-colors hover:border-primary/40 hover:bg-primary/5"
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Upload food photo"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Upload className="h-7 w-7 text-primary" />
              </div>
              <p className="mt-4 text-base font-semibold text-foreground">
                Drop your food photo here
              </p>
              <p className="mt-1 text-sm text-muted-foreground">or click to browse</p>
              <p className="mt-4 text-xs text-muted-foreground">
                Supports JPG, PNG, WebP up to 10MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFile(file)
                }}
              />
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <div className="relative aspect-[4/3]">
                <img
                  src={preview}
                  alt="Uploaded food"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex gap-2 p-4">
                {!recipe && (
                  <Button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Identify & Get Recipe
                      </>
                    )}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleReset}
                  aria-label="Remove photo"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Demo button */}
          {!preview && (
            <button
              onClick={() => {
                setPreview("/images/hero-food.jpg")
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card p-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
            >
              <Camera className="h-4 w-4 text-primary" />
              Try with a sample photo
            </button>
          )}
        </div>

        {/* Recipe Result */}
        <div>
          {recipe ? (
            <div className="rounded-2xl border border-border bg-card">
              {/* Recipe Header */}
              <div className="border-b border-border p-5">
                <div className="flex items-center gap-2">
                  <ChefHat className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium text-primary">AI Identified</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  {recipe.name}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {recipe.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5">
                    <Flame className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">{recipe.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {recipe.prepTime}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {recipe.servings} servings
                  </div>
                </div>
              </div>

              {/* Steps */}
              <div className="border-b border-border p-5">
                <h3 className="text-sm font-semibold text-foreground">Steps</h3>
                <ol className="mt-3 flex flex-col gap-3">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Ingredients */}
              <div className="p-5">
                <h3 className="text-sm font-semibold text-foreground">Ingredients</h3>
                <div className="mt-3 flex flex-col gap-2">
                  {recipe.ingredients.map((ingredient) => (
                    <div
                      key={ingredient.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2"
                    >
                      <span className="text-sm text-foreground">{ingredient.name}</span>
                      <span className="text-sm font-medium text-foreground">
                        ${ingredient.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-border pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Total</span>
                    <span className="text-lg font-bold text-foreground">
                      ${recipe.ingredients.reduce((s, i) => s + i.price, 0).toFixed(2)}
                    </span>
                  </div>
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                    onClick={handleBuyAll}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Buy All Ingredients
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                <ChefHat className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                Upload a food photo
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Our AI will identify the dish, show you the recipe with step-by-step instructions, estimate calories, and let you buy all ingredients instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
