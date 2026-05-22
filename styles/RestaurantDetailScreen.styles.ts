import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  scroll: { paddingBottom: 24 },

  hero: {
    backgroundColor: '#fff', alignItems: 'center', paddingVertical: 28, paddingHorizontal: 20,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0', marginBottom: 8,
  },
  heroEmoji: {
    width: 90, height: 90, borderRadius: 26,
    backgroundColor: BRAND_LIGHT, alignItems: 'center', justifyContent: 'center', marginBottom: 14,
  },
  heroEmojiText: { fontSize: 50 },
  heroName: { fontSize: 24, fontWeight: '800', color: '#1A1A1A', marginBottom: 4 },
  heroCuisine: { fontSize: 14, color: '#777', marginBottom: 12 },
  heroMeta: { flexDirection: 'row', gap: 10 },
  metaChip: {
    backgroundColor: '#F5F5F5', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 5,
    fontSize: 13, color: '#444', fontWeight: '600',
  },

  section: { marginBottom: 8 },
  sectionTitle: {
    fontSize: 16, fontWeight: '800', color: '#1A1A1A',
    paddingHorizontal: 20, paddingVertical: 12,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
  },

  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 14, gap: 14,
    borderBottomWidth: 1, borderBottomColor: '#F8F8F8',
  },
  menuItemEmoji: {
    width: 56, height: 56, borderRadius: 14,
    backgroundColor: BRAND_LIGHT, alignItems: 'center', justifyContent: 'center',
  },
  menuItemEmojiText: { fontSize: 26 },
  menuItemInfo: { flex: 1 },
  menuItemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 3 },
  menuItemDesc: { fontSize: 12, color: '#888', marginBottom: 5, lineHeight: 18 },
  menuItemPrice: { fontSize: 15, fontWeight: '800', color: BRAND },

  addBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: BRAND, alignItems: 'center', justifyContent: 'center',
  },
  addBtnAdded: { backgroundColor: '#4CAF50' },
  addBtnText: { color: '#fff', fontSize: 20, lineHeight: 24, fontWeight: '700' },

  cartBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 20, paddingBottom: 24, paddingTop: 12,
    backgroundColor: 'rgba(248,248,248,0.95)',
  },
  cartBtn: {
    backgroundColor: BRAND, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center',
    shadowColor: BRAND, shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  cartBadge: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  cartBadgeText: { color: BRAND, fontSize: 13, fontWeight: '800' },
  cartBtnText: { flex: 1, color: '#fff', fontSize: 16, fontWeight: '700' },
  cartBtnArrow: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
