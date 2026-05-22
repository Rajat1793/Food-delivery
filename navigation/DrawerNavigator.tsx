import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TabNavigator from './TabNavigator';
import { useAuth } from '../context/AuthContext';
import SettingsScreen from '../screens/SettingsScreen';
import styles from '../styles/DrawerNavigator.styles';
import { BRAND_LIGHT } from '../styles/colors';

const DRAWER_WIDTH = 300;

const NAV_SECTIONS = [
  {
    title: 'ORDERS',
    items: [
      { label: 'My Orders', emoji: '🧾', bg: '#FFF0F5' },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      { label: 'Settings', emoji: '⚙️', bg: '#F5F5F5' },
      { label: 'Help', emoji: '❓', bg: '#F0F4FF' },
    ],
  },
];

export const DrawerContext = React.createContext<{
  openDrawer: () => void;
  closeDrawer: () => void;
  navigateTo: (view: string) => void;
}>({ openDrawer: () => {}, closeDrawer: () => {}, navigateTo: () => {} });

export default function DrawerNavigator() {
  const { user, logout } = useAuth();
  const [active, setActive] = useState('Home');
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const openDrawer = () => {
    setVisible(true);
    Animated.parallel([
      Animated.timing(translateX, { toValue: 0, duration: 280, useNativeDriver: true }),
      Animated.timing(backdropOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
    ]).start();
  };

  const closeDrawer = () => {
    Animated.parallel([
      Animated.timing(translateX, { toValue: -DRAWER_WIDTH, duration: 240, useNativeDriver: true }),
      Animated.timing(backdropOpacity, { toValue: 0, duration: 240, useNativeDriver: true }),
    ]).start(() => setVisible(false));
  };

  const renderMainContent = () => {
    switch (active) {
      case 'Settings': return <SettingsScreen />;
      default: return <TabNavigator />;
    }
  };

  return (
    <DrawerContext.Provider value={{ openDrawer, closeDrawer, navigateTo: setActive }}>
      <View style={styles.root}>
        {renderMainContent()}

        {visible && (
          <>
            <TouchableWithoutFeedback onPress={closeDrawer}>
              <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
            </TouchableWithoutFeedback>

            <Animated.View style={[styles.drawer, { transform: [{ translateX }] }]}>
              <SafeAreaView style={styles.drawerInner} edges={['top', 'bottom']}>

                {/* ── Header ── */}
                <View style={styles.header}>
                  {/* Decorative circles */}
                  <View style={styles.decCircle1} />
                  <View style={styles.decCircle2} />

                  {/* Close button */}
                  <TouchableOpacity style={styles.closeBtn} onPress={closeDrawer}>
                    <Text style={styles.closeBtnText}>✕</Text>
                  </TouchableOpacity>

                  {/* Avatar */}
                  <View style={styles.avatarRing}>
                    <View style={styles.avatarCircle}>
                      <Text style={styles.avatarText}>{initials}</Text>
                    </View>
                  </View>
                  <Text style={styles.userName}>{user?.name ?? 'Guest'}</Text>
                  <Text style={styles.userEmail}>{user?.email ?? ''}</Text>

                  {/* Badge */}
                  <View style={styles.badge}>
                    <Text style={styles.badgeEmoji}>🍝</Text>
                    <Text style={styles.badgeText}>Pasta Pronto</Text>
                  </View>
                </View>

                {/* ── Stats Row ── */}
                <View style={styles.statsRow}>
                  {[
                    { value: '24', label: 'Recipes', emoji: '📖' },
                    { value: '8', label: 'Mastered', emoji: '⭐' },
                    { value: '5d', label: 'Streak', emoji: '🔥' },
                  ].map((s) => (
                    <View key={s.label} style={styles.statCard}>
                      <Text style={styles.statEmoji}>{s.emoji}</Text>
                      <Text style={styles.statValue}>{s.value}</Text>
                      <Text style={styles.statLabel}>{s.label}</Text>
                    </View>
                  ))}
                </View>

                {/* ── Nav Sections ── */}
                <ScrollView
                  style={styles.navScroll}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.navContent}
                >
                  {NAV_SECTIONS.map((section) => (
                    <View key={section.title} style={styles.section}>
                      <Text style={styles.sectionTitle}>{section.title}</Text>
                      {section.items.map((item) => {
                        const isActive = active === item.label;
                        return (
                          <TouchableOpacity
                            key={item.label}
                            style={[styles.navItem, isActive && styles.navItemActive]}
                            onPress={() => { setActive(item.label); closeDrawer(); }}
                            activeOpacity={0.7}
                          >
                            {isActive && <View style={styles.activeBar} />}
                            <View style={[styles.iconBox, { backgroundColor: isActive ? BRAND_LIGHT : item.bg }]}>
                              <Text style={styles.navEmoji}>{item.emoji}</Text>
                            </View>
                            <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                              {item.label}
                            </Text>
                            {isActive && <Text style={styles.navChevron}>›</Text>}
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ))}
                </ScrollView>

                {/* ── Footer ── */}
                <View style={styles.footer}>
                  <View style={styles.footerDivider} />
                  <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => { closeDrawer(); setTimeout(logout, 260); }}
                    activeOpacity={0.8}
                  >
                    <View style={styles.logoutIconBox}>
                      <Text style={styles.logoutEmoji}>🚪</Text>
                    </View>
                    <Text style={styles.logoutLabel}>Log Out</Text>
                    <Text style={styles.logoutArrow}>›</Text>
                  </TouchableOpacity>
                  <Text style={styles.version}>Pasta Book v1.0</Text>
                </View>

              </SafeAreaView>
            </Animated.View>
          </>
        )}
      </View>
    </DrawerContext.Provider>
  );
}

