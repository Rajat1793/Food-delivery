import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import s from '../styles/CartScreen.styles';

export default function CartScreen() {
  const navigation = useNavigation<any>();
  const { cart, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const handlePlaceOrder = () => {
    Alert.alert(
      '🎉 Order Placed!',
      'Your pasta is being prepared. Estimated delivery: 30 min.',
      [
        {
          text: 'Track Order',
          onPress: () => {
            clearCart();
            // reset HomeStack back to RestaurantList — demonstrates reset()
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'RestaurantList' }],
              })
            );
          },
        },
      ]
    );
  };

  if (cart.length === 0) {
    return (
      <SafeAreaView style={s.safe} edges={['bottom']}>
        <View style={s.empty}>
          <Text style={s.emptyEmoji}>🛒</Text>
          <Text style={s.emptyTitle}>Your cart is empty</Text>
          <Text style={s.emptySub}>Add some delicious pasta to get started</Text>
          <TouchableOpacity style={s.browseBtn} onPress={() => navigation.goBack()}>
            <Text style={s.browseBtnText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>

        {/* Restaurant label */}
        <View style={s.restaurantBanner}>
          <Text style={s.restaurantBannerText}>
            🏪  {cart[0]?.restaurantName ?? 'Restaurant'}
          </Text>
        </View>

        {/* Cart Items */}
        {cart.map(item => (
          <View key={item.id} style={s.item}>
            <View style={s.itemEmojiBg}>
              <Text style={s.itemEmoji}>{item.emoji}</Text>
            </View>
            <View style={s.itemInfo}>
              <Text style={s.itemName}>{item.name}</Text>
              <Text style={s.itemPrice}>€{(item.price * item.quantity).toFixed(2)}</Text>
            </View>
            <View style={s.qtyRow}>
              <TouchableOpacity
                style={s.qtyBtn}
                onPress={() => updateQuantity(item.id, item.quantity - 1)}
              >
                <Text style={s.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={s.qty}>{item.quantity}</Text>
              <TouchableOpacity
                style={[s.qtyBtn, s.qtyBtnAdd]}
                onPress={() => updateQuantity(item.id, item.quantity + 1)}
              >
                <Text style={[s.qtyBtnText, { color: '#fff' }]}>＋</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Delivery info */}
        <View style={s.deliveryCard}>
          <View style={s.deliveryRow}>
            <Text style={s.deliveryLabel}>🛵  Delivery fee</Text>
            <Text style={s.deliveryValue}>€2.50</Text>
          </View>
          <View style={s.deliveryRow}>
            <Text style={s.deliveryLabel}>⏱️  Estimated time</Text>
            <Text style={s.deliveryValue}>30–40 min</Text>
          </View>
        </View>

        {/* Summary */}
        <View style={s.summary}>
          <View style={s.summaryRow}>
            <Text style={s.summaryLabel}>Subtotal ({totalItems} items)</Text>
            <Text style={s.summaryValue}>€{totalPrice.toFixed(2)}</Text>
          </View>
          <View style={s.summaryRow}>
            <Text style={s.summaryLabel}>Delivery</Text>
            <Text style={s.summaryValue}>€2.50</Text>
          </View>
          <View style={s.divider} />
          <View style={s.summaryRow}>
            <Text style={s.totalLabel}>Total</Text>
            <Text style={s.totalValue}>€{(totalPrice + 2.5).toFixed(2)}</Text>
          </View>
        </View>

        {/* Clear cart */}
        <TouchableOpacity
          style={s.clearBtn}
          onPress={() =>
            Alert.alert('Clear cart?', 'Remove all items?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: clearCart },
            ])
          }
        >
          <Text style={s.clearBtnText}>Clear cart</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Place Order */}
      <View style={s.footer}>
        <TouchableOpacity style={s.orderBtn} onPress={handlePlaceOrder} activeOpacity={0.85}>
          <Text style={s.orderBtnText}>Place Order  ·  €{(totalPrice + 2.5).toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

