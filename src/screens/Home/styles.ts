import { StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 25,
    paddingVertical: 30,
  },
  title: {
    fontSize: SIZES.xl,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  btnWrapper: {
    gap: 15,
    marginTop: 30,
  },
  btn: {
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  cardShadow: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
    backgroundColor: COLORS.white,
    borderRadius: 10,
  },
  featureTitle: {
    fontSize: SIZES.lg,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  featureDesc: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    fontWeight: 'light',
  },
  disabledText: {
    color: COLORS.gray,
  },
  versionText: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    fontSize: SIZES.sm,
    color: COLORS.gray,
  },
  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 50,
    gap: 20,
  },
  modalTitle: { fontSize: SIZES.sm, fontWeight: 'bold', marginBottom: 8 },
  btnOption: {
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 5,
  },
  btnText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    textAlign: 'center',
  },
});
