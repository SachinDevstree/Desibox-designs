import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProfileContent } from "@/components/profile/profile-content"

export const metadata: Metadata = {
  title: "My Profile - Desibox",
  description: "View your order history, AI chat history, and manage your account settings.",
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <ProfileContent />
      </main>
      <SiteFooter />
    </div>
  )
}
