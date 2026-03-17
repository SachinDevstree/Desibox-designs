import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { VoiceOrderContent } from "@/components/voice-order/voice-order-content"

export const metadata = {
  title: "Voice Order - Desibox",
  description: "Browse any store and place orders using just your voice. Ask for recipes and buy ingredients instantly.",
}

export default function VoiceOrderPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <VoiceOrderContent />
      </main>
      <SiteFooter />
    </div>
  )
}
