"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import {
  MessageCircle,
  X,
  Send,
  Mic,
  MicOff,
  Camera,
  ImageIcon,
  ShoppingCart,
  Plus,
  Sparkles,
  Loader2,
  ChevronDown,
  Flame,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { useChatHistory, type ChatMessage } from "@/components/chat-history-provider"
import type { Product } from "@/lib/data"

interface StoreAIAssistantProps {
  storeId: string
  storeName: string
  products: Product[]
}

// Simulated AI responses based on user input
function generateAIResponse(
  userMessage: string,
  products: Product[],
  storeName: string,
  imageUrl?: string
): { content: string; recommendedProducts: Product[] } {
  const lowerMessage = userMessage.toLowerCase()
  let content = ""
  let recommendedProducts: Product[] = []

  // If image was uploaded
  if (imageUrl) {
    const randomCalories = Math.floor(Math.random() * 400) + 300
    content = `I analyzed your food photo! This looks like a delicious Indian dish.

**Estimated Calories:** ~${randomCalories} cal

**Recipe: Butter Chicken**
- 500g chicken thighs, cubed
- 2 tbsp butter + 1 tbsp oil
- 1 large onion, finely chopped
- 4 cloves garlic, minced
- 1 inch ginger, grated
- 2 tsp garam masala
- 1 tsp turmeric
- 400g crushed tomatoes
- 200ml heavy cream
- Fresh cilantro for garnish

**Instructions:**
1. Marinate chicken in yogurt and spices for 30 min
2. Sear chicken until golden, set aside
3. Saute onion, garlic, ginger until soft
4. Add spices, tomatoes, simmer 15 min
5. Stir in cream and chicken, cook 10 min
6. Garnish with cilantro and serve with naan

Here are the ingredients you can buy:`
    recommendedProducts = products.slice(0, 4)
    return { content, recommendedProducts }
  }

  // Recipe request
  if (lowerMessage.includes("recipe") || lowerMessage.includes("how to make") || lowerMessage.includes("cook")) {
    const dishMatch = products.find(
      (p) => lowerMessage.includes(p.name.toLowerCase().split(" ")[0])
    )
    if (dishMatch) {
      content = `Here's a recipe inspired by **${dishMatch.name}**:

**Ingredients:**
- Main protein or base
- Aromatic spices (cumin, coriander, garam masala)
- Fresh ginger and garlic
- Onions and tomatoes
- Cream or yogurt for richness
- Fresh herbs for garnish

**Quick Steps:**
1. Prepare and marinate your main ingredient
2. Build the aromatic base with onions and spices
3. Add tomatoes and simmer
4. Finish with cream and fresh herbs

Here are ingredients from this store:`
      recommendedProducts = products.filter((p) =>
        ["Spices", "Dairy", "Rice & Grains", "Main Course"].includes(p.category)
      ).slice(0, 4)
    } else {
      content = `I'd be happy to help you with a recipe! Based on what's available at this store, here are some ingredients you might need:`
      recommendedProducts = products.slice(0, 4)
    }
  }
  // Shopping list / items request
  else if (
    lowerMessage.includes("need") ||
    lowerMessage.includes("buy") ||
    lowerMessage.includes("get") ||
    lowerMessage.includes("want") ||
    lowerMessage.includes("list")
  ) {
    const mentionedItems = products.filter((p) =>
      lowerMessage.includes(p.name.toLowerCase().split(" ")[0].toLowerCase())
    )
    if (mentionedItems.length > 0) {
      content = `I found these items from your list at this store. You can add them all to your cart with one click:`
      recommendedProducts = mentionedItems
    } else {
      content = `I can help you find items! Here are some popular choices from this store:`
      recommendedProducts = products.filter((p) => p.category === "Main Course" || p.category === "Starters").slice(0, 4)
    }
  }
  // Calorie / nutrition request
  else if (lowerMessage.includes("calorie") || lowerMessage.includes("healthy") || lowerMessage.includes("diet")) {
    const lowCalItems = products
      .filter((p) => p.calories && p.calories < 400)
      .slice(0, 4)
    if (lowCalItems.length > 0) {
      content = `Here are some lighter options with fewer calories:`
      recommendedProducts = lowCalItems
    } else {
      content = `Looking for healthier options? Here are some recommendations:`
      recommendedProducts = products.slice(0, 3)
    }
  }
  // Default / greeting
  else {
    content = `Hello! I'm your AI assistant for **${storeName}**. I can help you:

- **Add items to cart** - Just tell me what you need
- **Find recipes** - Ask me how to cook any dish
- **Analyze food photos** - Upload a picture to get the recipe and calories
- **Build shopping lists** - Tell me your meal plan and I'll gather ingredients

What would you like help with today?`
  }

  return { content, recommendedProducts }
}

export function StoreAIAssistant({ storeId, storeName, products }: StoreAIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionId, setSessionId] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { addItem } = useCart()
  const { startSession, addMessage } = useChatHistory()

  // Initialize session when chat opens
  useEffect(() => {
    if (isOpen && !sessionId) {
      const newSessionId = startSession(storeId, storeName)
      setSessionId(newSessionId)
      // Add welcome message
      const welcomeMsg: ChatMessage = {
        id: "welcome",
        role: "assistant",
        content: `Welcome to **${storeName}**! I'm your AI shopping assistant. I can help you:

- Find and add items to your cart
- Get recipes and cooking tips
- Analyze food photos for calories and recipes
- Build complete shopping lists

How can I help you today?`,
        timestamp: new Date(),
      }
      setMessages([welcomeMsg])
    }
  }, [isOpen, sessionId, storeId, storeName, startSession])

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = useCallback(
    async (imageUrl?: string) => {
      const userContent = input.trim() || (imageUrl ? "Analyze this food image" : "")
      if (!userContent && !imageUrl) return

      setInput("")
      setIsProcessing(true)

      // Add user message
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: userContent,
        timestamp: new Date(),
        imageUrl,
      }
      setMessages((prev) => [...prev, userMsg])
      if (sessionId) addMessage(sessionId, userMsg)

      // Simulate AI processing delay
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

      // Generate AI response
      const { content, recommendedProducts } = generateAIResponse(userContent, products, storeName, imageUrl)

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content,
        timestamp: new Date(),
        products: recommendedProducts.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.image,
        })),
      }
      setMessages((prev) => [...prev, assistantMsg])
      if (sessionId) addMessage(sessionId, assistantMsg)

      setIsProcessing(false)
    },
    [input, products, storeName, sessionId, addMessage]
  )

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        const imageUrl = URL.createObjectURL(file)
        handleSend(imageUrl)
      }
    },
    [handleSend]
  )

  const toggleVoice = useCallback(() => {
    if (isListening) {
      setIsListening(false)
      // Simulate voice recognition result
      setInput("I need butter chicken and naan")
    } else {
      setIsListening(true)
      // Auto-stop after 3 seconds for demo
      setTimeout(() => {
        setIsListening(false)
        setInput("I need butter chicken and naan")
      }, 3000)
    }
  }, [isListening])

  const addAllToCart = useCallback(
    (productList: { id: string; name: string; price: number; image: string }[]) => {
      productList.forEach((product) => {
        addItem({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          storeName,
        })
      })
    },
    [addItem, storeName]
  )

  return (
    <>
      {/* Floating AI Button - Mobile optimized position */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-3 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/20 transition-transform hover:scale-105 active:scale-95 sm:bottom-24 sm:right-4 sm:h-14 sm:w-14 lg:bottom-6 lg:right-6 lg:h-16 lg:w-16"
        aria-label="Open AI Assistant"
      >
        <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
      </button>

      {/* Chat Panel - Full screen on mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-card shadow-2xl sm:h-[85vh] sm:max-h-[700px] sm:max-w-lg sm:rounded-3xl">
            {/* Header - Safe area padding for notch */}
            <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20 sm:h-10 sm:w-10">
                  <Sparkles className="h-4 w-4 text-primary-foreground sm:h-5 sm:w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-primary-foreground sm:text-base">AI Assistant</h3>
                  <p className="max-w-[150px] truncate text-[10px] text-primary-foreground/70 sm:max-w-none sm:text-xs">{storeName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground transition-colors hover:bg-primary-foreground/30 sm:h-8 sm:w-8"
                aria-label="Close assistant"
              >
                <X className="h-5 w-5 sm:h-4 sm:w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="flex flex-col gap-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {msg.imageUrl && (
                        <div className="mb-2 overflow-hidden rounded-xl">
                          <Image
                            src={msg.imageUrl}
                            alt="Uploaded food"
                            width={200}
                            height={150}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.content.split("**").map((part, i) =>
                          i % 2 === 1 ? (
                            <strong key={i}>{part}</strong>
                          ) : (
                            <span key={i}>{part}</span>
                          )
                        )}
                      </div>

                      {/* Product recommendations */}
                      {msg.products && msg.products.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {msg.products.map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center gap-3 rounded-xl bg-card p-2"
                            >
                              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="truncate text-sm font-medium text-foreground">
                                  {product.name}
                                </p>
                                <p className="text-xs font-semibold text-primary">
                                  ${product.price.toFixed(2)}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 w-8 shrink-0 rounded-full p-0"
                                onClick={() =>
                                  addItem({
                                    id: product.id,
                                    name: product.name,
                                    price: product.price,
                                    image: product.image,
                                    storeName,
                                  })
                                }
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                          <Button
                            size="sm"
                            className="mt-2 w-full gap-2"
                            onClick={() => addAllToCart(msg.products!)}
                          >
                            <ShoppingCart className="h-4 w-4" />
                            Add All to Cart
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isProcessing && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-3">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area - Safe area padding for home indicator */}
            <div className="border-t border-border bg-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4 sm:pb-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Image Upload */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:h-10 sm:w-10"
                  aria-label="Upload image"
                >
                  <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>

                {/* Voice Input */}
                <button
                  onClick={toggleVoice}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                    isListening
                      ? "bg-primary text-primary-foreground animate-pulse"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                  aria-label={isListening ? "Stop listening" : "Start voice input"}
                >
                  {isListening ? <MicOff className="h-4 w-4 sm:h-5 sm:w-5" /> : <Mic className="h-4 w-4 sm:h-5 sm:w-5" />}
                </button>

                {/* Text Input */}
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Ask me anything..."
                  className="min-w-0 flex-1 rounded-full border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:px-4 sm:py-2.5"
                  disabled={isProcessing}
                />

                {/* Send Button */}
                <button
                  onClick={() => handleSend()}
                  disabled={(!input.trim() && !isProcessing) || isProcessing}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 sm:h-10 sm:w-10"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                AI may make mistakes. Verify important information.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
