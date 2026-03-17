import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PhotoRecipeContent } from "@/components/photo-recipe/photo-recipe-content"

export const metadata = {
  title: "Snap & Cook - Desibox",
  description: "Upload a food photo and get the recipe with ingredients. See calories and buy everything in one click.",
}

export default function PhotoRecipePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PhotoRecipeContent />
      </main>
      <SiteFooter />
    </div>
  )
}
