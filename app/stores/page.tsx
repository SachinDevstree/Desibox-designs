import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { StoresListing } from "@/components/stores/stores-listing"

export const metadata = {
  title: "All Stores - Desibox",
  description: "Browse restaurants and grocery stores near you for instant delivery.",
}

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <StoresListing />
      </main>
      <SiteFooter />
    </div>
  )
}
