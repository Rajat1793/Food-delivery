import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import s from '../styles/OrdersScreen.styles';

const PAST_ORDERS = [
  { id: 'o1', restaurant: 'La Carbonara', items: ['Spaghetti Carbonara', 'Cacio e Pepe'], total: '€28.50', date: '20 May 2026', emoji: '🍝', status: 'Delivered' },
  { id: 'o2', restaurant: 'Casa Ravioli', items: ['Ravioli di Ricotta', 'Tortellini in Brodo'], total: '€32.00', date: '18 May 2026', emoji: '🥟', status: 'Delivered' },
  { id: 'o3', restaurant: 'Il Forno di Bologna', items: ['Lasagne al Forno'], total: '€18.50', date: '12 May 2026', emoji: '🫕', status: 'Delivered' },
];

export default function OrdersScreen() {
  const [tab, setTab] = useState<'active' | 'past'>('active');
  const { cart, totalItems, totalPrice } = useCart();

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>🧾  My Orders</Text>
      </View>

      {/* Tabs */}
      <View style={s.tabs}>
        <TouchableOpacity
          style={[s.tabBtn, tab === 'active' && s.tabBtnActive]}
          onPress={() => setTab('active')}
        >
          <Text style={[s.tabText, tab === 'active' && s.tabTextActive]}>
            Active {totalItems > 0 && <Text style={s.tabBadge}> {totalItems}</Text>}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.tabBtn, tab === 'past' && s.tabBtnActive]}
          onPress={() => setTab('past')}
        >
          <Text style={[s.tabText, tab === 'past' && s.tabTextActive]}>Past Orders</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
        {tab === 'active' ? (
          cart.length === 0 ? (
            <View style={s.empty}>
              <Text style={s.emptyEmoji}>🛵</Text>
              <Text style={s.emptyTitle}>No active orders</Text>
              <Text style={s.emptySub}>Your active orders will appear here</Text>
            </View>
          ) : (
            <View style={s.activeCard}>
              <View style={s.activeHeader}>
                <Text style={s.activeStatus}>🟡  Preparing your order</Text>
                <Text style={s.activeEta}>~30 min</Text>
              </View>
              <View style={s.activeDivider} />
              <Text style={s.activeRestaurant}>{cart[0]?.restaurantName}</Text>
              {cart.map(item => (
                <View key={item.id} style={s.activeItem}>
                  <Text style={s.activeItemEmoji}>{item.emoji}</Text>
                  <Text style={s.activeItemName}>{item.name} × {item.quantity}</Text>
                  <Text style={s.activeItemPrice}>€{(item.price * item.quantity).toFixed(2)}</Text>
                </View>
              ))}
              <View style={s.activeDivider} />
              <View style={s.activeTotal}>
                <Text style={s.activeTotalLabel}>Total</Text>
                <Text style={s.activeTotalValue}>€{(totalPrice + 2.5).toFixed(2)}</Text>
              </View>
            </View>
          )
        ) : (
          PAST_ORDERS.map(order => (
            <View key={order.id} style={s.pastCard}>
              <View style={s.pastHeader}>
                <View style={s.pastThumb}>
                  <Text style={s.pastEmoji}>{order.emoji}</Text>
                </View>
                <View style={s.pastInfo}>
                  <Text style={s.pastRestaurant}>{order.restaurant}</Text>
                  <Text style={s.pastDate}>{order.date}</Text>
                </View>
                <View style={s.deliveredBadge}>
                  <Text style={s.deliveredText}>✓ {order.status}</Text>
                </View>
              </View>
              <Text style={s.pastItems}>{order.items.join(', ')}</Text>
              <View style={s.pastFooter}>
                <Text style={s.pastTotal}>{order.total}</Text>
                <TouchableOpacity style={s.reorderBtn}>
                  <Text style={s.reorderText}>Reorder</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

