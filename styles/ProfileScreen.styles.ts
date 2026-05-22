import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },
  menuBtn: { gap: 5, paddingVertical: 4, paddingLeft: 8 },
  menuLine: { width: 24, height: 2.5, backgroundColor: '#1A1A1A', borderRadius: 2 },

  scroll: { paddingBottom: 30 },

  avatarCard: {
    backgroundColor: BRAND, margin: 20, borderRadius: 24, padding: 24,
    alignItems: 'center', overflow: 'hidden',
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800' },
  userName: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 3 },
  userEmail: { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginBottom: 14 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 6,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)',
  },
  badgeEmoji: { fontSize: 14 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  statsRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 16, paddingVertical: 14, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  statEmoji: { fontSize: 20, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '800', color: '#1A1A1A' },
  statLabel: { fontSize: 10, color: '#888', marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 20, marginBottom: 12 },

  achievementsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 10,
    paddingHorizontal: 20, marginBottom: 24,
  },
  achievementChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 8,
    borderWidth: 1, borderColor: '#F0F0F0',
  },
  achievementEmoji: { fontSize: 16 },
  achievementLabel: { fontSize: 12, fontWeight: '600', color: '#333' },

  menuCard: {
    backgroundColor: '#fff', borderRadius: 18, marginHorizontal: 20, marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuItemEmoji: { fontSize: 22 },
  menuItemLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  menuItemChevron: { fontSize: 20, color: '#ccc' },
  menuDivider: { height: 1, backgroundColor: '#F5F5F5', marginHorizontal: 14 },

  hint: { fontSize: 12, color: '#bbb', textAlign: 'center', paddingHorizontal: 40 },
});
