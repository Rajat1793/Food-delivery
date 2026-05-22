import { StyleSheet } from 'react-native';
import { BRAND } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FDF5F9' },

  circle1: {
    position: 'absolute', width: 300, height: 300, borderRadius: 150,
    backgroundColor: 'rgba(139,58,98,0.07)', top: -80, right: -80,
  },
  circle2: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(139,58,98,0.05)', bottom: 100, left: -60,
  },
  circle3: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(139,58,98,0.08)', top: 200, left: 20,
  },

  content: {
    flex: 1, paddingHorizontal: 28, paddingTop: 32, paddingBottom: 24,
    justifyContent: 'space-between',
  },

  hero: { alignItems: 'center', marginBottom: 8 },
  heroEmoji: { fontSize: 72, marginBottom: 16 },
  appName: { fontSize: 36, fontWeight: '900', color: BRAND, letterSpacing: -0.5, marginBottom: 10 },
  tagline: {
    fontSize: 16, color: '#555', textAlign: 'center',
    lineHeight: 24, paddingHorizontal: 12,
  },

  features: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'center', gap: 10, marginVertical: 8,
  },
  featurePill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', borderRadius: 24,
    paddingHorizontal: 14, paddingVertical: 8,
    shadowColor: BRAND, shadowOpacity: 0.1,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  featureEmoji: { fontSize: 16 },
  featureLabel: { fontSize: 13, fontWeight: '600', color: '#333' },

  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 22, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardEmojis: { fontSize: 32, marginBottom: 12, letterSpacing: 6 },
  cardTitle: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', marginBottom: 6 },
  cardSub: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 21 },

  getStartedBtn: {
    backgroundColor: BRAND, borderRadius: 16, paddingVertical: 18,
    alignItems: 'center',
    shadowColor: BRAND, shadowOpacity: 0.35,
    shadowRadius: 12, shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  getStartedText: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },

  legal: { fontSize: 12, color: '#aaa', textAlign: 'center', marginTop: 8 },
});
