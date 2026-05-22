import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 14 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },

  tabs: {
    flexDirection: 'row', marginHorizontal: 20, marginBottom: 16,
    backgroundColor: '#F0F0F0', borderRadius: 12, padding: 3,
  },
  tabBtn: { flex: 1, paddingVertical: 9, borderRadius: 10, alignItems: 'center' },
  tabBtnActive: {
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  tabText: { fontSize: 13, color: '#888', fontWeight: '500' },
  tabTextActive: { color: BRAND, fontWeight: '700' },
  tabBadge: { color: BRAND, fontWeight: '800' },

  scroll: { paddingHorizontal: 20, paddingBottom: 30 },

  empty: { alignItems: 'center', paddingTop: 80, gap: 10 },
  emptyEmoji: { fontSize: 56 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  emptySub: { fontSize: 14, color: '#888', textAlign: 'center' },

  activeCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  activeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  activeStatus: { fontSize: 14, fontWeight: '700', color: '#F57C00' },
  activeEta: { fontSize: 14, color: '#555', fontWeight: '600' },
  activeDivider: { height: 1, backgroundColor: '#F5F5F5', marginVertical: 12 },
  activeRestaurant: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 10 },
  activeItem: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  activeItemEmoji: { fontSize: 20 },
  activeItemName: { flex: 1, fontSize: 14, color: '#333' },
  activeItemPrice: { fontSize: 14, fontWeight: '700', color: BRAND },
  activeTotal: { flexDirection: 'row', justifyContent: 'space-between' },
  activeTotalLabel: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  activeTotalValue: { fontSize: 16, fontWeight: '800', color: BRAND },

  pastCard: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  pastHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  pastThumb: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: BRAND_LIGHT, alignItems: 'center', justifyContent: 'center',
  },
  pastEmoji: { fontSize: 22 },
  pastInfo: { flex: 1 },
  pastRestaurant: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  pastDate: { fontSize: 12, color: '#888', marginTop: 2 },
  deliveredBadge: { backgroundColor: '#E8F5E9', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  deliveredText: { fontSize: 11, color: '#2E7D32', fontWeight: '700' },
  pastItems: { fontSize: 13, color: '#666', marginBottom: 12, lineHeight: 20 },
  pastFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pastTotal: { fontSize: 16, fontWeight: '800', color: '#1A1A1A' },
  reorderBtn: {
    backgroundColor: BRAND_LIGHT, borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 8,
  },
  reorderText: { fontSize: 13, color: BRAND, fontWeight: '700' },
});
