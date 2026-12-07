import { StyleSheet } from 'react-native';

import {
  type TagColors,
  tagIconOnlyPadding,
} from '@/features/core/design-system/components/display/CustomTag/CustomTag.logic';
import { colors } from '@/features/core/design-system/tokens/colors';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';
import type { TagSize } from '@/features/core/design-system/tokens/dimensions/tag';
import { fontFamily } from '@/features/core/design-system/tokens/fontFamily';
import { opacity } from '@/features/core/design-system/tokens/opacity';

type TagStyleParams = {
  tagSize: TagSize;
  tagColors: TagColors;
  isIconOnly: boolean;
};

export const styleTag = ({ tagSize, tagColors, isIconOnly }: TagStyleParams) => {
  const iconOnlyPadding = tagIconOnlyPadding(tagSize);

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      justifyContent: 'center',
      gap: tagSize.gap,
      height: tagSize.height,
      width: isIconOnly ? tagSize.height : undefined,
      maxWidth: '100%',
      paddingHorizontal: isIconOnly ? iconOnlyPadding : tagSize.paddingHorizontal,
      borderRadius: tagSize.radius,
      backgroundColor: tagColors.background,
      overflow: 'hidden',
    },
    surface: {
      position: 'absolute',
      top: spacing.Zero,
      left: spacing.Zero,
      right: spacing.Zero,
      bottom: spacing.Zero,
    },
    mask: {
      flex: 1,
      borderRadius: tagSize.radius,
      backgroundColor: colors.primaryBlack,
    },
    tint: {
      flex: 1,
      backgroundColor: colors.primaryBlack,
      opacity: opacity.opacity25,
    },
    solidBorder: {
      position: 'absolute',
      top: spacing.Zero,
      left: spacing.Zero,
      right: spacing.Zero,
      bottom: spacing.Zero,
      borderWidth: spacing.HalfMinimal,
      borderColor: tagColors.border,
      borderRadius: tagSize.radius,
    },
    blurBorder: {
      position: 'absolute',
      top: spacing.Zero,
      left: spacing.Zero,
      right: spacing.Zero,
      bottom: spacing.Zero,
      borderWidth: spacing.HalfMinimal,
      borderColor: colors.primaryWhite,
      borderRadius: tagSize.radius,
      opacity: opacity.opacity50,
    },
    title: {
      flexShrink: 1,
      minWidth: spacing.Zero,
      color: tagColors.content,
      fontFamily: fontFamily.interBold,
      fontSize: tagSize.fontSize,
      letterSpacing: tagSize.letterSpacing,
      textAlign: 'center',
    },
    titleUppercase: {
      textTransform: 'uppercase',
    },
  });
};
