import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  const deliveryFee = 2.99;
  const taxRate = 0.08;
  const subtotal = totalPrice;
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax;

  const handleCheckout = () => {
    Alert.alert(
      'Order Placed!',
      `Your order of $${total.toFixed(2)} has been placed successfully. You will receive a confirmation shortly.`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={24} color={Colors.light.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
        {totalItems > 0 && (
          <TouchableOpacity onPress={clearCart}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="cart-outline" size={48} color={Colors.light.mutedForeground} />
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add items from restaurants or grocery stores to get started
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.back()}
          >
            <Text style={styles.emptyButtonText}>Browse Stores</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* Cart Items */}
            {items.map(item => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                  {item.calories && (
                    <Text style={styles.itemCalories}>{item.calories} kcal</Text>
                  )}
                  <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                </View>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Ionicons
                      name={item.quantity === 1 ? 'trash-outline' : 'remove'}
                      size={16}
                      color={item.quantity === 1 ? Colors.light.error : Colors.light.foreground}
                    />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Ionicons name="add" size={16} color={Colors.light.foreground} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {/* Promo Code */}
            <TouchableOpacity style={styles.promoBox}>
              <Ionicons name="pricetag-outline" size={20} color={Colors.light.primary} />
              <Text style={styles.promoText}>Add promo code</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.mutedForeground} />
            </TouchableOpacity>

            {/* Order Summary */}
            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal ({totalItems} items)</Text>
                <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery Fee</Text>
                <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax</Text>
                <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
              </View>
            </View>

            {/* Delivery Address */}
            <View style={styles.addressSection}>
              <View style={styles.addressHeader}>
                <Ionicons name="location" size={20} color={Colors.light.primary} />
                <Text style={styles.addressTitle}>Delivery Address</Text>
              </View>
              <TouchableOpacity style={styles.addressCard}>
                <View style={styles.addressInfo}>
                  <Text style={styles.addressText}>123 Main Street, Apt 4B</Text>
                  <Text style={styles.addressSubtext}>New York, NY 10001</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.light.mutedForeground} />
              </TouchableOpacity>
            </View>

            {/* Payment Method */}
            <View style={styles.paymentSection}>
              <View style={styles.paymentHeader}>
                <Ionicons name="card" size={20} color={Colors.light.primary} />
                <Text style={styles.paymentTitle}>Payment Method</Text>
              </View>
              <TouchableOpacity style={styles.paymentCard}>
                <View style={styles.cardIcon}>
                  <Ionicons name="card" size={20} color="#FFFFFF" />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardText}>Visa ending in 4242</Text>
                  <Text style={styles.cardSubtext}>Expires 12/26</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.light.mutedForeground} />
              </TouchableOpacity>
            </View>

            <View style={{ height: 120 }} />
          </ScrollView>

          {/* Checkout Button */}
          <View style={styles.checkoutContainer}>
            <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
              <View style={styles.checkoutLeft}>
                <Text style={styles.checkoutTotal}>${total.toFixed(2)}</Text>
                <Text style={styles.checkoutItems}>{totalItems} items</Text>
              </View>
              <View style={styles.checkoutRight}>
                <Text style={styles.checkoutText}>Checkout</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          </View>
        </>
      )}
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
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  clearText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.error,
  },
  content: {
    padding: Spacing.lg,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing['4xl'],
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.muted,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xl,
  },
  emptyButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    marginBottom: Spacing.md,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
  },
  itemInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  itemName: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  itemCalories: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  itemPrice: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.light.primary,
    marginTop: 4,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.lg,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.light.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    paddingHorizontal: Spacing.md,
  },
  promoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    marginBottom: Spacing.lg,
  },
  promoText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.light.primary,
    fontWeight: '500',
  },
  summarySection: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    marginBottom: Spacing.lg,
  },
  summaryTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  summaryLabel: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
  summaryValue: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    marginTop: Spacing.sm,
    paddingTop: Spacing.md,
  },
  totalLabel: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  totalValue: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  addressSection: {
    marginBottom: Spacing.lg,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  addressTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  addressInfo: {
    flex: 1,
  },
  addressText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  addressSubtext: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
  paymentSection: {
    marginBottom: Spacing.lg,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  paymentTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  cardIcon: {
    width: 40,
    height: 28,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#1A1F71',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardInfo: {
    flex: 1,
  },
  cardText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  cardSubtext: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  checkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.light.primary,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  checkoutLeft: {},
  checkoutTotal: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  checkoutItems: {
    fontSize: FontSizes.xs,
    color: 'rgba(255,255,255,0.8)',
  },
  checkoutRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  checkoutText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
