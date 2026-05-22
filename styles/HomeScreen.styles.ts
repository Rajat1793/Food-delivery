import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12,
  },
  locationLabel: { fontSize: 12, color: '#888', marginBottom: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  locationChevron: { fontSize: 12, color: '#555' },
  avatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: BRAND, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '800', fontSize: 15 },

  searchRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 11,
    marginHorizontal: 20, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  clearBtn: { fontSize: 14, color: '#aaa', paddingLeft: 8 },

  promoList: { paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  promoCard: {
    width: 240, borderRadius: 18, padding: 18,
    flexDirection: 'row', alignItems: 'center', gap: 14,
  },
  promoEmoji: { fontSize: 36 },
  promoTitle: { color: '#fff', fontWeight: '800', fontSize: 15, marginBottom: 2 },
  promoSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },

  catList: { paddingHorizontal: 20, gap: 8, marginBottom: 20 },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#E8E8E8',
  },
  catChipActive: { backgroundColor: BRAND, borderColor: BRAND },
  catEmoji: { fontSize: 16 },
  catLabel: { fontSize: 13, fontWeight: '600', color: '#555' },
  catLabelActive: { color: '#fff' },

  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1A1A1A' },
  sectionCount: { fontSize: 13, color: '#888' },

  card: {
    flexDirection: 'row', backgroundColor: '#fff',
    marginHorizontal: 20, marginBottom: 14, borderRadius: 18, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardThumb: {
    width: 90, backgroundColor: BRAND_LIGHT,
    alignItems: 'center', justifyContent: 'center',
  },
  cardThumbEmoji: { fontSize: 42 },
  cardInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', flex: 1, marginRight: 6 },
  tagBadge: { borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2 },
  tagText: { fontSize: 10, fontWeight: '700' },
  cardCuisine: { fontSize: 13, color: '#777', marginBottom: 7 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: '#555', fontWeight: '500' },
  metaDot: { fontSize: 12, color: '#ccc' },
});
