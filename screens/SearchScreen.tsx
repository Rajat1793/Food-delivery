import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParams } from './HomeScreen';
import { RESTAURANTS } from './HomeScreen';
import s from '../styles/SearchScreen.styles';

const TRENDING = ['Carbonara', 'Lasagne', 'Ravioli'];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParams>>();

  const results = query.trim().length > 0
    ? RESTAURANTS.filter(
        r =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>🔍  Search</Text>
      </View>

      {/* Search input */}
      <View style={s.searchRow}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          style={s.searchInput}
          placeholder="Search pasta restaurants..."
          placeholderTextColor="#aaa"
          value={query}
          onChangeText={setQuery}
          autoFocus
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text style={s.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
        {query.trim().length === 0 ? (
          <>
            <Text style={s.sectionTitle}>🔥 Trending Searches</Text>
            <View style={s.trendingRow}>
              {TRENDING.map(t => (
                <TouchableOpacity key={t} style={s.trendChip} onPress={() => setQuery(t)}>
                  <Text style={s.trendText}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.sectionTitle}>🍝 All Restaurants</Text>
            {RESTAURANTS.map(r => (
              <TouchableOpacity
                key={r.id}
                style={s.card}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('RestaurantDetail', {
                    id: r.id, name: r.name, priceRange: r.priceRange,
                    emoji: r.emoji, cuisine: r.cuisine, rating: r.rating,
                    deliveryTime: r.deliveryTime,
                  })
                }
              >
                <View style={s.cardThumb}>
                  <Text style={s.cardEmoji}>{r.emoji}</Text>
                </View>
                <View style={s.cardInfo}>
                  <Text style={s.cardName}>{r.name}</Text>
                  <Text style={s.cardCuisine}>{r.cuisine}</Text>
                  <Text style={s.cardMeta}>⭐ {r.rating}  ·  🛵 {r.deliveryTime}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        ) : results.length === 0 ? (
          <View style={s.noResults}>
            <Text style={s.noResultsEmoji}>🍝</Text>
            <Text style={s.noResultsTitle}>No restaurants found</Text>
            <Text style={s.noResultsSub}>Try "Carbonara" or "Lasagne"</Text>
          </View>
        ) : (
          <>
            <Text style={s.sectionTitle}>{results.length} result{results.length !== 1 ? 's' : ''} for "{query}"</Text>
            {results.map(r => (
              <TouchableOpacity
                key={r.id}
                style={s.card}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('RestaurantDetail', {
                    id: r.id, name: r.name, priceRange: r.priceRange,
                    emoji: r.emoji, cuisine: r.cuisine, rating: r.rating,
                    deliveryTime: r.deliveryTime,
                  })
                }
              >
                <View style={s.cardThumb}>
                  <Text style={s.cardEmoji}>{r.emoji}</Text>
                </View>
                <View style={s.cardInfo}>
                  <Text style={s.cardName}>{r.name}</Text>
                  <Text style={s.cardCuisine}>{r.cuisine}</Text>
                  <Text style={s.cardMeta}>⭐ {r.rating}  ·  🛵 {r.deliveryTime}  ·  {r.priceRange}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

