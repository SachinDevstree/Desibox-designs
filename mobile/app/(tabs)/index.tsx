import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { stores, categories } from '@/constants/data';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  
  const featuredStores = stores.filter(s => s.featured);
  const restaurants = stores.filter(s => s.type === 'restaurant');
  const groceries = stores.filter(s => s.type === 'grocery');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/004-UC2kv6D2hMxt8SEuIB57UJ5mNTbWzt.png' }}
            style={styles.logo}
          />
          <View>
            <Text style={styles.greeting}>Deliver to</Text>
            <TouchableOpacity style={styles.locationRow}>
              <Ionicons name="location" size={14} color={Colors.light.primary} />
              <Text style={styles.location}>New York, NY</Text>
              <Ionicons name="chevron-down" size={14} color={Colors.light.foreground} />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.cartButton} onPress={() => router.push('/cart')}>
          <Ionicons name="cart-outline" size={24} color={Colors.light.foreground} />
          {totalItems > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.light.mutedForeground} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search restaurants, groceries..."
              placeholderTextColor={Colors.light.mutedForeground}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Hero Banner */}
        <TouchableOpacity style={styles.heroBanner} activeOpacity={0.9}>
          <LinearGradient
            colors={[Colors.light.primary, '#FF4D6D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <View style={styles.heroText}>
                <Text style={styles.heroTitle}>AI-Powered{'\n'}Food Delivery</Text>
                <Text style={styles.heroSubtitle}>
                  Meal planning, voice orders,{'\n'}and photo recipes
                </Text>
                <View style={styles.heroButton}>
                  <Text style={styles.heroButtonText}>Explore AI Features</Text>
                  <Ionicons name="sparkles" size={16} color={Colors.light.primary} />
                </View>
              </View>
              <View style={styles.heroImageContainer}>
                <Ionicons name="sparkles" size={80} color="rgba(255,255,255,0.3)" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity key={category.slug} style={styles.categoryItem}>
                <View style={styles.categoryIcon}>
                  <Ionicons 
                    name={category.icon as keyof typeof Ionicons.glyphMap} 
                    size={24} 
                    color={Colors.light.primary} 
                  />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* AI Features Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Features</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.aiCardsContainer}
          >
            <TouchableOpacity 
              style={[styles.aiCard, { backgroundColor: '#FEF3C7' }]}
              onPress={() => router.push('/(tabs)/ai-features')}
            >
              <View style={[styles.aiCardIcon, { backgroundColor: '#F59E0B' }]}>
                <Ionicons name="calendar" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.aiCardTitle}>Meal Planner</Text>
              <Text style={styles.aiCardDesc}>Weekly meal plans</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.aiCard, { backgroundColor: '#DBEAFE' }]}
              onPress={() => router.push('/(tabs)/ai-features')}
            >
              <View style={[styles.aiCardIcon, { backgroundColor: '#3B82F6' }]}>
                <Ionicons name="mic" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.aiCardTitle}>Voice Order</Text>
              <Text style={styles.aiCardDesc}>Order by speaking</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.aiCard, { backgroundColor: '#FCE7F3' }]}
              onPress={() => router.push('/(tabs)/ai-features')}
            >
              <View style={[styles.aiCardIcon, { backgroundColor: '#EC4899' }]}>
                <Ionicons name="camera" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.aiCardTitle}>Snap & Cook</Text>
              <Text style={styles.aiCardDesc}>Photo to recipe</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Featured Stores */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storesContainer}
          >
            {featuredStores.map((store) => (
              <TouchableOpacity
                key={store.id}
                style={styles.storeCardLarge}
                onPress={() => router.push(`/store/${store.id}`)}
              >
                <Image source={{ uri: store.image }} style={styles.storeImageLarge} />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.storeGradient}
                >
                  <View style={styles.storeInfo}>
                    <Text style={styles.storeNameLarge}>{store.name}</Text>
                    <Text style={styles.storeCuisine}>{store.cuisine}</Text>
                    <View style={styles.storeMetaRow}>
                      <View style={styles.ratingBadge}>
                        <Ionicons name="star" size={12} color="#FFFFFF" />
                        <Text style={styles.ratingText}>{store.rating}</Text>
                      </View>
                      <Text style={styles.deliveryTime}>{store.deliveryTime}</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Restaurants */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Restaurants</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {restaurants.map((store) => (
            <TouchableOpacity
              key={store.id}
              style={styles.storeCardRow}
              onPress={() => router.push(`/store/${store.id}`)}
            >
              <Image source={{ uri: store.image }} style={styles.storeImageRow} />
              <View style={styles.storeInfoRow}>
                <Text style={styles.storeName}>{store.name}</Text>
                <Text style={styles.storeCuisineRow}>{store.cuisine}</Text>
                <View style={styles.storeMetaRowSmall}>
                  <View style={styles.ratingBadgeSmall}>
                    <Ionicons name="star" size={10} color={Colors.light.primary} />
                    <Text style={styles.ratingTextSmall}>{store.rating}</Text>
                  </View>
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.metaText}>{store.deliveryTime}</Text>
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.metaText}>${store.deliveryFee.toFixed(2)} fee</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.mutedForeground} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Grocery Stores */}
        <View style={[styles.section, { marginBottom: 100 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Grocery</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {groceries.map((store) => (
            <TouchableOpacity
              key={store.id}
              style={styles.storeCardRow}
              onPress={() => router.push(`/store/${store.id}`)}
            >
              <Image source={{ uri: store.image }} style={styles.storeImageRow} />
              <View style={styles.storeInfoRow}>
                <Text style={styles.storeName}>{store.name}</Text>
                <Text style={styles.storeCuisineRow}>{store.cuisine}</Text>
                <View style={styles.storeMetaRowSmall}>
                  <View style={styles.ratingBadgeSmall}>
                    <Ionicons name="star" size={10} color={Colors.light.primary} />
                    <Text style={styles.ratingTextSmall}>{store.rating}</Text>
                  </View>
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.metaText}>{store.deliveryTime}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.mutedForeground} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
  },
  greeting: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  cartButton: {
    position: 'relative',
    padding: Spacing.sm,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.light.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  searchContainer: {
    padding: Spacing.lg,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
  },
  heroBanner: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
  },
  heroGradient: {
    padding: Spacing.xl,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: Spacing.sm,
  },
  heroSubtitle: {
    fontSize: FontSizes.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.lg,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  heroButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  heroImageContainer: {
    marginLeft: Spacing.lg,
  },
  section: {
    marginTop: Spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.foreground,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  categoriesContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.light.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  categoryName: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  aiCardsContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  aiCard: {
    width: 140,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginRight: Spacing.md,
  },
  aiCardIcon: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  aiCardTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: 2,
  },
  aiCardDesc: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  storesContainer: {
    paddingHorizontal: Spacing.lg,
  },
  storeCardLarge: {
    width: SCREEN_WIDTH * 0.7,
    height: 180,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
    marginRight: Spacing.md,
  },
  storeImageLarge: {
    width: '100%',
    height: '100%',
  },
  storeGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
  },
  storeInfo: {},
  storeNameLarge: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  storeCuisine: {
    fontSize: FontSizes.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.sm,
  },
  storeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.light.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  ratingText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  deliveryTime: {
    fontSize: FontSizes.xs,
    color: 'rgba(255,255,255,0.8)',
  },
  storeCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  storeImageRow: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.lg,
  },
  storeInfoRow: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  storeName: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  storeCuisineRow: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    marginBottom: Spacing.xs,
  },
  storeMetaRowSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  ratingBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingTextSmall: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  dot: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  metaText: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
});
