import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MealPlannerContent } from "@/components/meal-planner/meal-planner-content"

export const metadata = {
  title: "AI Meal Planner - Desibox",
  description: "Get personalized weekly meal plans based on your calorie goals. Buy all ingredients with one click.",
}

export default function MealPlannerPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <MealPlannerContent />
      </main>
      <SiteFooter />
    </div>
  )
}
