import { notFound } from "next/navigation"
import { stores, getProductsForStore } from "@/lib/data"
import { StoreDetailContent } from "@/components/stores/store-detail-content"
import { FloatingCartBar } from "@/components/stores/floating-cart-bar"
import { StoreAIAssistant } from "@/components/stores/store-ai-assistant"

interface StorePageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return stores.map((store) => ({ id: store.id }))
}

export async function generateMetadata({ params }: StorePageProps) {
  const { id } = await params
  const store = stores.find((s) => s.id === id)
  if (!store) return { title: "Store Not Found - Desibox" }
  return {
    title: `${store.name} - Desibox`,
    description: store.description || `Order from ${store.name} on Desibox for instant delivery.`,
  }
}

export default async function StorePage({ params }: StorePageProps) {
  const { id } = await params
  const store = stores.find((s) => s.id === id)
  if (!store) notFound()
  const products = getProductsForStore(store.id)

  return (
    <div className="min-h-screen bg-background pb-20">
      <StoreDetailContent store={store} products={products} />
      <FloatingCartBar />
      <StoreAIAssistant storeId={store.id} storeName={store.name} products={products} />
    </div>
  )
}
