import { StyleSheet } from 'react-native';
import { colors } from '@/features/core/design-system/tokens/colors';
import { components } from '@/features/core/design-system/tokens/dimensions/components';
import { fontSize } from '@/features/core/design-system/tokens/dimensions/fontSize';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';
import { fontFamily } from '@/features/core/design-system/tokens/fontFamily';

export const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    height: components.cardHeight,
    alignItems: 'center',
    paddingHorizontal: spacing.Double,
    columnGap: spacing.Fourfold,
    width: '100%',
  },
  textContainer: {
    flex: 1,
    rowGap: spacing.Double,
  },
  icon: {
    fontSize: fontSize.XL5,
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.LG,
    fontFamily: fontFamily.interRegular,
    color: colors.primaryGrey,
  },
  description: {
    fontSize: fontSize.XL2,
    fontFamily: fontFamily.interBold,
  },
  image: {
    width: '100%',
  },
});
