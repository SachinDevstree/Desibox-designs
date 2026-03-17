import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  stores,
  getProductsForStore,
  getProductSections,
  getCategoriesFromProducts,
  Product,
} from '@/constants/data';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function StoreDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = stores.find(s => s.id === id);
  const products = getProductsForStore(id || '');
  const sections = getProductSections(products);
  const allCategories = getCategoriesFromProducts(products);
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { addItem, items } = useCart();
  
  const scrollViewRef = useRef<ScrollView>(null);

  if (!store) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Store not found</Text>
      </SafeAreaView>
    );
  }

  const filteredProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : null;

  const getItemQuantity = (productId: string) => {
    const item = items.find(i => i.id === productId);
    return item?.quantity || 0;
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    setMenuOpen(false);
  };

  const sectionIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
    festive: 'sparkles',
    featured: 'star',
    popular: 'flame',
    new: 'flash',
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.foreground} />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>{store.name}</Text>
            <View style={styles.headerMeta}>
              <Ionicons name="star" size={12} color={Colors.light.primary} />
              <Text style={styles.headerMetaText}>{store.rating}</Text>
              <Text style={styles.headerDot}>•</Text>
              <Text style={styles.headerMetaText}>{store.deliveryTime}</Text>
            </View>
          </View>
          
          <View style={styles.headerRight}>
            <TouchableOpacity 
              style={styles.menuButton} 
              onPress={() => setMenuOpen(true)}
            >
              <Ionicons name="menu" size={24} color={Colors.light.foreground} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.aiButton}
              onPress={() => router.push({
                pathname: '/ai-assistant',
                params: { storeId: store.id, storeName: store.name }
              })}
            >
              <Ionicons name="sparkles" size={20} color={Colors.light.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* Category Filter Pills */}
      {selectedCategory && (
        <View style={styles.filterBar}>
          <TouchableOpacity 
            style={styles.clearFilter}
            onPress={() => setSelectedCategory(null)}
          >
            <Ionicons name="close" size={16} color={Colors.light.primary} />
            <Text style={styles.clearFilterText}>{selectedCategory}</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Store Banner */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: store.banner || store.image }} style={styles.banner} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.bannerGradient}
          >
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>{store.name}</Text>
              <Text style={styles.bannerCuisine}>{store.cuisine}</Text>
              <View style={styles.bannerMeta}>
                <View style={styles.bannerMetaItem}>
                  <Ionicons name="star" size={14} color="#FFFFFF" />
                  <Text style={styles.bannerMetaText}>{store.rating}</Text>
                </View>
                <View style={styles.bannerMetaItem}>
                  <Ionicons name="time-outline" size={14} color="#FFFFFF" />
                  <Text style={styles.bannerMetaText}>{store.deliveryTime}</Text>
                </View>
                <View style={styles.bannerMetaItem}>
                  <Ionicons name="bicycle-outline" size={14} color="#FFFFFF" />
                  <Text style={styles.bannerMetaText}>${store.deliveryFee.toFixed(2)}</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* AI Suggestions Bar */}
        <View style={styles.aiSuggestionsBar}>
          <View style={styles.aiSuggestionsHeader}>
            <Ionicons name="sparkles" size={16} color={Colors.light.primary} />
            <Text style={styles.aiSuggestionsTitle}>AI Picks for You</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {products.slice(0, 4).map(product => (
              <TouchableOpacity
                key={product.id}
                style={styles.aiSuggestionCard}
                onPress={() => addItem(product)}
              >
                <Image source={{ uri: product.image }} style={styles.aiSuggestionImage} />
                <Text style={styles.aiSuggestionName} numberOfLines={1}>{product.name}</Text>
                <Text style={styles.aiSuggestionPrice}>${product.price.toFixed(2)}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Show filtered products or sections */}
        {filteredProducts ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{selectedCategory}</Text>
            <View style={styles.productsGrid}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getItemQuantity(product.id)}
                  onAdd={() => addItem(product)}
                />
              ))}
            </View>
          </View>
        ) : (
          <>
            {/* Product Sections */}
            {sections.map(section => (
              <View key={section.id} style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Ionicons
                    name={sectionIcons[section.id] || 'star'}
                    size={20}
                    color={Colors.light.primary}
                  />
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.sectionScroll}
                >
                  {section.products.map(product => (
                    <ProductCardCompact
                      key={product.id}
                      product={product}
                      quantity={getItemQuantity(product.id)}
                      onAdd={() => addItem(product)}
                    />
                  ))}
                </ScrollView>
              </View>
            ))}

            {/* All Categories */}
            {allCategories.map(category => {
              const categoryProducts = products.filter(p => p.category === category);
              return (
                <View key={category} style={styles.section}>
                  <Text style={styles.sectionTitle}>{category}</Text>
                  <View style={styles.productsGrid}>
                    {categoryProducts.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantity={getItemQuantity(product.id)}
                        onAdd={() => addItem(product)}
                      />
                    ))}
                  </View>
                </View>
              );
            })}
          </>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Cart Button */}
      <FloatingCartButton />

      {/* Side Menu Modal */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.menuOverlay}>
          <TouchableOpacity
            style={styles.menuBackdrop}
            activeOpacity={1}
            onPress={() => setMenuOpen(false)}
          />
          <View style={styles.menuContainer}>
            <SafeAreaView edges={['top']} style={styles.menuSafeArea}>
              <View style={styles.menuHeader}>
                <Text style={styles.menuTitle}>Menu</Text>
                <TouchableOpacity onPress={() => setMenuOpen(false)}>
                  <Ionicons name="close" size={24} color={Colors.light.foreground} />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Highlights Section */}
                <View style={styles.menuSection}>
                  <Text style={styles.menuSectionTitle}>Highlights</Text>
                  {sections.map(section => (
                    <TouchableOpacity
                      key={section.id}
                      style={styles.menuItem}
                      onPress={() => handleCategorySelect(null)}
                    >
                      <Ionicons
                        name={sectionIcons[section.id] || 'star'}
                        size={18}
                        color={Colors.light.primary}
                      />
                      <Text style={styles.menuItemText}>{section.title}</Text>
                      <Text style={styles.menuItemCount}>{section.products.length}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Categories Section */}
                <View style={styles.menuSection}>
                  <Text style={styles.menuSectionTitle}>Categories</Text>
                  <TouchableOpacity
                    style={[styles.menuItem, !selectedCategory && styles.menuItemActive]}
                    onPress={() => handleCategorySelect(null)}
                  >
                    <Ionicons name="grid-outline" size={18} color={Colors.light.mutedForeground} />
                    <Text style={[styles.menuItemText, !selectedCategory && styles.menuItemTextActive]}>
                      All Items
                    </Text>
                    <Text style={styles.menuItemCount}>{products.length}</Text>
                  </TouchableOpacity>
                  {allCategories.map(category => {
                    const count = products.filter(p => p.category === category).length;
                    const isActive = selectedCategory === category;
                    return (
                      <TouchableOpacity
                        key={category}
                        style={[styles.menuItem, isActive && styles.menuItemActive]}
                        onPress={() => handleCategorySelect(category)}
                      >
                        <Ionicons
                          name="folder-outline"
                          size={18}
                          color={isActive ? Colors.light.primary : Colors.light.mutedForeground}
                        />
                        <Text style={[styles.menuItemText, isActive && styles.menuItemTextActive]}>
                          {category}
                        </Text>
                        <Text style={styles.menuItemCount}>{count}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* AI Features */}
                <View style={styles.menuSection}>
                  <Text style={styles.menuSectionTitle}>AI Features</Text>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => {
                      setMenuOpen(false);
                      router.push({
                        pathname: '/ai-assistant',
                        params: { storeId: store.id, storeName: store.name }
                      });
                    }}
                  >
                    <Ionicons name="sparkles" size={18} color={Colors.light.primary} />
                    <Text style={styles.menuItemText}>AI Assistant</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => {
                      setMenuOpen(false);
                      router.push('/(tabs)/ai-features');
                    }}
                  >
                    <Ionicons name="calendar" size={18} color={Colors.light.primary} />
                    <Text style={styles.menuItemText}>Meal Planner</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </SafeAreaView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function ProductCard({
  product,
  quantity,
  onAdd,
}: {
  product: Product;
  quantity: number;
  onAdd: () => void;
}) {
  return (
    <View style={styles.productCard}>
      <Image source={{ uri: product.image }} style={styles.productImage} />
      {product.badge && (
        <View style={[styles.badge, styles[`badge_${product.badge}` as keyof typeof styles] as object]}>
          <Text style={styles.badgeText}>
            {product.badge.charAt(0).toUpperCase() + product.badge.slice(1)}
          </Text>
        </View>
      )}
      {product.discount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{product.discount}%</Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        {product.calories && (
          <Text style={styles.productCalories}>{product.calories} kcal</Text>
        )}
        <View style={styles.productFooter}>
          <View>
            <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
            )}
          </View>
          <TouchableOpacity style={styles.addButton} onPress={onAdd}>
            {quantity > 0 ? (
              <Text style={styles.addButtonQuantity}>{quantity}</Text>
            ) : (
              <Ionicons name="add" size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function ProductCardCompact({
  product,
  quantity,
  onAdd,
}: {
  product: Product;
  quantity: number;
  onAdd: () => void;
}) {
  return (
    <TouchableOpacity style={styles.compactCard} onPress={onAdd}>
      <Image source={{ uri: product.image }} style={styles.compactImage} />
      {product.badge && (
        <View style={[styles.compactBadge, styles[`badge_${product.badge}` as keyof typeof styles] as object]}>
          <Text style={styles.compactBadgeText}>
            {product.badge.charAt(0).toUpperCase() + product.badge.slice(1)}
          </Text>
        </View>
      )}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.compactGradient}
      >
        <Text style={styles.compactName} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.compactPrice}>${product.price.toFixed(2)}</Text>
      </LinearGradient>
      {quantity > 0 && (
        <View style={styles.compactQuantity}>
          <Text style={styles.compactQuantityText}>{quantity}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

function FloatingCartButton() {
  const { totalItems, totalPrice } = useCart();

  if (totalItems === 0) return null;

  return (
    <TouchableOpacity
      style={styles.floatingCart}
      onPress={() => router.push('/cart')}
    >
      <View style={styles.floatingCartLeft}>
        <View style={styles.floatingCartBadge}>
          <Text style={styles.floatingCartBadgeText}>{totalItems}</Text>
        </View>
        <Text style={styles.floatingCartText}>View Cart</Text>
      </View>
      <Text style={styles.floatingCartPrice}>${totalPrice.toFixed(2)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerSafeArea: {
    backgroundColor: Colors.light.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  backButton: {
    padding: Spacing.sm,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  headerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  headerMetaText: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  headerDot: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  menuButton: {
    padding: Spacing.sm,
  },
  aiButton: {
    padding: Spacing.sm,
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.full,
  },
  filterBar: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  clearFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  clearFilterText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.primary,
  },
  scrollContent: {
    paddingBottom: Spacing['4xl'],
  },
  bannerContainer: {
    height: 200,
    position: 'relative',
  },
  banner: {
    width: '100%',
    height: '100%',
  },
  bannerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
  },
  bannerContent: {},
  bannerTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerCuisine: {
    fontSize: FontSizes.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.sm,
  },
  bannerMeta: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  bannerMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bannerMetaText: {
    fontSize: FontSizes.sm,
    color: '#FFFFFF',
  },
  aiSuggestionsBar: {
    padding: Spacing.lg,
    backgroundColor: Colors.light.accent,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  aiSuggestionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  aiSuggestionsTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  aiSuggestionCard: {
    width: 100,
    marginRight: Spacing.md,
    alignItems: 'center',
  },
  aiSuggestionImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xs,
  },
  aiSuggestionName: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    color: Colors.light.foreground,
    textAlign: 'center',
  },
  aiSuggestionPrice: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  section: {
    padding: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  sectionScroll: {
    paddingRight: Spacing.lg,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  productCard: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  productImage: {
    width: '100%',
    height: 120,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  badge_new: {
    backgroundColor: '#3B82F6',
  },
  badge_popular: {
    backgroundColor: '#F59E0B',
  },
  badge_festive: {
    backgroundColor: '#EC4899',
  },
  badge_featured: {
    backgroundColor: '#8B5CF6',
  },
  badgeText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  discountBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.light.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  discountText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  productInfo: {
    padding: Spacing.md,
  },
  productName: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: 4,
  },
  productCalories: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
    marginBottom: Spacing.sm,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  originalPrice: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
    textDecorationLine: 'line-through',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonQuantity: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  compactCard: {
    width: 130,
    height: 130,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginRight: Spacing.md,
  },
  compactImage: {
    width: '100%',
    height: '100%',
  },
  compactBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  compactBadgeText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  compactGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.sm,
  },
  compactName: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  compactPrice: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  compactQuantity: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactQuantityText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  floatingCart: {
    position: 'absolute',
    bottom: Spacing.xl,
    left: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: Colors.light.primary,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingCartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  floatingCartBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  floatingCartBadgeText: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  floatingCartText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  floatingCartPrice: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  menuOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  menuBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  menuContainer: {
    width: SCREEN_WIDTH * 0.8,
    maxWidth: 320,
    backgroundColor: Colors.light.card,
  },
  menuSafeArea: {
    flex: 1,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  menuTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  menuSection: {
    padding: Spacing.lg,
  },
  menuSectionTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.mutedForeground,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.sm,
  },
  menuItemActive: {
    backgroundColor: Colors.light.accent,
  },
  menuItemText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
  },
  menuItemTextActive: {
    color: Colors.light.primary,
    fontWeight: '600',
  },
  menuItemCount: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
});
