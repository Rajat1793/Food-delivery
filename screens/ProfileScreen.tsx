import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { DrawerContext } from '../navigation/DrawerNavigator';
import s from '../styles/ProfileScreen.styles';

const STATS = [
  { label: 'Orders', value: '12', emoji: '🧾' },
  { label: 'Favourites', value: '8', emoji: '❤️' },
  { label: 'Reviews', value: '5', emoji: '⭐' },
];

const ACHIEVEMENTS = [
  { emoji: '🍝', label: 'Pasta Lover' },
  { emoji: '🛵', label: 'Fast Delivery' },
  { emoji: '⭐', label: 'Top Reviewer' },
];

const MENU_ITEMS = [
  { emoji: '📍', label: 'Delivery Addresses' },
  { emoji: '💳', label: 'Payment Methods' },
  { emoji: '🔔', label: 'Notifications' },
];

export default function ProfileScreen() {
  const { user } = useAuth();
  const { openDrawer } = React.useContext(DrawerContext);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header with menu button */}
      <View style={s.header}>
        <Text style={s.headerTitle}>Profile</Text>
        {/* Hamburger opens the Drawer — accessible from Profile */}
        <TouchableOpacity style={s.menuBtn} onPress={openDrawer}>
          <View style={s.menuLine} />
          <View style={[s.menuLine, { width: 18 }]} />
          <View style={s.menuLine} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>

        {/* Avatar card */}
        <View style={s.avatarCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <Text style={s.userName}>{user?.name ?? 'Guest'}</Text>
          <Text style={s.userEmail}>{user?.email ?? ''}</Text>
          <View style={s.badge}>
            <Text style={s.badgeEmoji}>🍝</Text>
            <Text style={s.badgeText}>Pasta Enthusiast</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          {STATS.map(stat => (
            <View key={stat.label} style={s.statCard}>
              <Text style={s.statEmoji}>{stat.emoji}</Text>
              <Text style={s.statValue}>{stat.value}</Text>
              <Text style={s.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <Text style={s.sectionTitle}>Achievements</Text>
        <View style={s.achievementsGrid}>
          {ACHIEVEMENTS.map(a => (
            <View key={a.label} style={s.achievementChip}>
              <Text style={s.achievementEmoji}>{a.emoji}</Text>
              <Text style={s.achievementLabel}>{a.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <Text style={s.sectionTitle}>Account</Text>
        <View style={s.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity style={s.menuItem} activeOpacity={0.6}>
                <Text style={s.menuItemEmoji}>{item.emoji}</Text>
                <Text style={s.menuItemLabel}>{item.label}</Text>
                <Text style={s.menuItemChevron}>›</Text>
              </TouchableOpacity>
              {i < MENU_ITEMS.length - 1 && <View style={s.menuDivider} />}
            </React.Fragment>
          ))}
        </View>

        {/* Hint */}
        <Text style={s.hint}>Tap ☰ above to access My Orders, Settings & more</Text>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

