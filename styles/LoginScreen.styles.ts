import { StyleSheet } from 'react-native';
import { BRAND, BRAND_LIGHT } from './colors';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9F9F9' },
  flex: { flex: 1 },
  scroll: { padding: 24, paddingBottom: 40 },

  logoArea: { alignItems: 'center', marginTop: 20, marginBottom: 32 },
  logoCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: BRAND_LIGHT,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  logoEmoji: { fontSize: 38 },
  appName: { fontSize: 28, fontWeight: '800', color: '#1A1A1A' },
  tagline: { fontSize: 14, color: '#888', marginTop: 4 },

  toggleRow: {
    flexDirection: 'row', backgroundColor: '#EFEFEF',
    borderRadius: 12, padding: 4, marginBottom: 28,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  toggleActive: {
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  toggleText: { fontSize: 14, fontWeight: '600', color: '#888' },
  toggleTextActive: { color: '#1A1A1A' },

  form: {},
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: '#EBEBEB',
  },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, fontSize: 14, color: '#333' },
  eyeIcon: { fontSize: 16, paddingLeft: 8 },

  forgotBtn: { alignSelf: 'flex-end', marginBottom: 20, marginTop: -6 },
  forgotText: { color: BRAND, fontSize: 13, fontWeight: '600' },

  submitBtn: {
    backgroundColor: BRAND, borderRadius: 14, paddingVertical: 15,
    alignItems: 'center', marginTop: 8,
    shadowColor: BRAND, shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E5E5E5' },
  dividerText: { fontSize: 12, color: '#aaa', marginHorizontal: 12 },

  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12,
    paddingVertical: 12, alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5E5',
  },
  socialText: { fontSize: 13, fontWeight: '600', color: '#333' },

  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  switchText: { color: '#888', fontSize: 14 },
  switchLink: { color: BRAND, fontWeight: '700', fontSize: 14 },
});
