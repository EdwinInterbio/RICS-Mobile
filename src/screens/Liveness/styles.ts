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
    paddingTop: 30,
  },
  desc: {
    fontSize: SIZES.sm,
    color: COLORS.darkGray,
  },
  imgWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  img: {
    width: 300,
    height: 300,
    justifyContent: 'center',
  },
  listWrapper: {
    marginTop: 24,
  },
  listItem: {
    fontSize: SIZES.sm,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  footer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 0,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});
