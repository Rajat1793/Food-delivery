import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import s from '../styles/OnboardingScreen.styles';
import { useAuth } from '../context/AuthContext';

type AuthStackParams = {
  Onboarding: undefined;
  Login: undefined;
};

const FEATURES = [
  { emoji: '🍝', label: 'Handmade Pasta' },
  { emoji: '🛵', label: 'Fast Delivery' },
  { emoji: '👨‍🍳', label: 'Expert Chefs' },
];

export default function OnboardingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParams>>();
  const { completeOnboarding, user } = useAuth();

  return (
    <SafeAreaView style={s.safe}>
      {/* Background decorative circles */}
      <View style={s.circle1} />
      <View style={s.circle2} />
      <View style={s.circle3} />

      <View style={s.content}>
        {/* Hero */}
        <View style={s.hero}>
          <Text style={s.heroEmoji}>🍝</Text>
          <Text style={s.appName}>Pasta Pronto</Text>
          <Text style={s.tagline}>Authentic Italian pasta delivered to your door in 30 minutes</Text>
        </View>

        {/* Feature pills */}
        <View style={s.features}>
          {FEATURES.map(f => (
            <View key={f.label} style={s.featurePill}>
              <Text style={s.featureEmoji}>{f.emoji}</Text>
              <Text style={s.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        {/* Illustration card */}
        <View style={s.card}>
          <Text style={s.cardEmojis}>🍝  🫕  🥟  🍜</Text>
          <Text style={s.cardTitle}>Over 50 pasta dishes</Text>
          <Text style={s.cardSub}>Carbonara, Bolognese, Lasagne, Ravioli and more — straight from our kitchen</Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={s.getStartedBtn}
          onPress={async () => {
            await completeOnboarding();
            // If already logged in, App.tsx re-renders to DrawerNavigator automatically.
            // Only navigate to Login when there's no existing session.
            if (!user) navigation.replace('Login');
          }}
          activeOpacity={0.85}
        >
          <Text style={s.getStartedText}>Get Started  →</Text>
        </TouchableOpacity>

        <Text style={s.legal}>By continuing, you agree to our Terms & Privacy Policy</Text>
      </View>
    </SafeAreaView>
  );
}

