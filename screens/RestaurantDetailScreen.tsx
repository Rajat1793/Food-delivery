import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { useCart } from '../context/CartContext';
import type { HomeStackParams } from './HomeScreen';
import s from '../styles/RestaurantDetailScreen.styles';

type MenuSection = {
  title: string;
  items: { id: string; name: string; desc: string; price: number; emoji: string }[];
};

const MENUS: Record<string, MenuSection[]> = {
  '1': [
    {
      title: '🍝 Pasta',
      items: [
        { id: 'c1', name: 'Spaghetti Carbonara', desc: 'Guanciale, egg, Pecorino, black pepper', price: 14, emoji: '🍝' },
        { id: 'c2', name: 'Cacio e Pepe', desc: 'Tonnarelli, Pecorino Romano, black pepper', price: 12, emoji: '🍝' },
        { id: 'c3', name: 'Amatriciana', desc: 'Guanciale, San Marzano tomatoes, Pecorino', price: 13, emoji: '🍝' },
      ],
    },
  ],
  '2': [
    {
      title: '🫕 Baked Pasta',
      items: [
        { id: 'b1', name: 'Lasagne al Forno', desc: 'Beef ragù, béchamel, Parmigiano', price: 16, emoji: '🫕' },
        { id: 'b2', name: 'Pasta al Forno', desc: 'Rigatoni, mozzarella, tomato, salami', price: 14, emoji: '🫕' },
        { id: 'b3', name: 'Cannelloni', desc: 'Filled with ricotta and spinach', price: 15, emoji: '🫕' },
      ],
    },
  ],
  '3': [
    {
      title: '🥟 Stuffed Pasta',
      items: [
        { id: 'r1', name: 'Ravioli di Ricotta', desc: 'Ricotta, spinach, sage butter', price: 16, emoji: '🥟' },
        { id: 'r2', name: 'Tortellini in Brodo', desc: 'Classic Bologna-style in beef broth', price: 14, emoji: '🥟' },
        { id: 'r3', name: 'Agnolotti del Plin', desc: 'Piemontese style with roast meat', price: 18, emoji: '🥟' },
      ],
    },
  ],
};

const FALLBACK_MENU: MenuSection[] = [
  {
    title: '🍝 Pasta',
    items: [
      { id: 'f1', name: 'Pasta del Giorno', desc: "Chef's daily pasta creation", price: 13, emoji: '🍝' },
      { id: 'f2', name: 'Pasta al Pesto', desc: 'Trofie, basil pesto, pine nuts', price: 12, emoji: '🌿' },
      { id: 'f3', name: 'Pasta Primavera', desc: 'Seasonal vegetables, olive oil, garlic', price: 11, emoji: '🥦' },
    ],
  },
];

export default function RestaurantDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParams>>();
  const route = useRoute<RouteProp<HomeStackParams, 'RestaurantDetail'>>();
  const { id, name, priceRange, emoji, cuisine, rating, deliveryTime } = route.params;
  const { addItem, totalItems } = useCart();
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const menu = MENUS[id] ?? FALLBACK_MENU;

  const handleAdd = (item: { id: string; name: string; price: number; emoji: string }) => {
    addItem({ id: item.id, name: item.name, price: item.price, emoji: item.emoji, restaurantName: name });
    setAdded(prev => ({ ...prev, [item.id]: true }));
  };

  return (
    <SafeAreaView style={s.safe} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>

        {/* Hero */}
        <View style={s.hero}>
          <View style={s.heroEmoji}>
            <Text style={s.heroEmojiText}>{emoji}</Text>
          </View>
          <Text style={s.heroName}>{name}</Text>
          <Text style={s.heroCuisine}>{cuisine}</Text>
          <View style={s.heroMeta}>
            <Text style={s.metaChip}>⭐ {rating}</Text>
            <Text style={s.metaChip}>🛵 {deliveryTime}</Text>
            <Text style={s.metaChip}>{priceRange}</Text>
          </View>
        </View>

        {/* Menu Sections */}
        {menu.map(section => (
          <View key={section.title} style={s.section}>
            <Text style={s.sectionTitle}>{section.title}</Text>
            {section.items.map(item => (
              <View key={item.id} style={s.menuItem}>
                <View style={s.menuItemEmoji}>
                  <Text style={s.menuItemEmojiText}>{item.emoji}</Text>
                </View>
                <View style={s.menuItemInfo}>
                  <Text style={s.menuItemName}>{item.name}</Text>
                  <Text style={s.menuItemDesc}>{item.desc}</Text>
                  <Text style={s.menuItemPrice}>€{item.price.toFixed(2)}</Text>
                </View>
                <TouchableOpacity
                  style={[s.addBtn, added[item.id] && s.addBtnAdded]}
                  onPress={() => handleAdd(item)}
                  activeOpacity={0.8}
                >
                  <Text style={s.addBtnText}>{added[item.id] ? '✓' : '＋'}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <View style={s.cartBar}>
          <TouchableOpacity
            style={s.cartBtn}
            onPress={() => navigation.navigate('Cart')}
            activeOpacity={0.85}
          >
            <View style={s.cartBadge}>
              <Text style={s.cartBadgeText}>{totalItems}</Text>
            </View>
            <Text style={s.cartBtnText}>View Cart</Text>
            <Text style={s.cartBtnArrow}>→</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
