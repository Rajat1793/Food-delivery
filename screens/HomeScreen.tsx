import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import s from '../styles/HomeScreen.styles';
import { BRAND } from '../styles/colors';

export type HomeStackParams = {
  RestaurantList: undefined;
  RestaurantDetail: {
    id: string;
    name: string;
    priceRange: string;
    emoji: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
  };
  Cart: undefined;
};

const CATEGORIES = [
  { id: 'all', label: 'All', emoji: '🍽️' },
  { id: 'spaghetti', label: 'Spaghetti', emoji: '🍝' },
  { id: 'baked', label: 'Baked', emoji: '🫕' },
  { id: 'stuffed', label: 'Stuffed', emoji: '🥟' },
];

export const RESTAURANTS = [
  { id: '1', name: 'La Carbonara', cuisine: 'Roman Classics', emoji: '🍝', rating: 4.8, deliveryTime: '20–30 min', priceRange: '€€', tag: 'Most Popular', tagColor: '#FF6B6B', category: 'spaghetti' },
  { id: '2', name: 'Il Forno di Bologna', cuisine: 'Baked Pasta', emoji: '🫕', rating: 4.6, deliveryTime: '30–40 min', priceRange: '€€€', tag: 'Top Rated', tagColor: '#4CAF50', category: 'baked' },
  { id: '3', name: 'Casa Ravioli', cuisine: 'Handmade Stuffed Pasta', emoji: '🥟', rating: 4.9, deliveryTime: '25–35 min', priceRange: '€€€', tag: 'New', tagColor: '#2196F3', category: 'stuffed' },
];

const PROMOS = [
  { id: '1', title: '50% off first order', sub: 'Use code PASTA50', emoji: '🎉', bg: BRAND },
  { id: '2', title: 'Free delivery today', sub: 'Orders over €20', emoji: '🛵', bg: '#2C3E8B' },
];

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const { user } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParams>>();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const filtered = RESTAURANTS.filter(r => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory;
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <SafeAreaView style={s.safe} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={s.locationLabel}>Delivering to</Text>
            <TouchableOpacity style={s.locationRow}>
              <Text style={s.locationText}>📍 Rome, Italy</Text>
              <Text style={s.locationChevron}>  ▾</Text>
            </TouchableOpacity>
          </View>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
        </View>

        {/* Search */}
        <View style={s.searchRow}>
          <Text style={s.searchIcon}>🔍</Text>
          <TextInput
            style={s.searchInput}
            placeholder="Search restaurants or cuisine..."
            placeholderTextColor="#aaa"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={s.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Promo Banner */}
        <FlatList
          horizontal data={PROMOS} keyExtractor={p => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.promoList}
          renderItem={({ item }) => (
            <View style={[s.promoCard, { backgroundColor: item.bg }]}>
              <Text style={s.promoEmoji}>{item.emoji}</Text>
              <View>
                <Text style={s.promoTitle}>{item.title}</Text>
                <Text style={s.promoSub}>{item.sub}</Text>
              </View>
            </View>
          )}
        />

        {/* Category Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catList}>
          {CATEGORIES.map(c => (
            <TouchableOpacity
              key={c.id}
              style={[s.catChip, activeCategory === c.id && s.catChipActive]}
              onPress={() => setActiveCategory(c.id)}
            >
              <Text style={s.catEmoji}>{c.emoji}</Text>
              <Text style={[s.catLabel, activeCategory === c.id && s.catLabelActive]}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Section */}
        <View style={s.sectionHeader}>
          <Text style={s.sectionTitle}>Nearby Restaurants</Text>
          <Text style={s.sectionCount}>{filtered.length} places</Text>
        </View>

        {/* Restaurant cards */}
        {filtered.map(r => (
          <TouchableOpacity
            key={r.id}
            style={s.card}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('RestaurantDetail', {
                id: r.id, name: r.name, priceRange: r.priceRange,
                emoji: r.emoji, cuisine: r.cuisine, rating: r.rating, deliveryTime: r.deliveryTime,
              })
            }
          >
            <View style={s.cardThumb}>
              <Text style={s.cardThumbEmoji}>{r.emoji}</Text>
            </View>
            <View style={s.cardInfo}>
              <View style={s.cardRow}>
                <Text style={s.cardName}>{r.name}</Text>
                {r.tag && (
                  <View style={[s.tagBadge, { backgroundColor: r.tagColor + '22' }]}>
                    <Text style={[s.tagText, { color: r.tagColor }]}>{r.tag}</Text>
                  </View>
                )}
              </View>
              <Text style={s.cardCuisine}>{r.cuisine}</Text>
              <View style={s.cardMeta}>
                <Text style={s.metaText}>⭐ {r.rating}</Text>
                <Text style={s.metaDot}>·</Text>
                <Text style={s.metaText}>🛵 {r.deliveryTime}</Text>
                <Text style={s.metaDot}>·</Text>
                <Text style={s.metaText}>{r.priceRange}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
