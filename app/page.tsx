import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/home/hero-section"
import { CategoryBar } from "@/components/home/category-bar"
import { FeaturedStores } from "@/components/home/featured-stores"
import { AiFeaturesSection } from "@/components/home/ai-features-section"
import { HowItWorks } from "@/components/home/how-it-works"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <CategoryBar />
        <FeaturedStores />
        <AiFeaturesSection />
        <HowItWorks />
      </main>
      <SiteFooter />
    </div>
  )
}
