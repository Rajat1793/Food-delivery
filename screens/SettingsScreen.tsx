import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { DrawerContext } from '../navigation/DrawerNavigator';
import s from '../styles/SettingsScreen.styles';
import { BRAND } from '../styles/colors';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const { openDrawer } = React.useContext(DrawerContext);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [newsletter, setNewsletter] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity style={s.menuBtn} onPress={openDrawer}>
          <View style={s.menuLine} />
          <View style={[s.menuLine, { width: 18 }]} />
          <View style={s.menuLine} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>

        {/* Account */}
        <Text style={s.sectionLabel}>ACCOUNT</Text>
        <View style={s.card}>
          <View style={s.profileRow}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{initials}</Text>
            </View>
            <View style={s.profileInfo}>
              <Text style={s.profileName}>{user?.name ?? 'Guest'}</Text>
              <Text style={s.profileEmail}>{user?.email ?? ''}</Text>
            </View>
            <TouchableOpacity style={s.editBtn}>
              <Text style={s.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Preferences */}
        <Text style={s.sectionLabel}>PREFERENCES</Text>
        <View style={s.card}>
          <ToggleRow
            emoji="🔔"
            label="Push Notifications"
            sub="Reminders & new recipes"
            value={notifications}
            onChange={setNotifications}
          />
          <View style={s.divider} />
          <ToggleRow
            emoji="🌙"
            label="Dark Mode"
            sub="Easy on the eyes at night"
            value={darkMode}
            onChange={setDarkMode}
          />
          <View style={s.divider} />
          <ToggleRow
            emoji="📬"
            label="Newsletter"
            sub="Weekly pasta recipes by email"
            value={newsletter}
            onChange={setNewsletter}
          />
        </View>

        {/* About */}
        <Text style={s.sectionLabel}>ABOUT</Text>
        <View style={s.card}>
          <ChevronRow emoji="🔒" label="Privacy Policy" />
          <View style={s.divider} />
          <ChevronRow emoji="❓" label="Help & Support" />
          <View style={s.divider} />
          <ChevronRow emoji="⭐" label="Rate the App" />
          <View style={s.divider} />
          <View style={s.infoRow}>
            <View style={s.rowLeft}>
              <Text style={s.rowEmoji}>📱</Text>
              <Text style={s.rowLabel}>Version</Text>
            </View>
            <Text style={s.versionText}>Pasta Book v1.0</Text>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <Text style={s.logoutEmoji}>🚪</Text>
          <Text style={s.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ToggleRow({
  emoji, label, sub, value, onChange,
}: {
  emoji: string; label: string; sub: string; value: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <View style={s.toggleRow}>
      <Text style={s.rowEmoji}>{emoji}</Text>
      <View style={s.toggleInfo}>
        <Text style={s.rowLabel}>{label}</Text>
        <Text style={s.rowSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#E0E0E0', true: BRAND }}
        thumbColor="#fff"
      />
    </View>
  );
}

function ChevronRow({ emoji, label }: { emoji: string; label: string }) {
  return (
    <TouchableOpacity style={s.infoRow} activeOpacity={0.6}>
      <View style={s.rowLeft}>
        <Text style={s.rowEmoji}>{emoji}</Text>
        <Text style={s.rowLabel}>{label}</Text>
      </View>
      <Text style={s.chevron}>›</Text>
    </TouchableOpacity>
  );
}

