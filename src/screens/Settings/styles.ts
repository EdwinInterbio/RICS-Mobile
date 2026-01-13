import { StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../../theme/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  title: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  input: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 15,
    borderRadius: 5,
  },
  btn: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    backgroundColor: COLORS.primary,
    borderRadius: 5,
    marginTop: 15,
  },
  btnText: {
    color: COLORS.white,
    textAlign: 'center',
    fontSize: SIZES.sm,
  },
});
