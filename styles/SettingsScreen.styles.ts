import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9F9F9' },

  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 14, gap: 12,
  },
  menuBtn: { gap: 5, paddingRight: 4, paddingVertical: 4 },
  menuLine: { width: 24, height: 2.5, backgroundColor: '#1A1A1A', borderRadius: 2 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },

  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: '#aaa',
    letterSpacing: 1.2, marginBottom: 8, marginTop: 16, marginLeft: 4,
  },
  card: {
    backgroundColor: '#fff', borderRadius: 18, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  profileRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  avatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: BRAND, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '800' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  profileEmail: { fontSize: 13, color: '#888', marginTop: 2 },
  editBtn: {
    backgroundColor: BRAND_LIGHT, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 7,
  },
  editBtnText: { color: BRAND, fontSize: 13, fontWeight: '700' },

  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  toggleInfo: { flex: 1 },
  rowEmoji: { fontSize: 22 },
  rowLabel: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  rowSub: { fontSize: 12, color: '#888', marginTop: 1 },

  divider: { height: 1, backgroundColor: '#F5F5F5' },
  infoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  chevron: { fontSize: 20, color: '#ccc' },
  versionText: { fontSize: 13, color: '#aaa' },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 24,
    backgroundColor: '#FFF0F3', borderRadius: 16,
    paddingVertical: 14, paddingHorizontal: 16,
    borderWidth: 1, borderColor: '#FFD6DF',
  },
  logoutEmoji: { fontSize: 20 },
  logoutText: { flex: 1, fontSize: 15, color: '#D32F2F', fontWeight: '700' },
});
