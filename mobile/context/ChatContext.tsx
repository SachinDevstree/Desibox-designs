import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUrl?: string;
  products?: Array<{
    id: string;
    name: string;
    price: number;
    image: string;
  }>;
}

export interface ChatSession {
  id: string;
  storeId: string;
  storeName: string;
  messages: ChatMessage[];
  createdAt: Date;
}

interface ChatContextType {
  sessions: ChatSession[];
  currentSession: ChatSession | null;
  startSession: (storeId: string, storeName: string) => string;
  addMessage: (sessionId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  getSessionsForStore: (storeId: string) => ChatSession[];
  clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);

  const startSession = useCallback((storeId: string, storeName: string) => {
    const sessionId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: sessionId,
      storeId,
      storeName,
      messages: [],
      createdAt: new Date(),
    };
    setSessions(prev => [...prev, newSession]);
    setCurrentSession(newSession);
    return sessionId;
  }, []);

  const addMessage = useCallback((sessionId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date(),
    };
    
    setSessions(prev =>
      prev.map(session =>
        session.id === sessionId
          ? { ...session, messages: [...session.messages, newMessage] }
          : session
      )
    );
    
    setCurrentSession(prev =>
      prev?.id === sessionId
        ? { ...prev, messages: [...prev.messages, newMessage] }
        : prev
    );
  }, []);

  const getSessionsForStore = useCallback((storeId: string) => {
    return sessions.filter(s => s.storeId === storeId);
  }, [sessions]);

  const clearHistory = useCallback(() => {
    setSessions([]);
    setCurrentSession(null);
  }, []);

  return (
    <ChatContext.Provider
      value={{
        sessions,
        currentSession,
        startSession,
        addMessage,
        getSessionsForStore,
        clearHistory,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
