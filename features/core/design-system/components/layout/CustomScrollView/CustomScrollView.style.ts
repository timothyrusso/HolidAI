import { StyleSheet } from 'react-native';

import { colors } from '@/features/core/design-system/tokens/colors';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.primaryWhite,
  },
  childrenContainer: {
    marginBottom: spacing.Fourfold,
  },
  basicView: {
    width: '100%',
    flex: 1,
  },
  basicScrollView: {
    width: '100%',
    flex: 1,
  },
  basicContentStyle: {
    flexGrow: 1,
  },
});
