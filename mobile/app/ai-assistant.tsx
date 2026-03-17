import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { useChat, ChatMessage } from '@/context/ChatContext';
import { useCart } from '@/context/CartContext';
import { getProductsForStore } from '@/constants/data';

export default function AIAssistantScreen() {
  const { storeId = '', storeName = 'Store' } = useLocalSearchParams<{ storeId?: string; storeName?: string }>();
  const { startSession, addMessage, currentSession } = useChat();
  const { addItem } = useCart();
  const products = getProductsForStore(storeId);
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const sessionIdRef = useRef<string>('');

  useEffect(() => {
    // Start a new session
    const id = startSession(storeId, storeName);
    sessionIdRef.current = id;
    
    // Add welcome message
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      role: 'assistant',
      content: `Hi! I'm your AI assistant for ${storeName}. I can help you:\n\n• Find dishes based on your mood or cravings\n• Get recommendations\n• Learn about ingredients and calories\n• Build your perfect meal\n\nWhat are you in the mood for today?`,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    addMessage(sessionIdRef.current, userMessage);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(inputText.toLowerCase());
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.text,
        timestamp: new Date(),
        products: response.products,
      };
      setMessages(prev => [...prev, assistantMessage]);
      addMessage(sessionIdRef.current, assistantMessage);
      setIsTyping(false);
      
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 1500);
  };

  const generateResponse = (query: string): { text: string; products?: any[] } => {
    // Simple response logic - in production, this would call an AI API
    if (query.includes('popular') || query.includes('recommend')) {
      const popularItems = products.filter(p => p.badge === 'popular').slice(0, 3);
      return {
        text: `Here are our most popular items that customers love:`,
        products: popularItems.map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.image,
        })),
      };
    }
    
    if (query.includes('spicy') || query.includes('hot')) {
      return {
        text: `For spicy food lovers, I recommend our Chicken 65 or Lamb Rogan Josh. Both pack a flavorful punch! Would you like me to add either to your cart?`,
        products: products.filter(p => p.name.includes('Chicken') || p.name.includes('Lamb')).slice(0, 2).map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.image,
        })),
      };
    }
    
    if (query.includes('vegetarian') || query.includes('veg')) {
      const vegItems = products.filter(p => 
        p.name.includes('Paneer') || 
        p.name.includes('Dal') || 
        p.name.includes('Veg') ||
        p.name.includes('Palak')
      ).slice(0, 3);
      return {
        text: `Great choice! Here are our vegetarian favorites:`,
        products: vegItems.map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.image,
        })),
      };
    }
    
    if (query.includes('calories') || query.includes('healthy') || query.includes('light')) {
      const lowCalItems = products.filter(p => p.calories && p.calories < 350).slice(0, 3);
      return {
        text: `Looking for lighter options? These are all under 350 calories:`,
        products: lowCalItems.map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.image,
        })),
      };
    }
    
    if (query.includes('deal') || query.includes('offer') || query.includes('discount')) {
      const discountItems = products.filter(p => p.discount).slice(0, 3);
      if (discountItems.length > 0) {
        return {
          text: `Here are today's special deals:`,
          products: discountItems.map(p => ({
            id: p.id,
            name: p.name,
            price: p.price,
            image: p.image,
          })),
        };
      }
    }

    // Default response
    const randomProducts = products.slice(0, 3);
    return {
      text: `Based on what's popular at ${storeName}, here are some suggestions you might enjoy. Let me know if you want something specific - spicy, vegetarian, or low-calorie!`,
      products: randomProducts.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
      })),
    };
  };

  const handleAddToCart = (product: any) => {
    const fullProduct = products.find(p => p.id === product.id);
    if (fullProduct) {
      addItem(fullProduct);
    }
  };

  const quickPrompts = [
    "What's popular?",
    "Vegetarian options",
    "Something spicy",
    "Low calorie",
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={24} color={Colors.light.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.headerIcon}>
            <Ionicons name="sparkles" size={16} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <Text style={styles.headerSubtitle}>{storeName}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.push('/cart')}>
          <Ionicons name="cart-outline" size={24} color={Colors.light.foreground} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map(message => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.role === 'user' ? styles.userBubble : styles.assistantBubble,
            ]}
          >
            {message.role === 'assistant' && (
              <View style={styles.assistantIcon}>
                <Ionicons name="sparkles" size={12} color={Colors.light.primary} />
              </View>
            )}
            <Text style={[
              styles.messageText,
              message.role === 'user' ? styles.userText : styles.assistantText,
            ]}>
              {message.content}
            </Text>
            
            {message.products && message.products.length > 0 && (
              <View style={styles.productSuggestions}>
                {message.products.map(product => (
                  <View key={product.id} style={styles.productCard}>
                    <Image source={{ uri: product.image }} style={styles.productImage} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                      <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={() => handleAddToCart(product)}
                    >
                      <Ionicons name="add" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        {isTyping && (
          <View style={[styles.messageBubble, styles.assistantBubble]}>
            <View style={styles.assistantIcon}>
              <Ionicons name="sparkles" size={12} color={Colors.light.primary} />
            </View>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={[styles.typingDot, styles.typingDot2]} />
              <View style={[styles.typingDot, styles.typingDot3]} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.quickPromptsContainer}
          contentContainerStyle={styles.quickPromptsContent}
        >
          {quickPrompts.map((prompt, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickPrompt}
              onPress={() => {
                setInputText(prompt);
              }}
            >
              <Text style={styles.quickPromptText}>{prompt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask me anything..."
            placeholderTextColor={Colors.light.mutedForeground}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim()}
          >
            <Ionicons name="send" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  headerSubtitle: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing['4xl'],
  },
  messageBubble: {
    maxWidth: '85%',
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.light.primary,
    borderBottomRightRadius: BorderRadius.sm,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.card,
    borderBottomLeftRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  assistantIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.light.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  messageText: {
    fontSize: FontSizes.md,
    lineHeight: 22,
  },
  userText: {
    color: '#FFFFFF',
  },
  assistantText: {
    color: Colors.light.foreground,
  },
  productSuggestions: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
  },
  productImage: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  productPrice: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: Spacing.xs,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.mutedForeground,
    opacity: 0.4,
  },
  typingDot2: {
    opacity: 0.6,
  },
  typingDot3: {
    opacity: 0.8,
  },
  quickPromptsContainer: {
    maxHeight: 50,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  quickPromptsContent: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  quickPrompt: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  quickPromptText: {
    fontSize: FontSizes.sm,
    color: Colors.light.foreground,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Spacing.md,
    backgroundColor: Colors.light.card,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.xl,
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});
