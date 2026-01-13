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
  },
  title: {
    fontSize: SIZES.xl,
    color: COLORS.primary,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  subTitle: {
    fontSize: SIZES.sm,
    color: COLORS.darkGray,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  resultItem: {
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 10,
  },
  resultTitle: {
    fontSize: 14,
    color: '#111827',
    fontWeight: 'bold',
  },
  resultWrapper: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  resultStatus: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
  jsonText: {
    fontSize: 12,
    color: '#111827',
  },
  bottomAction: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: COLORS.white,
  },
});
