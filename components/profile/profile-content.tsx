"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  User,
  MessageSquare,
  ShoppingBag,
  Settings,
  ChevronRight,
  Sparkles,
  Clock,
  Trash2,
  ExternalLink,
  MapPin,
  CreditCard,
  Bell,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChatHistory, type ChatSession, type ChatMessage } from "@/components/chat-history-provider"

const tabs = [
  { id: "chat-history", label: "AI Chat History", icon: MessageSquare },
  { id: "orders", label: "Order History", icon: ShoppingBag },
  { id: "settings", label: "Settings", icon: Settings },
]

// Mock user data
const mockUser = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "/images/butter-chicken.jpg",
  memberSince: "January 2024",
  totalOrders: 24,
  favoriteStore: "Punjabi Dhaba",
}

// Mock order history
const mockOrders = [
  {
    id: "ORD-001",
    storeName: "Punjabi Dhaba",
    date: "Mar 12, 2026",
    total: 45.97,
    status: "Delivered",
    items: ["Butter Chicken", "Garlic Naan (2)", "Mango Lassi"],
  },
  {
    id: "ORD-002",
    storeName: "Biryani House",
    date: "Mar 10, 2026",
    total: 35.97,
    status: "Delivered",
    items: ["Hyderabadi Biryani", "Raita", "Gulab Jamun"],
  },
  {
    id: "ORD-003",
    storeName: "Spice Bazaar",
    date: "Mar 8, 2026",
    total: 28.46,
    status: "Delivered",
    items: ["Basmati Rice (5 lb)", "Garam Masala", "Ghee (32 oz)"],
  },
]

export function ProfileContent() {
  const [activeTab, setActiveTab] = useState("chat-history")
  const { sessions, clearHistory } = useChatHistory()

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-8 lg:px-6 lg:py-12">
      {/* Profile Header */}
      <div className="mb-6 flex flex-col items-center gap-3 text-center sm:mb-8 sm:flex-row sm:gap-4 sm:text-left">
        <div className="relative h-16 w-16 overflow-hidden rounded-full border-4 border-primary/20 sm:h-20 sm:w-20">
          <div className="flex h-full w-full items-center justify-center bg-primary/10 text-2xl font-bold text-primary sm:text-3xl">
            {mockUser.name.charAt(0)}
          </div>
        </div>
        <div className="flex-1">
          <h1
            className="text-xl font-bold text-foreground sm:text-2xl lg:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {mockUser.name}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">{mockUser.email}</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground sm:mt-2 sm:justify-start sm:gap-4 sm:text-sm">
            <span>Since {mockUser.memberSince}</span>
            <span className="hidden sm:inline">|</span>
            <span>{mockUser.totalOrders} orders</span>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2 sm:size-default">
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">Edit</span> Profile
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid grid-cols-2 gap-2 sm:mb-8 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-3 text-center sm:rounded-2xl sm:p-4">
          <p className="text-lg font-bold text-primary sm:text-2xl">{mockUser.totalOrders}</p>
          <p className="text-[10px] text-muted-foreground sm:text-sm">Total Orders</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 text-center sm:rounded-2xl sm:p-4">
          <p className="text-lg font-bold text-primary sm:text-2xl">{sessions.length}</p>
          <p className="text-[10px] text-muted-foreground sm:text-sm">AI Chats</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 text-center sm:rounded-2xl sm:p-4">
          <p className="text-lg font-bold text-primary sm:text-2xl">$342</p>
          <p className="text-[10px] text-muted-foreground sm:text-sm">Total Saved</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 text-center sm:rounded-2xl sm:p-4">
          <p className="text-lg font-bold text-primary sm:text-2xl">4.8</p>
          <p className="text-[10px] text-muted-foreground sm:text-sm">Avg Rating</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="-mx-3 mb-4 flex gap-1 overflow-x-auto border-b border-border px-3 pb-px scrollbar-hide sm:-mx-0 sm:mb-6 sm:gap-2 sm:px-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:py-3 sm:text-sm ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline sm:inline">{tab.label}</span>
            <span className="xs:hidden">{tab.id === "chat-history" ? "Chats" : tab.id === "orders" ? "Orders" : "Settings"}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "chat-history" && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {sessions.length} conversation{sessions.length !== 1 ? "s" : ""} with AI Assistant
            </p>
            {sessions.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 text-destructive hover:text-destructive"
                onClick={clearHistory}
              >
                <Trash2 className="h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>

          {sessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">No Chat History</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Start a conversation with our AI Assistant at any store to get personalized
                recommendations and recipes.
              </p>
              <Link href="/stores">
                <Button className="mt-4 gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Browse Stores
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <ChatSessionCard key={session.id} session={session} formatTime={formatTime} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "orders" && (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{order.storeName}</h3>
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{order.items.join(", ")}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{order.id}</span>
                  <span>{order.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg font-bold text-foreground">${order.total.toFixed(2)}</p>
                <Button variant="outline" size="sm" className="gap-1.5">
                  Reorder
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "settings" && (
        <div className="space-y-4">
          <SettingsItem icon={User} label="Personal Information" description="Name, email, phone" />
          <SettingsItem icon={MapPin} label="Saved Addresses" description="Home, work, and more" />
          <SettingsItem icon={CreditCard} label="Payment Methods" description="Cards and wallets" />
          <SettingsItem icon={Bell} label="Notifications" description="Email, push, SMS" />
          <SettingsItem
            icon={LogOut}
            label="Sign Out"
            description="Log out of your account"
            destructive
          />
        </div>
      )}
    </div>
  )
}

function ChatSessionCard({
  session,
  formatTime,
}: {
  session: ChatSession
  formatTime: (date: Date) => string
}) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden sm:rounded-2xl">
      {/* Session Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-muted/50 sm:p-4"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 sm:h-10 sm:w-10">
            <Sparkles className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">{session.storeName}</h3>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground sm:gap-2 sm:text-xs">
              <Clock className="h-3 w-3" />
              {formatTime(session.createdAt)}
              <span className="hidden sm:inline">|</span>
              <span className="hidden sm:inline">{session.messages.length} messages</span>
            </div>
          </div>
        </div>
        <ChevronRight
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform sm:h-5 sm:w-5 ${
            isExpanded ? "rotate-90" : ""
          }`}
        />
      </button>

      {/* Expanded Messages */}
      {isExpanded && (
        <div className="border-t border-border bg-muted/30 p-3 sm:p-4">
          <div className="space-y-2 max-h-60 overflow-y-auto sm:max-h-80 sm:space-y-3">
            {session.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs sm:max-w-[80%] sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground border border-border"
                  }`}
                >
                  {msg.imageUrl && (
                    <div className="mb-2 overflow-hidden rounded-lg">
                      <Image
                        src={msg.imageUrl}
                        alt="Uploaded"
                        width={120}
                        height={80}
                        className="object-cover sm:h-[100px] sm:w-[150px]"
                      />
                    </div>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  <p className="mt-1 text-[9px] opacity-60 sm:text-[10px]">{formatTime(msg.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end sm:mt-4">
            <Link href={`/stores/${session.storeId}`}>
              <Button size="sm" variant="outline" className="gap-1 text-xs sm:gap-1.5 sm:text-sm">
                <span className="hidden sm:inline">Continue at</span> {session.storeName}
                <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

function SettingsItem({
  icon: Icon,
  label,
  description,
  destructive,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  description: string
  destructive?: boolean
}) {
  return (
    <button
      className={`flex w-full items-center justify-between rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:bg-muted/50 ${
        destructive ? "hover:border-destructive/50" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            destructive ? "bg-destructive/10" : "bg-muted"
          }`}
        >
          <Icon className={`h-5 w-5 ${destructive ? "text-destructive" : "text-muted-foreground"}`} />
        </div>
        <div>
          <p className={`font-medium ${destructive ? "text-destructive" : "text-foreground"}`}>
            {label}
          </p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </button>
  )
}
