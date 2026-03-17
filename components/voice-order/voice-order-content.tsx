"use client"

import { useState, useRef, useEffect } from "react"
import { Mic, MicOff, ShoppingCart, Sparkles, Store, ChevronDown, Send, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { stores, getProductsForStore } from "@/lib/data"

interface Message {
  role: "user" | "assistant"
  content: string
  items?: { name: string; price: number; id: string }[]
}

const sampleConversations: Record<string, Message[]> = {
  "I want to order butter chicken and naan": [
    {
      role: "assistant",
      content: "Great choice! I found Butter Chicken ($15.99) and Garlic Naan ($3.49) from Punjabi Dhaba. Would you like to add both to your cart?",
      items: [
        { name: "Butter Chicken", price: 15.99, id: "pd-1" },
        { name: "Garlic Naan", price: 3.49, id: "pd-2" },
      ],
    },
  ],
  "What can I make with chicken and rice?": [
    {
      role: "assistant",
      content: "With chicken and rice, you can make Chicken Biryani! Here's a quick recipe: marinate chicken with yogurt and biryani spices, layer with basmati rice, and cook on low heat. You'll also need yogurt ($2.99), biryani masala ($4.49), and fried onions ($3.99). Want me to add all ingredients to your cart?",
      items: [
        { name: "Chicken Thighs (1 lb)", price: 6.99, id: "vo-1" },
        { name: "Basmati Rice (2 lb)", price: 4.99, id: "vo-2" },
        { name: "Yogurt", price: 2.99, id: "vo-3" },
        { name: "Biryani Masala", price: 4.49, id: "vo-4" },
        { name: "Fried Onions", price: 3.99, id: "vo-5" },
      ],
    },
  ],
  "Order samosas and mango lassi": [
    {
      role: "assistant",
      content: "I found Samosas and Mango Lassi from multiple stores. The best deal is from Punjabi Dhaba with Paneer Tikka ($13.99) as a starter and Mango Lassi ($4.99). Shall I add them?",
      items: [
        { name: "Paneer Tikka", price: 13.99, id: "pd-4" },
        { name: "Mango Lassi", price: 4.99, id: "pd-6" },
      ],
    },
  ],
}

const defaultResponse: Message = {
  role: "assistant",
  content: "I found some great options for you! Here are the top items from Punjabi Dhaba that match your request. Would you like to add them to your cart?",
  items: [
    { name: "Butter Chicken", price: 15.99, id: "pd-1" },
    { name: "Garlic Naan", price: 3.49, id: "pd-2" },
    { name: "Mango Lassi", price: 4.99, id: "pd-6" },
  ],
}

export function VoiceOrderContent() {
  const [selectedStore, setSelectedStore] = useState(stores[0])
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi! I'm your Desibox voice assistant. I'm browsing ${stores[0].name} for you. You can ask me to order food, find recipes, or suggest items. Try saying "I want butter chicken and naan" or type your request below.`,
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const processMessage = (text: string) => {
    const userMsg: Message = { role: "user", content: text }
    setMessages((prev) => [...prev, userMsg])

    // Simulate AI response
    setTimeout(() => {
      const key = Object.keys(sampleConversations).find((k) =>
        text.toLowerCase().includes(k.split(" ").slice(0, 3).join(" ").toLowerCase()) ||
        k.toLowerCase().includes(text.toLowerCase().split(" ").slice(0, 3).join(" "))
      )
      const response = key
        ? sampleConversations[key][0]
        : { ...defaultResponse }
      setMessages((prev) => [...prev, response])
    }, 800)
  }

  const handleSend = () => {
    if (!inputValue.trim()) return
    processMessage(inputValue)
    setInputValue("")
  }

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false)
      // Simulate voice input
      processMessage("I want to order butter chicken and naan")
    } else {
      setIsListening(true)
      // Auto-stop after 3 seconds for demo
      setTimeout(() => {
        setIsListening(false)
        processMessage("I want to order butter chicken and naan")
      }, 3000)
    }
  }

  const { addItem } = useCart()

  const handleAddItems = (items: { name: string; price: number; id: string }[]) => {
    items.forEach((item) => {
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        storeName: selectedStore.name,
        image: "/images/hero-food.jpg",
      })
    })
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: `Done! I've added ${items.length} items to your cart. Total: $${items.reduce((s, i) => s + i.price, 0).toFixed(2)}. Anything else?`,
      },
    ])
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <Mic className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Voice Order
          </h1>
          <p className="text-sm text-muted-foreground">
            Order by voice or type your request
          </p>
        </div>
      </div>

      {/* Store Selector */}
      <div className="mt-6 relative">
        <button
          onClick={() => setStoreDropdownOpen(!storeDropdownOpen)}
          className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-primary/30"
        >
          <div className="flex items-center gap-3">
            <Store className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">{selectedStore.name}</p>
              <p className="text-xs text-muted-foreground">{selectedStore.cuisine}</p>
            </div>
          </div>
          <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${storeDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {storeDropdownOpen && (
          <div className="absolute left-0 right-0 top-full z-10 mt-1 rounded-xl border border-border bg-card py-1 shadow-lg">
            {stores.map((store) => (
              <button
                key={store.id}
                onClick={() => {
                  setSelectedStore(store)
                  setStoreDropdownOpen(false)
                  setMessages([
                    {
                      role: "assistant",
                      content: `Switched to ${store.name}! I'm now browsing their ${store.cuisine} menu. What would you like to order?`,
                    },
                  ])
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-muted"
              >
                <Store className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{store.name}</p>
                  <p className="text-xs text-muted-foreground">{store.cuisine}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div className="mt-6 flex flex-col rounded-2xl border border-border bg-card">
        <div className="h-[400px] overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>

                  {msg.items && msg.items.length > 0 && (
                    <div className="mt-3 flex flex-col gap-2">
                      {msg.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-lg bg-background/80 px-3 py-2"
                        >
                          <span className="text-sm font-medium text-foreground">{item.name}</span>
                          <span className="text-sm font-semibold text-foreground">${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                      <Button
                        size="sm"
                        className="mt-1 bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={() => handleAddItems(msg.items!)}
                      >
                        <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
                        Add All to Cart ($
                        {msg.items.reduce((s, i) => s + i.price, 0).toFixed(2)})
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handleVoiceToggle}
              className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full transition-all ${
                isListening
                  ? "animate-pulse bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
              aria-label={isListening ? "Stop listening" : "Start voice input"}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <div className="relative flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={isListening ? "Listening..." : "Type your order or ask a question..."}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                disabled={isListening}
              />
              <Button
                size="icon"
                className="absolute right-1.5 top-1/2 h-8 w-8 -translate-y-1/2 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleSend}
                disabled={!inputValue.trim()}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {isListening && (
            <div className="mt-3 flex items-center justify-center gap-2 text-sm text-primary">
              <Volume2 className="h-4 w-4 animate-pulse" />
              <span>Listening... speak your order</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Suggestions */}
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          "I want to order butter chicken and naan",
          "What can I make with chicken and rice?",
          "Order samosas and mango lassi",
        ].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => processMessage(suggestion)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
          >
            <Sparkles className="mr-1 inline h-3 w-3 text-primary" />
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}
