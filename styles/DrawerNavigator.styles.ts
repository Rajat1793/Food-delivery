import { StyleSheet } from 'react-native';
import { BRAND, BRAND_DARK } from './colors';

const DRAWER_WIDTH = 300;

export default StyleSheet.create({
  root: { flex: 1 },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 10,
  },

  drawer: {
    position: 'absolute',
    top: 0, left: 0, bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: '#FAFAFA',
    zIndex: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 6, height: 0 },
    elevation: 20,
  },
  drawerInner: { flex: 1 },

  header: {
    backgroundColor: BRAND,
    paddingHorizontal: 24, paddingTop: 20, paddingBottom: 28,
    alignItems: 'center', overflow: 'hidden',
  },
  decCircle1: {
    position: 'absolute', width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.06)', top: -50, right: -40,
  },
  decCircle2: {
    position: 'absolute', width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)', top: 30, right: 60,
  },
  closeBtn: {
    position: 'absolute', top: 14, right: 16,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center', zIndex: 1,
  },
  closeBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },

  avatarRing: {
    width: 80, height: 80, borderRadius: 40,
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.5)',
    padding: 3, marginBottom: 12, marginTop: 8,
  },
  avatarCircle: {
    flex: 1, borderRadius: 36,
    backgroundColor: BRAND_DARK,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 26, fontWeight: '800' },
  userName: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 2 },
  userEmail: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginBottom: 12 },

  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },
  badgeEmoji: { fontSize: 14 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  statsRow: {
    flexDirection: 'row', marginHorizontal: 16, marginTop: -18, gap: 10, zIndex: 1,
  },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 12, alignItems: 'center',
    shadowColor: BRAND, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  statEmoji: { fontSize: 18, marginBottom: 3 },
  statValue: { fontSize: 15, fontWeight: '800', color: '#1A1A1A' },
  statLabel: { fontSize: 10, color: '#888', marginTop: 1 },

  navScroll: { flex: 1, marginTop: 16 },
  navContent: { paddingBottom: 8 },

  section: { marginBottom: 8 },
  sectionTitle: {
    fontSize: 10, fontWeight: '700', color: '#aaa',
    letterSpacing: 1.2, paddingHorizontal: 24, marginBottom: 4, marginTop: 8,
  },
  navItem: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 14, marginVertical: 2,
    paddingVertical: 10, paddingHorizontal: 12,
    borderRadius: 14, gap: 12, position: 'relative',
  },
  navItemActive: {
    backgroundColor: '#fff',
    shadowColor: BRAND, shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  activeBar: {
    position: 'absolute', left: 0, top: 8, bottom: 8,
    width: 4, borderRadius: 2, backgroundColor: BRAND,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  navEmoji: { fontSize: 20 },
  navLabel: { flex: 1, fontSize: 15, color: '#444', fontWeight: '500' },
  navLabelActive: { color: BRAND, fontWeight: '700' },
  navChevron: { fontSize: 20, color: BRAND, fontWeight: '300' },

  footer: { paddingHorizontal: 16, paddingBottom: 8 },
  footerDivider: { height: 1, backgroundColor: '#EBEBEB', marginBottom: 10 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFF0F3', borderRadius: 14,
    paddingVertical: 12, paddingHorizontal: 14,
    borderWidth: 1, borderColor: '#FFD6DF',
  },
  logoutIconBox: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: '#FFE4EA', alignItems: 'center', justifyContent: 'center',
  },
  logoutEmoji: { fontSize: 18 },
  logoutLabel: { flex: 1, fontSize: 14, color: '#D32F2F', fontWeight: '700' },
  logoutArrow: { fontSize: 20, color: '#D32F2F' },
  version: { fontSize: 11, color: '#ccc', textAlign: 'center', marginTop: 10 },
});
