"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  imageUrl?: string
  products?: {
    id: string
    name: string
    price: number
    image: string
  }[]
}

export interface ChatSession {
  id: string
  storeId: string
  storeName: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

interface ChatHistoryContextType {
  sessions: ChatSession[]
  currentSession: ChatSession | null
  startSession: (storeId: string, storeName: string) => string
  addMessage: (sessionId: string, message: Omit<ChatMessage, "id" | "timestamp">) => void
  getSession: (sessionId: string) => ChatSession | undefined
  getSessionsForStore: (storeId: string) => ChatSession[]
  clearHistory: () => void
}

const ChatHistoryContext = createContext<ChatHistoryContextType | undefined>(undefined)

export function ChatHistoryProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null)

  const startSession = useCallback((storeId: string, storeName: string) => {
    const sessionId = `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    const newSession: ChatSession = {
      id: sessionId,
      storeId,
      storeName,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setSessions((prev) => [newSession, ...prev])
    setCurrentSession(newSession)
    return sessionId
  }, [])

  const addMessage = useCallback(
    (sessionId: string, message: Omit<ChatMessage, "id" | "timestamp">) => {
      const newMessage: ChatMessage = {
        ...message,
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date(),
      }

      setSessions((prev) =>
        prev.map((session) =>
          session.id === sessionId
            ? {
                ...session,
                messages: [...session.messages, newMessage],
                updatedAt: new Date(),
              }
            : session
        )
      )

      setCurrentSession((prev) =>
        prev?.id === sessionId
          ? { ...prev, messages: [...prev.messages, newMessage], updatedAt: new Date() }
          : prev
      )
    },
    []
  )

  const getSession = useCallback(
    (sessionId: string) => sessions.find((s) => s.id === sessionId),
    [sessions]
  )

  const getSessionsForStore = useCallback(
    (storeId: string) => sessions.filter((s) => s.storeId === storeId),
    [sessions]
  )

  const clearHistory = useCallback(() => {
    setSessions([])
    setCurrentSession(null)
  }, [])

  return (
    <ChatHistoryContext.Provider
      value={{
        sessions,
        currentSession,
        startSession,
        addMessage,
        getSession,
        getSessionsForStore,
        clearHistory,
      }}
    >
      {children}
    </ChatHistoryContext.Provider>
  )
}

export function useChatHistory() {
  const context = useContext(ChatHistoryContext)
  if (!context) throw new Error("useChatHistory must be used within a ChatHistoryProvider")
  return context
}
