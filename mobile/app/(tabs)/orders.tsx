import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';

// Mock order data - in production, this would come from an API
const orders = [
  {
    id: 'ord-001',
    storeName: 'Punjabi Dhaba',
    storeImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200',
    date: 'Today, 2:30 PM',
    status: 'delivered',
    total: 35.47,
    items: ['Butter Chicken', 'Garlic Naan (2)', 'Mango Lassi'],
  },
  {
    id: 'ord-002',
    storeName: 'Biryani House',
    storeImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200',
    date: 'Yesterday, 7:15 PM',
    status: 'delivered',
    total: 28.97,
    items: ['Hyderabadi Biryani', 'Raita', 'Gulab Jamun'],
  },
  {
    id: 'ord-003',
    storeName: 'Spice Bazaar',
    storeImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200',
    date: 'Mar 12, 4:00 PM',
    status: 'delivered',
    total: 42.95,
    items: ['Basmati Rice (5 lb)', 'Garam Masala', 'Ghee (32 oz)'],
  },
];

export default function OrdersScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="receipt-outline" size={48} color={Colors.light.mutedForeground} />
          </View>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtitle}>
            Start exploring restaurants and grocery stores to place your first order
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push('/(tabs)/')}
          >
            <Text style={styles.emptyButtonText}>Browse Stores</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {orders.map(order => (
            <TouchableOpacity key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Image source={{ uri: order.storeImage }} style={styles.storeImage} />
                <View style={styles.orderInfo}>
                  <Text style={styles.storeName}>{order.storeName}</Text>
                  <Text style={styles.orderDate}>{order.date}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Ionicons
                    name={order.status === 'delivered' ? 'checkmark-circle' : 'time'}
                    size={14}
                    color={order.status === 'delivered' ? Colors.light.success : Colors.light.warning}
                  />
                  <Text style={[
                    styles.statusText,
                    { color: order.status === 'delivered' ? Colors.light.success : Colors.light.warning }
                  ]}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Text>
                </View>
              </View>

              <View style={styles.orderItems}>
                <Text style={styles.itemsText} numberOfLines={2}>
                  {order.items.join(', ')}
                </Text>
              </View>

              <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>${order.total.toFixed(2)}</Text>
                <View style={styles.orderActions}>
                  <TouchableOpacity style={styles.reorderButton}>
                    <Ionicons name="refresh" size={16} color={Colors.light.primary} />
                    <Text style={styles.reorderText}>Reorder</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.viewButton}>
                    <Text style={styles.viewText}>View Details</Text>
                    <Ionicons name="chevron-forward" size={16} color={Colors.light.mutedForeground} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          <View style={{ height: 100 }} />
        </ScrollView>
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
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.light.foreground,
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
  orderCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  storeImage: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
  },
  orderInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  storeName: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  orderDate: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  orderItems: {
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  itemsText: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    lineHeight: 20,
  },
  orderFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  orderTotal: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  orderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  reorderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.accent,
  },
  reorderText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewText: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
});
