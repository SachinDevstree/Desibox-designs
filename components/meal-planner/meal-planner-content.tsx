"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  CalendarDays,
  Flame,
  ShoppingCart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  Utensils,
  Leaf,
  Store,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useCart } from "@/components/cart-provider"
import { stores } from "@/lib/data"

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

// Sample ingredients with availability
const ingredientsMap: Record<string, { name: string; price: number; available: boolean }[]> = {
  "Butter Chicken with Naan": [
    { name: "Chicken Breast (1 lb)", price: 7.99, available: true },
    { name: "Butter", price: 3.49, available: true },
    { name: "Tomato Paste", price: 1.99, available: true },
    { name: "Heavy Cream", price: 2.99, available: true },
    { name: "Garam Masala", price: 5.49, available: true },
    { name: "Naan Bread (4pc)", price: 4.99, available: true },
  ],
  "Paneer Butter Masala with Roti": [
    { name: "Paneer (400g)", price: 5.99, available: true },
    { name: "Butter", price: 3.49, available: true },
    { name: "Tomato Puree", price: 2.49, available: true },
    { name: "Cream", price: 2.99, available: true },
    { name: "Whole Wheat Flour", price: 3.99, available: true },
  ],
  "Chicken Biryani": [
    { name: "Chicken Thighs (1 lb)", price: 6.99, available: true },
    { name: "Basmati Rice (2 lb)", price: 4.99, available: true },
    { name: "Yogurt", price: 2.99, available: true },
    { name: "Biryani Masala", price: 4.49, available: true },
    { name: "Saffron Threads", price: 8.99, available: true },
    { name: "Fried Onions", price: 3.99, available: true },
  ],
}

const defaultIngredients = [
  { name: "Mixed Vegetables", price: 4.99, available: true },
  { name: "Rice (1 lb)", price: 3.49, available: true },
  { name: "Cooking Oil", price: 5.99, available: true },
  { name: "Basic Spices Set", price: 6.99, available: true },
]

export function MealPlannerContent() {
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
    const cuisineName = cuisineTypes.find(c => c.id === selectedCuisine)?.name || selectedCuisine
    return generateDefaultMealPlan(cuisineName, selectedDiet)
  }, [selectedCuisine, selectedDiet])

  const currentDay = mealPlan[selectedDay]
  const ingredients = selectedMeal
    ? ingredientsMap[selectedMeal] || defaultIngredients
    : null

  const handleGenerate = () => {
    setGenerated(true)
    setSelectedMeal(null)
    setSelectedDay(0)
  }

  const handleBuyAll = () => {
    if (!ingredients) return
    ingredients
      .filter((i) => i.available)
      .forEach((ingredient, idx) => {
        addItem({
          id: `mp-${selectedMeal}-${idx}`,
          name: ingredient.name,
          price: ingredient.price,
          storeName: "Spice Bazaar",
          image: "/images/meal-planner.jpg",
        })
      })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <CalendarDays className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            AI Meal Planner
          </h1>
          <p className="text-sm text-muted-foreground">
            Personalized weekly meals based on your preferences
          </p>
        </div>
      </div>

      {/* CTA to use at store level */}
      <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Store className="mt-0.5 h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                For the best experience, use Meal Planner at store level
              </p>
              <p className="text-xs text-muted-foreground">
                Visit any store to get personalized meal plans with ingredients available for immediate purchase
              </p>
            </div>
          </div>
          <Link href="/stores">
            <Button variant="outline" size="sm" className="shrink-0 border-primary/30 text-primary hover:bg-primary/10">
              Browse Stores
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-6">
          {/* Calorie Target */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-medium text-foreground">Daily Calorie Target</h2>
                <p className="flex items-center gap-2 text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                  <Flame className="h-6 w-6" />
                  {calories[0]} kcal
                </p>
              </div>
            </div>
            <div className="mt-4">
              <Slider
                value={calories}
                onValueChange={setCalories}
                min={1200}
                max={3500}
                step={100}
                className="w-full"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>1,200 kcal</span>
                <span>3,500 kcal</span>
              </div>
            </div>
          </div>

          {/* Cuisine Selection */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Cuisine Type
            </label>
            <div className="flex flex-wrap gap-2">
              {cuisineTypes.map((cuisine) => (
                <button
                  key={cuisine.id}
                  onClick={() => setSelectedCuisine(cuisine.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    selectedCuisine === cuisine.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{cuisine.flag}</span>
                  {cuisine.name}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Type Selection */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Meal Type
            </label>
            <div className="flex flex-wrap gap-2">
              {mealTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedDiet(type.id)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      selectedDiet === type.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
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

          <Button
            onClick={handleGenerate}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto sm:self-start"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Meal Plan
          </Button>
        </div>
      </div>

      {generated && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Day Navigator + Meals */}
          <div className="lg:col-span-2">
            {/* Day Tabs */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
                disabled={selectedDay === 0}
                aria-label="Previous day"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex flex-1 gap-1.5 overflow-x-auto">
                {mealPlan.map((day, index) => (
                  <button
                    key={day.day}
                    onClick={() => { setSelectedDay(index); setSelectedMeal(null) }}
                    className={`flex-shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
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
                className="h-8 w-8"
                onClick={() => setSelectedDay(Math.min(6, selectedDay + 1))}
                disabled={selectedDay === 6}
                aria-label="Next day"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Meals for the day */}
            <div className="mt-4 flex flex-col gap-3">
              {currentDay.meals.map((meal) => {
                const isSelected = selectedMeal === meal.name
                return (
                  <button
                    key={meal.name}
                    onClick={() => setSelectedMeal(isSelected ? null : meal.name)}
                    className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Utensils className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          {meal.type}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-foreground">{meal.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="flex items-center gap-1 text-sm font-semibold text-foreground">
                        <Flame className="h-3.5 w-3.5 text-primary" />
                        {meal.calories}
                      </p>
                      <p className="text-xs text-muted-foreground">kcal</p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Daily Summary */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-muted p-4">
              <span className="text-sm font-medium text-foreground">
                {currentDay.day} Total
              </span>
              <span className="flex items-center gap-1 text-lg font-bold text-primary">
                <Flame className="h-4 w-4" />
                {currentDay.meals.reduce((sum, m) => sum + m.calories, 0)} kcal
              </span>
            </div>
          </div>

          {/* Ingredients Sidebar */}
          <div className="rounded-2xl border border-border bg-card p-5">
            {selectedMeal ? (
              <>
                <h3 className="text-base font-semibold text-foreground">
                  Ingredients for {selectedMeal}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Buy everything you need with one click
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  {ingredients?.map((ingredient, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                        ingredient.available
                          ? "border-border bg-background"
                          : "border-destructive/20 bg-destructive/5"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {ingredient.available ? (
                          <Check className="h-4 w-4 text-primary" />
                        ) : (
                          <span className="text-xs font-medium text-destructive">N/A</span>
                        )}
                        <span className={`text-sm ${ingredient.available ? "text-foreground" : "text-muted-foreground line-through"}`}>
                          {ingredient.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        ${ingredient.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {ingredients?.some((i) => !i.available) && (
                  <p className="mt-3 text-xs text-destructive">
                    Some ingredients are currently unavailable and will be skipped.
                  </p>
                )}

                <div className="mt-4 border-t border-border pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Total</span>
                    <span className="text-lg font-bold text-foreground">
                      ${ingredients
                        ?.filter((i) => i.available)
                        .reduce((sum, i) => sum + i.price, 0)
                        .toFixed(2)}
                    </span>
                  </div>
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={handleBuyAll}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Buy All Ingredients
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
                  <ShoppingCart className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">Select a meal</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Click on any meal to see ingredients and buy them
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Store Recommendations */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
          Recommended Stores
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Visit these stores to use the full Meal Planner with available ingredients
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stores.slice(0, 3).map((store) => (
            <Link
              key={store.id}
              href={`/stores/${store.id}`}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground group-hover:text-primary">{store.name}</p>
                <p className="text-xs text-muted-foreground">{store.cuisine}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
