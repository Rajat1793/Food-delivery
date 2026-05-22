import { StyleSheet } from 'react-native';
import { BRAND } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  scroll: { paddingBottom: 24 },

  restaurantBanner: {
    backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  restaurantBannerText: { fontSize: 14, fontWeight: '600', color: '#555' },

  item: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5', gap: 12,
  },
  itemEmojiBg: {
    width: 52, height: 52, borderRadius: 14,
    backgroundColor: '#F9EEF4', alignItems: 'center', justifyContent: 'center',
  },
  itemEmoji: { fontSize: 26 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  itemPrice: { fontSize: 14, color: BRAND, fontWeight: '700' },

  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnAdd: { backgroundColor: BRAND },
  qtyBtnText: { fontSize: 18, color: '#555', lineHeight: 22 },
  qty: { fontSize: 15, fontWeight: '800', color: '#1A1A1A', minWidth: 20, textAlign: 'center' },

  deliveryCard: {
    backgroundColor: '#fff', marginTop: 8, paddingHorizontal: 20, paddingVertical: 16,
    borderTopWidth: 1, borderTopColor: '#F0F0F0', borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
    gap: 8,
  },
  deliveryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  deliveryLabel: { fontSize: 14, color: '#555' },
  deliveryValue: { fontSize: 14, fontWeight: '600', color: '#333' },

  summary: {
    backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: '#666' },
  summaryValue: { fontSize: 14, color: '#333', fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 8 },
  totalLabel: { fontSize: 16, fontWeight: '800', color: '#1A1A1A' },
  totalValue: { fontSize: 18, fontWeight: '900', color: BRAND },

  clearBtn: { alignSelf: 'center', paddingVertical: 8, paddingHorizontal: 20 },
  clearBtnText: { fontSize: 13, color: '#aaa', textDecorationLine: 'underline' },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 40 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },
  emptySub: { fontSize: 15, color: '#888', textAlign: 'center', lineHeight: 22 },
  browseBtn: {
    marginTop: 8, backgroundColor: BRAND, borderRadius: 14,
    paddingHorizontal: 28, paddingVertical: 14,
  },
  browseBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 20, paddingBottom: 24, paddingTop: 12,
    backgroundColor: 'rgba(248,248,248,0.97)',
  },
  orderBtn: {
    backgroundColor: BRAND, borderRadius: 16, paddingVertical: 18, alignItems: 'center',
    shadowColor: BRAND, shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  orderBtnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
