"use client"

import { useState, useMemo } from "react"
import {
  CalendarDays,
  Flame,
  ShoppingCart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Utensils,
  Leaf,
  Fish,
  Beef,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { useCart } from "@/components/cart-provider"
import type { Product } from "@/lib/data"

// Cuisine types
const cuisineTypes = [
  { id: "indian", name: "Indian", flag: "🇮🇳" },
  { id: "italian", name: "Italian", flag: "🇮🇹" },
  { id: "french", name: "French", flag: "🇫🇷" },
  { id: "american", name: "American", flag: "🇺🇸" },
  { id: "mexican", name: "Mexican", flag: "🇲🇽" },
  { id: "chinese", name: "Chinese", flag: "🇨🇳" },
  { id: "japanese", name: "Japanese", flag: "🇯🇵" },
  { id: "thai", name: "Thai", flag: "🇹🇭" },
  { id: "mediterranean", name: "Mediterranean", flag: "🇬🇷" },
  { id: "middle-eastern", name: "Middle Eastern", flag: "🇱🇧" },
]

// Meal types with diet preferences
const mealTypes = [
  { id: "vegetarian", name: "Vegetarian", icon: Leaf, color: "text-green-600" },
  { id: "vegan", name: "Vegan", icon: Leaf, color: "text-emerald-600" },
  { id: "balanced", name: "Balanced Diet", icon: Utensils, color: "text-blue-600" },
]

const meatTypes = [
  { id: "chicken", name: "Chicken" },
  { id: "beef", name: "Beef" },
  { id: "mutton", name: "Mutton" },
  { id: "fish", name: "Fish" },
  { id: "pork", name: "Pork" },
]

// Sample meal plans based on cuisine and diet
const mealPlanTemplates: Record<string, Record<string, { day: string; meals: { type: string; name: string; calories: number }[] }[]>> = {
  indian: {
    vegetarian: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Poha with Vegetables", calories: 280 },
        { type: "Lunch", name: "Paneer Butter Masala with Roti", calories: 520 },
        { type: "Dinner", name: "Dal Tadka with Rice", calories: 450 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Idli Sambar", calories: 320 },
        { type: "Lunch", name: "Palak Paneer with Naan", calories: 540 },
        { type: "Dinner", name: "Mixed Vegetable Curry", calories: 380 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Upma", calories: 260 },
        { type: "Lunch", name: "Chole Bhature", calories: 620 },
        { type: "Dinner", name: "Vegetable Biryani", calories: 480 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Paratha with Curd", calories: 340 },
        { type: "Lunch", name: "Rajma Chawal", calories: 490 },
        { type: "Dinner", name: "Malai Kofta", calories: 550 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Dosa with Chutney", calories: 300 },
        { type: "Lunch", name: "Paneer Tikka Wrap", calories: 450 },
        { type: "Dinner", name: "Aloo Gobi with Roti", calories: 420 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "Puri Bhaji", calories: 380 },
        { type: "Lunch", name: "Vegetable Pulao", calories: 420 },
        { type: "Dinner", name: "Kadhi Pakora with Rice", calories: 480 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Chole Kulche", calories: 450 },
        { type: "Lunch", name: "Paneer Biryani", calories: 580 },
        { type: "Dinner", name: "Mixed Dal with Jeera Rice", calories: 440 },
      ]},
    ],
    balanced: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Oats with Fruits", calories: 280 },
        { type: "Lunch", name: "Butter Chicken with Naan", calories: 620 },
        { type: "Dinner", name: "Grilled Fish with Salad", calories: 380 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Egg Bhurji with Toast", calories: 320 },
        { type: "Lunch", name: "Chicken Biryani", calories: 580 },
        { type: "Dinner", name: "Dal Makhani with Roti", calories: 450 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Smoothie Bowl", calories: 300 },
        { type: "Lunch", name: "Mutton Curry with Rice", calories: 650 },
        { type: "Dinner", name: "Tandoori Chicken Salad", calories: 380 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Paratha with Omelette", calories: 420 },
        { type: "Lunch", name: "Fish Curry with Rice", calories: 520 },
        { type: "Dinner", name: "Paneer Tikka with Veggies", calories: 400 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Idli with Sambar", calories: 280 },
        { type: "Lunch", name: "Keema Pav", calories: 550 },
        { type: "Dinner", name: "Mixed Vegetable Soup", calories: 220 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "French Toast", calories: 350 },
        { type: "Lunch", name: "Hyderabadi Biryani", calories: 620 },
        { type: "Dinner", name: "Grilled Chicken Wrap", calories: 420 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Pancakes with Honey", calories: 380 },
        { type: "Lunch", name: "Lamb Rogan Josh", calories: 580 },
        { type: "Dinner", name: "Light Khichdi", calories: 350 },
      ]},
    ],
    vegan: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Coconut Poha", calories: 280 },
        { type: "Lunch", name: "Chana Masala with Rice", calories: 480 },
        { type: "Dinner", name: "Vegetable Korma", calories: 420 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Idli with Coconut Chutney", calories: 300 },
        { type: "Lunch", name: "Tofu Tikka Masala", calories: 450 },
        { type: "Dinner", name: "Dal Fry with Roti", calories: 400 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Vegan Upma", calories: 260 },
        { type: "Lunch", name: "Mushroom Biryani", calories: 520 },
        { type: "Dinner", name: "Baingan Bharta", calories: 350 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Fruit Smoothie Bowl", calories: 320 },
        { type: "Lunch", name: "Sambar Rice", calories: 450 },
        { type: "Dinner", name: "Aloo Matar with Roti", calories: 420 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Vegan Dosa", calories: 280 },
        { type: "Lunch", name: "Tofu Curry with Naan", calories: 480 },
        { type: "Dinner", name: "Mixed Vegetable Stir Fry", calories: 320 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "Besan Chilla", calories: 300 },
        { type: "Lunch", name: "Vegetable Pulao", calories: 440 },
        { type: "Dinner", name: "Palak Dal", calories: 380 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Masala Dosa", calories: 340 },
        { type: "Lunch", name: "Vegan Thali", calories: 550 },
        { type: "Dinner", name: "Lauki Kofta Curry", calories: 400 },
      ]},
    ],
  },
  italian: {
    vegetarian: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Caprese Toast", calories: 320 },
        { type: "Lunch", name: "Margherita Pizza", calories: 580 },
        { type: "Dinner", name: "Pasta Primavera", calories: 450 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Italian Frittata", calories: 340 },
        { type: "Lunch", name: "Eggplant Parmigiana", calories: 520 },
        { type: "Dinner", name: "Minestrone Soup", calories: 280 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Ricotta Toast with Honey", calories: 300 },
        { type: "Lunch", name: "Mushroom Risotto", calories: 540 },
        { type: "Dinner", name: "Caprese Salad", calories: 320 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Bruschetta", calories: 280 },
        { type: "Lunch", name: "Four Cheese Pasta", calories: 620 },
        { type: "Dinner", name: "Vegetable Lasagna", calories: 480 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Italian Omelette", calories: 320 },
        { type: "Lunch", name: "Gnocchi with Pesto", calories: 550 },
        { type: "Dinner", name: "Arugula Salad", calories: 250 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "Focaccia with Olive Oil", calories: 300 },
        { type: "Lunch", name: "Spinach Ravioli", calories: 520 },
        { type: "Dinner", name: "Tomato Soup with Bread", calories: 350 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Pancetta-free Carbonara", calories: 380 },
        { type: "Lunch", name: "Veggie Calzone", calories: 580 },
        { type: "Dinner", name: "Tiramisu (dessert)", calories: 420 },
      ]},
    ],
    balanced: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Eggs Benedict", calories: 380 },
        { type: "Lunch", name: "Chicken Parmigiana", calories: 620 },
        { type: "Dinner", name: "Grilled Salmon with Veggies", calories: 420 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Avocado Toast", calories: 320 },
        { type: "Lunch", name: "Spaghetti Bolognese", calories: 580 },
        { type: "Dinner", name: "Caesar Salad with Chicken", calories: 380 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Greek Yogurt Parfait", calories: 280 },
        { type: "Lunch", name: "Seafood Risotto", calories: 540 },
        { type: "Dinner", name: "Grilled Vegetables", calories: 280 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Frittata with Herbs", calories: 340 },
        { type: "Lunch", name: "Beef Lasagna", calories: 620 },
        { type: "Dinner", name: "Minestrone Soup", calories: 300 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Smoked Salmon Bagel", calories: 380 },
        { type: "Lunch", name: "Prawn Linguine", calories: 520 },
        { type: "Dinner", name: "Mixed Green Salad", calories: 220 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "Pancakes with Berries", calories: 400 },
        { type: "Lunch", name: "Meat Pizza", calories: 650 },
        { type: "Dinner", name: "Grilled Chicken Breast", calories: 380 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Full Italian Breakfast", calories: 450 },
        { type: "Lunch", name: "Osso Buco", calories: 580 },
        { type: "Dinner", name: "Light Pasta Salad", calories: 350 },
      ]},
    ],
    vegan: [
      { day: "Monday", meals: [
        { type: "Breakfast", name: "Vegan Bruschetta", calories: 280 },
        { type: "Lunch", name: "Marinara Pasta", calories: 480 },
        { type: "Dinner", name: "Minestrone Soup", calories: 300 },
      ]},
      { day: "Tuesday", meals: [
        { type: "Breakfast", name: "Avocado Toast", calories: 320 },
        { type: "Lunch", name: "Vegan Pizza", calories: 520 },
        { type: "Dinner", name: "Arugula Salad", calories: 220 },
      ]},
      { day: "Wednesday", meals: [
        { type: "Breakfast", name: "Fruit Bowl", calories: 250 },
        { type: "Lunch", name: "Mushroom Risotto (vegan)", calories: 480 },
        { type: "Dinner", name: "Grilled Vegetables", calories: 280 },
      ]},
      { day: "Thursday", meals: [
        { type: "Breakfast", name: "Chia Pudding", calories: 300 },
        { type: "Lunch", name: "Pasta Arrabiata", calories: 450 },
        { type: "Dinner", name: "Tomato Soup", calories: 280 },
      ]},
      { day: "Friday", meals: [
        { type: "Breakfast", name: "Smoothie Bowl", calories: 320 },
        { type: "Lunch", name: "Vegan Gnocchi", calories: 500 },
        { type: "Dinner", name: "Mixed Salad", calories: 200 },
      ]},
      { day: "Saturday", meals: [
        { type: "Breakfast", name: "Toast with Olive Tapenade", calories: 280 },
        { type: "Lunch", name: "Eggplant Caponata", calories: 420 },
        { type: "Dinner", name: "Vegan Lasagna", calories: 480 },
      ]},
      { day: "Sunday", meals: [
        { type: "Breakfast", name: "Focaccia with Herbs", calories: 300 },
        { type: "Lunch", name: "Pasta Primavera", calories: 450 },
        { type: "Dinner", name: "Roasted Vegetable Platter", calories: 350 },
      ]},
    ],
  },
}

// Generate default meal plan for any cuisine/diet combo
function generateDefaultMealPlan(cuisine: string, diet: string) {
  return [
    { day: "Monday", meals: [
      { type: "Breakfast", name: `${cuisine} Style Breakfast`, calories: 300 },
      { type: "Lunch", name: `${cuisine} ${diet} Lunch Special`, calories: 520 },
      { type: "Dinner", name: `Light ${cuisine} Dinner`, calories: 420 },
    ]},
    { day: "Tuesday", meals: [
      { type: "Breakfast", name: "Healthy Morning Bowl", calories: 280 },
      { type: "Lunch", name: `Traditional ${cuisine} Dish`, calories: 550 },
      { type: "Dinner", name: "Evening Light Meal", calories: 380 },
    ]},
    { day: "Wednesday", meals: [
      { type: "Breakfast", name: "Power Breakfast", calories: 320 },
      { type: "Lunch", name: `${cuisine} Classic`, calories: 480 },
      { type: "Dinner", name: "Healthy Dinner Bowl", calories: 400 },
    ]},
    { day: "Thursday", meals: [
      { type: "Breakfast", name: "Quick Morning Meal", calories: 260 },
      { type: "Lunch", name: `${cuisine} Specialty`, calories: 540 },
      { type: "Dinner", name: "Light Evening Dish", calories: 380 },
    ]},
    { day: "Friday", meals: [
      { type: "Breakfast", name: "Weekend Breakfast", calories: 350 },
      { type: "Lunch", name: `${cuisine} Combo Meal`, calories: 580 },
      { type: "Dinner", name: "Simple Dinner", calories: 350 },
    ]},
    { day: "Saturday", meals: [
      { type: "Breakfast", name: "Brunch Special", calories: 400 },
      { type: "Lunch", name: `${cuisine} Feast`, calories: 620 },
      { type: "Dinner", name: "Healthy Night Meal", calories: 380 },
    ]},
    { day: "Sunday", meals: [
      { type: "Breakfast", name: "Lazy Sunday Breakfast", calories: 380 },
      { type: "Lunch", name: `${cuisine} Sunday Special`, calories: 600 },
      { type: "Dinner", name: "Light Finish", calories: 340 },
    ]},
  ]
}

interface StoreMealPlannerProps {
  storeName: string
  products: Product[]
}

export function StoreMealPlanner({ storeName, products }: StoreMealPlannerProps) {
  const [open, setOpen] = useState(false)
  const [calories, setCalories] = useState([2000])
  const [selectedCuisine, setSelectedCuisine] = useState("indian")
  const [selectedDiet, setSelectedDiet] = useState("balanced")
  const [selectedMeats, setSelectedMeats] = useState<string[]>(["chicken", "fish"])
  const [selectedDay, setSelectedDay] = useState(0)
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null)
  const [generated, setGenerated] = useState(false)
  const { addItem } = useCart()

  const toggleMeat = (meatId: string) => {
    setSelectedMeats((prev) =>
      prev.includes(meatId)
        ? prev.filter((m) => m !== meatId)
        : [...prev, meatId]
    )
  }

  const mealPlan = useMemo(() => {
    const cuisinePlan = mealPlanTemplates[selectedCuisine]
    if (cuisinePlan && cuisinePlan[selectedDiet]) {
      return cuisinePlan[selectedDiet]
    }
    // Generate default if not available
    const cuisineName = cuisineTypes.find(c => c.id === selectedCuisine)?.name || selectedCuisine
    return generateDefaultMealPlan(cuisineName, selectedDiet)
  }, [selectedCuisine, selectedDiet])

  const currentDay = mealPlan[selectedDay]

  // Find matching products from store for ingredients
  const getIngredientsForMeal = (mealName: string) => {
    // Simple matching - find products that might be ingredients
    const keywords = mealName.toLowerCase().split(" ")
    const matchingProducts = products.filter((p) =>
      keywords.some((kw) => p.name.toLowerCase().includes(kw) || p.category.toLowerCase().includes(kw))
    )
    
    // If no matches, return some default products
    if (matchingProducts.length === 0) {
      return products.slice(0, 4).map((p) => ({
        ...p,
        available: true,
      }))
    }
    
    return matchingProducts.slice(0, 6).map((p) => ({
      ...p,
      available: true,
    }))
  }

  const ingredients = selectedMeal ? getIngredientsForMeal(selectedMeal) : []

  const handleGenerate = () => {
    setGenerated(true)
    setSelectedMeal(null)
    setSelectedDay(0)
  }

  const handleBuyAll = () => {
    ingredients.forEach((product) => {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        storeName: storeName,
        image: product.image,
      })
    })
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-primary/30 text-xs text-primary hover:bg-primary/10 hover:text-primary sm:size-default sm:text-sm"
        >
          <CalendarDays className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
          <span className="hidden xs:inline">Meal</span> Planner
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto p-4 sm:max-w-xl sm:p-6">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
              <CalendarDays className="h-5 w-5 text-primary" />
            </div>
            <div>
              <span className="block" style={{ fontFamily: "var(--font-heading)" }}>
                AI Meal Planner
              </span>
              <span className="text-xs font-normal text-muted-foreground">
                for {storeName}
              </span>
            </div>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:gap-6">
          {/* Calorie Selector */}
          <div className="rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground sm:text-sm">Daily Calories</span>
              <span className="flex items-center gap-1 text-base font-bold text-primary sm:text-lg">
                <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {calories[0]} kcal
              </span>
            </div>
            <Slider
              value={calories}
              onValueChange={setCalories}
              min={1200}
              max={3500}
              step={100}
              className="mt-3"
            />
            <div className="mt-1 flex justify-between text-[10px] text-muted-foreground sm:text-xs">
              <span>1,200</span>
              <span>3,500</span>
            </div>
          </div>

          {/* Cuisine Selection */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground sm:mb-2 sm:text-sm">
              Cuisine Type
            </label>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {cuisineTypes.map((cuisine) => (
                <button
                  key={cuisine.id}
                  onClick={() => setSelectedCuisine(cuisine.id)}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-sm ${
                    selectedCuisine === cuisine.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="text-sm sm:text-base">{cuisine.flag}</span>
                  {cuisine.name}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Type Selection */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground sm:mb-2 sm:text-sm">
              Meal Type
            </label>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {mealTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedDiet(type.id)}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-sm ${
                      selectedDiet === type.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {type.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Meat Preferences (only if not vegetarian/vegan) */}
          {selectedDiet === "balanced" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Meat Preferences
              </label>
              <div className="flex flex-wrap gap-2">
                {meatTypes.map((meat) => {
                  const isSelected = selectedMeats.includes(meat.id)
                  return (
                    <button
                      key={meat.id}
                      onClick={() => toggleMeat(meat.id)}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                      {meat.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Meal Plan
          </Button>

          {/* Generated Meal Plan */}
          {generated && (
            <div className="flex flex-col gap-4">
              {/* Day Navigator */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
                  disabled={selectedDay === 0}
                  aria-label="Previous day"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="flex flex-1 gap-1 overflow-x-auto scrollbar-hide">
                  {mealPlan.map((day, index) => (
                    <button
                      key={day.day}
                      onClick={() => {
                        setSelectedDay(index)
                        setSelectedMeal(null)
                      }}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        index === selectedDay
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {day.day.slice(0, 3)}
                    </button>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={() => setSelectedDay(Math.min(6, selectedDay + 1))}
                  disabled={selectedDay === 6}
                  aria-label="Next day"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Meals */}
              <div className="flex flex-col gap-2">
                {currentDay.meals.map((meal) => {
                  const isSelected = selectedMeal === meal.name
                  return (
                    <button
                      key={meal.name}
                      onClick={() => setSelectedMeal(isSelected ? null : meal.name)}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/30"
                      }`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                        <Utensils className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-medium text-primary">{meal.type}</span>
                        <p className="text-sm font-medium text-foreground">{meal.name}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                        <Flame className="h-3.5 w-3.5 text-primary" />
                        {meal.calories}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Daily Total */}
              <div className="flex items-center justify-between rounded-xl bg-muted p-3">
                <span className="text-sm font-medium">{currentDay.day} Total</span>
                <span className="flex items-center gap-1 font-bold text-primary">
                  <Flame className="h-4 w-4" />
                  {currentDay.meals.reduce((sum, m) => sum + m.calories, 0)} kcal
                </span>
              </div>

              {/* Ingredients */}
              {selectedMeal && (
                <div className="rounded-xl border border-border bg-card p-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    Ingredients for {selectedMeal}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Available at {storeName}
                  </p>

                  <div className="mt-3 flex flex-col gap-1.5">
                    {ingredients.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
                      >
                        <span className="flex items-center gap-2 text-sm text-foreground">
                          <Check className="h-3.5 w-3.5 text-primary" />
                          {product.name}
                        </span>
                        <span className="text-sm font-medium">${product.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-border pt-3">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium">Total</span>
                      <span className="font-bold">
                        ${ingredients.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
                      </span>
                    </div>
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={handleBuyAll}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add All to Cart
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
