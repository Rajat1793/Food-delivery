import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },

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

  scroll: { paddingHorizontal: 20, paddingBottom: 30 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 12, marginTop: 4 },

  trendingRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  trendChip: {
    backgroundColor: BRAND_LIGHT, borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8,
    borderWidth: 1, borderColor: BRAND + '33',
  },
  trendText: { fontSize: 13, color: BRAND, fontWeight: '600' },

  card: {
    flexDirection: 'row', backgroundColor: '#fff',
    borderRadius: 16, marginBottom: 12, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  cardThumb: {
    width: 76, backgroundColor: BRAND_LIGHT,
    alignItems: 'center', justifyContent: 'center',
  },
  cardEmoji: { fontSize: 34 },
  cardInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  cardName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 3 },
  cardCuisine: { fontSize: 12, color: '#777', marginBottom: 5 },
  cardMeta: { fontSize: 12, color: '#555', fontWeight: '500' },

  noResults: { alignItems: 'center', paddingTop: 60, gap: 10 },
  noResultsEmoji: { fontSize: 52 },
  noResultsTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  noResultsSub: { fontSize: 14, color: '#888' },
});
